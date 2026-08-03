import { NextResponse } from "next/server";
import { createHash } from "node:crypto";
import { getDb, LawnLog, LawnPhoto, LawnProfile } from "@/lib/db";
import { buildYearCalendar } from "@/lib/calendar";
import { generateCalendarInsights } from "@/lib/anthropic";

export async function POST(request: Request) {
  const db = getDb();
  const body = await request.json().catch(() => ({}));
  const year = Number(body.year) || new Date().getFullYear();
  const month = Number(body.month) || new Date().getMonth() + 1;

  const profile = db.prepare("SELECT * FROM profile WHERE id = 1").get() as LawnProfile;
  const logs = db.prepare("SELECT * FROM logs ORDER BY date DESC").all() as LawnLog[];
  const photos = db.prepare("SELECT * FROM photos ORDER BY taken_date DESC").all() as LawnPhoto[];
  const months = buildYearCalendar(profile, logs, photos, year);

  const cacheKey = `insights-${year}-${month}-${createHash("sha256")
    .update(JSON.stringify({ profile, logs, month: months.find((m) => m.month === month) }))
    .digest("hex")}`;

  const cached = db.prepare("SELECT payload FROM ai_cache WHERE cache_key = ?").get(cacheKey) as
    | { payload: string }
    | undefined;
  if (cached) {
    return NextResponse.json({ insights: JSON.parse(cached.payload) });
  }

  try {
    const insights = await generateCalendarInsights(profile, logs, months, month);
    if (insights) {
      db.prepare(
        "INSERT OR REPLACE INTO ai_cache (cache_key, payload) VALUES (?, ?)"
      ).run(cacheKey, JSON.stringify(insights));
    }
    return NextResponse.json({ insights });
  } catch (err) {
    const message = err instanceof Error ? err.message : "AI insights failed.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
