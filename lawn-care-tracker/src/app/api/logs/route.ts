import { NextResponse } from "next/server";
import { getDb, LogType } from "@/lib/db";

const VALID_TYPES: LogType[] = [
  "mow",
  "fertilize",
  "water",
  "weed-control",
  "pest-control",
  "aerate",
  "overseed",
  "soil-test",
  "other",
];

export async function GET() {
  const db = getDb();
  const logs = db.prepare("SELECT * FROM logs ORDER BY date DESC, id DESC").all();
  return NextResponse.json({ logs });
}

export async function POST(request: Request) {
  const db = getDb();
  const body = await request.json();
  const { type, date, product, n_pct, p_pct, k_pct, amount, notes } = body ?? {};

  if (!type || !VALID_TYPES.includes(type)) {
    return NextResponse.json({ error: "A valid activity type is required." }, { status: 400 });
  }
  if (!date || Number.isNaN(Date.parse(date))) {
    return NextResponse.json({ error: "A valid date is required." }, { status: 400 });
  }

  const result = db
    .prepare(
      `INSERT INTO logs (type, date, product, n_pct, p_pct, k_pct, amount, notes)
       VALUES (@type, @date, @product, @n_pct, @p_pct, @k_pct, @amount, @notes)`
    )
    .run({
      type,
      date,
      product: product || null,
      n_pct: n_pct === "" || n_pct == null ? null : Number(n_pct),
      p_pct: p_pct === "" || p_pct == null ? null : Number(p_pct),
      k_pct: k_pct === "" || k_pct == null ? null : Number(k_pct),
      amount: amount || null,
      notes: notes || null,
    });

  const log = db.prepare("SELECT * FROM logs WHERE id = ?").get(result.lastInsertRowid);
  return NextResponse.json({ log }, { status: 201 });
}
