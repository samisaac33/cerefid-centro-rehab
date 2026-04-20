import { NextResponse } from "next/server";

import { runPendingReminders } from "@/lib/reminders";

export const runtime = "nodejs";

export async function POST() {
  const result = await runPendingReminders();
  return NextResponse.json({ ok: true, ...result });
}
