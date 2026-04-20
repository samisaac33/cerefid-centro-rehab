import { Appointment, ReminderStatus } from "@prisma/client";
import nodemailer from "nodemailer";

import { prisma } from "@/lib/prisma";
import { site } from "@/lib/site";

type AppointmentWithPatient = Appointment & {
  patient: { fullName: string; email: string | null; phone: string };
};

function buildTransporter() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT ?? 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) return null;
  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
}

async function sendReminderEmail(appointment: AppointmentWithPatient, type: string) {
  const transporter = buildTransporter();
  if (!transporter || !appointment.patient.email) {
    return { status: "FAILED" as ReminderStatus, error: "SMTP no configurado o paciente sin correo." };
  }

  const from = process.env.MAIL_FROM ?? "CEREFID <no-reply@cerefid.com>";
  const subject = type === "2h" ? "Recordatorio de cita en 2 horas" : "Recordatorio de cita en 24 horas";
  const html = `
    <h2>Recordatorio de cita - CEREFID</h2>
    <p>Hola ${appointment.patient.fullName},</p>
    <p>Te recordamos tu cita para el día <strong>${appointment.startsAt.toLocaleString("es-EC")}</strong>.</p>
    <p>Dirección: ${site.address.line}</p>
    <p>Si necesitas reprogramar, responde este correo o contáctanos por teléfono.</p>
  `;

  await transporter.sendMail({
    from,
    to: appointment.patient.email,
    subject,
    html,
  });
  return { status: "SENT" as ReminderStatus };
}

export async function runPendingReminders() {
  const now = new Date();
  const in2h = new Date(now.getTime() + 2 * 60 * 60 * 1000);
  const in24h = new Date(now.getTime() + 24 * 60 * 60 * 1000);
  const windowMs = 20 * 60 * 1000;

  const near2h = await prisma.appointment.findMany({
    where: {
      status: { in: ["SCHEDULED", "CONFIRMED"] },
      startsAt: { gte: new Date(in2h.getTime() - windowMs), lte: new Date(in2h.getTime() + windowMs) },
      reminder2hSentAt: null,
    },
    include: { patient: true },
  });

  const near24h = await prisma.appointment.findMany({
    where: {
      status: { in: ["SCHEDULED", "CONFIRMED"] },
      startsAt: { gte: new Date(in24h.getTime() - windowMs), lte: new Date(in24h.getTime() + windowMs) },
      reminder24hSentAt: null,
    },
    include: { patient: true },
  });

  const candidates = [
    ...near2h.map((appointment) => ({ appointment, type: "2h" })),
    ...near24h.map((appointment) => ({ appointment, type: "24h" })),
  ];

  const results = [];
  for (const candidate of candidates) {
    const outcome = await sendReminderEmail(candidate.appointment, candidate.type);
    await prisma.reminderLog.create({
      data: {
        appointmentId: candidate.appointment.id,
        channel: "EMAIL",
        type: candidate.type,
        status: outcome.status,
        scheduledFor: candidate.appointment.startsAt,
        sentAt: outcome.status === "SENT" ? now : null,
        errorMessage: "error" in outcome ? outcome.error : null,
      },
    });
    if (outcome.status === "SENT") {
      await prisma.appointment.update({
        where: { id: candidate.appointment.id },
        data: candidate.type === "2h" ? { reminder2hSentAt: now } : { reminder24hSentAt: now },
      });
    }
    results.push({ appointmentId: candidate.appointment.id, type: candidate.type, status: outcome.status });
  }

  return {
    processed: results.length,
    sent: results.filter((item) => item.status === "SENT").length,
    failed: results.filter((item) => item.status === "FAILED").length,
  };
}
