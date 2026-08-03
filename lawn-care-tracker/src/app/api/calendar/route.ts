import { NextResponse } from "next/server";
import { getDb, LawnLog, LawnPhoto, LawnProfile } from "@/lib/db";
import { buildYearCalendar } from "@/lib/calendar";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const year = Number(url.searchParams.get("year")) || new Date().getFullYear();

  const db = getDb();
  const profile = db.prepare("SELECT * FROM profile WHERE id = 1").get() as LawnProfile;
  const logs = db.prepare("SELECT * FROM logs ORDER BY date DESC").all() as LawnLog[];
  const photos = db.prepare("SELECT * FROM photos ORDER BY taken_date DESC").all() as LawnPhoto[];

  const months = buildYearCalendar(profile, logs, photos, year);

  return NextResponse.json({
    year,
    months,
    aiAvailable: Boolean(process.env.ANTHROPIC_API_KEY),
  });
}
