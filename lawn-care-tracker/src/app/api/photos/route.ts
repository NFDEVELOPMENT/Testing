import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { getDb } from "@/lib/db";
import { ensureUploadsDir, extensionForMime, uploadsDir } from "@/lib/uploads";
import { isSupportedImageType } from "@/lib/anthropic";

export async function GET() {
  const photos = getDb().prepare("SELECT * FROM photos ORDER BY taken_date DESC, id DESC").all();
  return NextResponse.json({ photos });
}

export async function POST(request: Request) {
  const db = getDb();
  const form = await request.formData();
  const file = form.get("photo");
  const takenDate = String(form.get("taken_date") || "");
  const notes = form.get("notes");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "A photo file is required." }, { status: 400 });
  }
  if (!takenDate || Number.isNaN(Date.parse(takenDate))) {
    return NextResponse.json({ error: "A valid date is required." }, { status: 400 });
  }
  if (!isSupportedImageType(file.type)) {
    return NextResponse.json(
      { error: "Unsupported image type. Use JPEG, PNG, GIF, or WebP." },
      { status: 400 }
    );
  }
  if (file.size > 10 * 1024 * 1024) {
    return NextResponse.json({ error: "Image is too large (max 10MB)." }, { status: 400 });
  }

  ensureUploadsDir();
  const filename = `${randomUUID()}.${extensionForMime(file.type)}`;
  const buffer = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(uploadsDir, filename), buffer);

  const result = db
    .prepare(
      `INSERT INTO photos (filename, taken_date, notes) VALUES (@filename, @taken_date, @notes)`
    )
    .run({ filename, taken_date: takenDate, notes: notes ? String(notes) : null });

  const photo = db.prepare("SELECT * FROM photos WHERE id = ?").get(result.lastInsertRowid);
  return NextResponse.json({ photo }, { status: 201 });
}
