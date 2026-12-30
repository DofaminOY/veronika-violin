import nodemailer from "nodemailer";
import type { BookingInput } from "../../shared/content.js";
const configured = Boolean(
  process.env.SMTP_HOST &&
  process.env.SMTP_USER &&
  process.env.SMTP_PASS &&
  process.env.MAIL_FROM &&
  process.env.BOOKING_EMAIL,
);
export const mailConfigured = configured;
export async function notifyBooking(b: BookingInput, id: string) {
  if (!configured) return "not_configured";
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    requireTLS: process.env.SMTP_SECURE !== "true",
    disableFileAccess: true,
    disableUrlAccess: true,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    connectionTimeout: 8000,
    socketTimeout: 10000,
  });
  const ownerBody = [
    "Neue Anfrage",
    id,
    b.name,
    b.email,
    b.phone,
    b.type,
    b.date,
    b.location,
    b.message,
  ].join("\n");
  const clientCopy = {
    de: [
      "Ihre Anfrage – Veronika Violin",
      "Vielen Dank für Ihre Anfrage. Sie wurde gespeichert; eine Buchung kommt erst nach persönlicher Bestätigung zustande.",
    ],
    en: [
      "Your enquiry – Veronika Violin",
      "Thank you for your enquiry. It has been saved; your booking is only confirmed after personal agreement.",
    ],
    ru: [
      "Ваша заявка – Veronika Violin",
      "Спасибо за вашу заявку. Она сохранена; бронирование подтверждается после личного согласования.",
    ],
  }[b.language];
  const results = await Promise.allSettled([
    transporter.sendMail({
      from: process.env.MAIL_FROM,
      to: process.env.BOOKING_EMAIL,
      replyTo: { name: "", address: b.email },
      subject: "Neue Buchungsanfrage – Veronika Violin",
      text: ownerBody,
    }),
    transporter.sendMail({
      from: process.env.MAIL_FROM,
      to: { name: "", address: b.email },
      subject: clientCopy[0],
      text: clientCopy[1],
    }),
  ]);
  transporter.close();
  return results.every((x) => x.status === "fulfilled")
    ? "sent"
    : results.some((x) => x.status === "fulfilled")
      ? "partial"
      : "failed";
}
