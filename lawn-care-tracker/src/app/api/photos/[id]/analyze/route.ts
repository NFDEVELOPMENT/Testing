import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import { getDb, LawnLog, LawnPhoto, LawnProfile } from "@/lib/db";
import { uploadsDir } from "@/lib/uploads";
import { diagnosePhoto, isSupportedImageType } from "@/lib/anthropic";

const MIME_BY_EXT: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  gif: "image/gif",
  webp: "image/webp",
};

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const db = getDb();
  const photo = db.prepare("SELECT * FROM photos WHERE id = ?").get(id) as LawnPhoto | undefined;
  if (!photo) {
    return NextResponse.json({ error: "Photo not found." }, { status: 404 });
  }

  const ext = photo.filename.split(".").pop()?.toLowerCase() || "";
  const mediaType = MIME_BY_EXT[ext];
  if (!mediaType || !isSupportedImageType(mediaType)) {
    return NextResponse.json({ error: "Unsupported image type." }, { status: 400 });
  }

  let buffer: Buffer;
  try {
    buffer = await fs.readFile(path.join(uploadsDir, photo.filename));
  } catch {
    return NextResponse.json({ error: "Photo file is missing on disk." }, { status: 404 });
  }

  const profile = db.prepare("SELECT * FROM profile WHERE id = 1").get() as LawnProfile;
  const recentLogs = db
    .prepare("SELECT * FROM logs ORDER BY date DESC LIMIT 20")
    .all() as LawnLog[];

  try {
    const result = await diagnosePhoto(buffer.toString("base64"), mediaType, {
      notes: photo.notes || undefined,
      profile,
      recentLogs,
    });

    db.prepare(
      "UPDATE photos SET diagnosis = ?, diagnosis_summary = ? WHERE id = ?"
    ).run(result.fullText, result.summary, id);

    const updated = db.prepare("SELECT * FROM photos WHERE id = ?").get(id);
    return NextResponse.json({ photo: updated });
  } catch (err) {
    const message = err instanceof Error ? err.message : "AI diagnosis failed.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
