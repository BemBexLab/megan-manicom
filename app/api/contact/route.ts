import nodemailer from "nodemailer";

export const runtime = "nodejs";

const recipients = [
  "mmanicom85@outlook.com",
  "meganmanicom844@gmail.com",
];

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ContactSubmission = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  agreeToTerms: boolean;
};

function isString(value: unknown): value is string {
  return typeof value === "string";
}

function parseSubmission(input: unknown): ContactSubmission | null {
  if (typeof input !== "object" || input === null) return null;

  const data = input as Record<string, unknown>;
  if (
    !isString(data.firstName) ||
    !isString(data.lastName) ||
    !isString(data.email) ||
    !isString(data.phone) ||
    !isString(data.service) ||
    !isString(data.message) ||
    data.agreeToTerms !== true
  ) {
    return null;
  }

  const submission = {
    firstName: data.firstName.trim(),
    lastName: data.lastName.trim(),
    email: data.email.trim(),
    phone: data.phone.trim(),
    service: data.service.trim(),
    message: data.message.trim(),
    agreeToTerms: data.agreeToTerms,
  };

  if (
    !submission.firstName ||
    submission.firstName.length > 100 ||
    !submission.lastName ||
    submission.lastName.length > 100 ||
    !emailPattern.test(submission.email) ||
    submission.email.length > 254 ||
    submission.phone.length > 50 ||
    !submission.service ||
    submission.service.length > 120 ||
    !submission.message ||
    submission.message.length > 5000
  ) {
    return null;
  }

  return submission;
}

export async function POST(request: Request) {
  let input: unknown;
  try {
    input = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const submission = parseSubmission(input);
  if (!submission) {
    return Response.json(
      { error: "Please check the form details and try again." },
      { status: 400 },
    );
  }

  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const from = process.env.SMTP_FROM || user;

  if (!host || !Number.isInteger(port) || port < 1 || port > 65535 || !user || !pass || !from) {
    return Response.json(
      { error: "Email delivery is not configured." },
      { status: 503 },
    );
  }

  const secureSetting = process.env.SMTP_SECURE?.toLowerCase();
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: secureSetting ? secureSetting === "true" : port === 465,
    auth: { user, pass },
  });

  const fullName = `${submission.firstName} ${submission.lastName}`
    .replace(/[\r\n]+/g, " ")
    .trim();

  try {
    await transporter.sendMail({
      from,
      to: recipients,
      replyTo: submission.email,
      subject: `Website enquiry from ${fullName}`,
      text: [
        `Name: ${fullName}`,
        `Email: ${submission.email}`,
        `Phone: ${submission.phone || "Not provided"}`,
        `Service: ${submission.service}`,
        "",
        "Project details:",
        submission.message,
      ].join("\n"),
    });
  } catch (error) {
    console.error("[contact] SMTP delivery failed", error);
    return Response.json(
      { error: "Your enquiry could not be sent right now." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}
