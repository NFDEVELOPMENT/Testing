import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import { getDb, LawnPhoto } from "@/lib/db";
import { uploadsDir } from "@/lib/uploads";

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const db = getDb();
  const photo = db.prepare("SELECT * FROM photos WHERE id = ?").get(id) as LawnPhoto | undefined;
  if (photo) {
    await fs.rm(path.join(uploadsDir, photo.filename), { force: true });
    db.prepare("DELETE FROM photos WHERE id = ?").run(id);
  }
  return NextResponse.json({ ok: true });
}
