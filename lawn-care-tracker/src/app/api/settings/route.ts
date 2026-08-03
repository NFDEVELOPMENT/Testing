import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function GET() {
  const profile = getDb().prepare("SELECT * FROM profile WHERE id = 1").get();
  return NextResponse.json({ profile, aiAvailable: Boolean(process.env.ANTHROPIC_API_KEY) });
}

export async function POST(request: Request) {
  const db = getDb();
  const body = await request.json();
  const { grass_type, grass_species, region, lawn_size } = body ?? {};

  if (grass_type !== "cool-season" && grass_type !== "warm-season") {
    return NextResponse.json(
      { error: "grass_type must be 'cool-season' or 'warm-season'." },
      { status: 400 }
    );
  }

  db.prepare(
    `UPDATE profile SET grass_type = @grass_type, grass_species = @grass_species,
     region = @region, lawn_size = @lawn_size, updated_at = datetime('now') WHERE id = 1`
  ).run({
    grass_type,
    grass_species: grass_species || null,
    region: region || null,
    lawn_size: lawn_size || null,
  });

  const profile = db.prepare("SELECT * FROM profile WHERE id = 1").get();
  return NextResponse.json({ profile });
}
