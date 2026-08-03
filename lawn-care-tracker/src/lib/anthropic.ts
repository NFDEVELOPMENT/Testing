import Anthropic from "@anthropic-ai/sdk";
import type { LawnLog, LawnProfile } from "./types";
import type { MonthPlan } from "./calendar";

const MODEL = process.env.ANTHROPIC_MODEL || "claude-sonnet-5";

export function getClient(): Anthropic | null {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return null;
  return new Anthropic({ apiKey });
}

export interface DiagnosisResult {
  summary: string;
  fullText: string;
}

const SUPPORTED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/gif", "image/webp"] as const;
type SupportedImageType = (typeof SUPPORTED_IMAGE_TYPES)[number];

export function isSupportedImageType(mime: string): mime is SupportedImageType {
  return (SUPPORTED_IMAGE_TYPES as readonly string[]).includes(mime);
}

export async function diagnosePhoto(
  base64Data: string,
  mediaType: SupportedImageType,
  context: { notes?: string; profile: LawnProfile; recentLogs: LawnLog[] }
): Promise<DiagnosisResult> {
  const client = getClient();
  if (!client) {
    throw new Error(
      "AI photo diagnosis requires an Anthropic API key. Add ANTHROPIC_API_KEY to your .env.local file and restart the server."
    );
  }

  const recentLogSummary = context.recentLogs
    .slice(0, 10)
    .map((l) => `- ${l.date}: ${l.type}${l.product ? ` (${l.product})` : ""}${l.notes ? ` — ${l.notes}` : ""}`)
    .join("\n") || "No recent activity logged.";

  const prompt = `You are an experienced turfgrass/lawn care agronomist. Look at this photo of a home lawn and diagnose what you see.

Lawn profile: ${context.profile.grass_type} grass${context.profile.grass_species ? ` (${context.profile.grass_species})` : ""}${context.profile.region ? `, region: ${context.profile.region}` : ""}.

Recent lawn care activity logged by the owner:
${recentLogSummary}

${context.notes ? `Owner's note about this photo: ${context.notes}` : ""}

Please respond in this exact format:

SUMMARY: <one sentence, plain language, naming the most likely issue (or "lawn looks healthy" if nothing concerning is visible)>

DIAGNOSIS:
<2-4 short paragraphs covering: what you observe, the most likely cause(s) (consider disease, pests, nutrient issues, watering, compaction, dog urine, mowing damage, etc.), and concrete next steps/treatment recommendations. Take the recent activity log into account — e.g. don't recommend fertilizing again if they just fertilized. Be direct but note this is a visual assessment, not a lab diagnosis.`;

  const response = await client.messages.create({
    model: MODEL,
    max_tokens: 1024,
    messages: [
      {
        role: "user",
        content: [
          { type: "image", source: { type: "base64", media_type: mediaType, data: base64Data } },
          { type: "text", text: prompt },
        ],
      },
    ],
  });

  const fullText = response.content
    .filter((block): block is Anthropic.TextBlock => block.type === "text")
    .map((block) => block.text)
    .join("\n")
    .trim();

  const summaryMatch = fullText.match(/SUMMARY:\s*(.+)/i);
  const diagnosisMatch = fullText.match(/DIAGNOSIS:\s*([\s\S]+)/i);

  return {
    summary: summaryMatch?.[1]?.trim() || fullText.slice(0, 140),
    fullText: diagnosisMatch?.[1]?.trim() || fullText,
  };
}

export async function generateCalendarInsights(
  profile: LawnProfile,
  logs: LawnLog[],
  months: MonthPlan[],
  currentMonth: number
): Promise<string | null> {
  const client = getClient();
  if (!client) return null;

  const thisMonth = months.find((m) => m.month === currentMonth);
  if (!thisMonth) return null;

  const taskLines = thisMonth.tasks
    .map((t) => `- [${t.status}] ${t.title}: ${t.detail}${t.note ? ` (${t.note})` : ""}`)
    .join("\n");

  const recentLogLines =
    logs
      .slice(0, 15)
      .map((l) => `- ${l.date}: ${l.type}${l.product ? ` (${l.product})` : ""}${l.notes ? ` — ${l.notes}` : ""}`)
      .join("\n") || "No activity logged yet.";

  const prompt = `You are a lawn care advisor. Given this homeowner's ${profile.grass_type} lawn (${profile.grass_species || "species not specified"}, region: ${profile.region || "not specified"}), their recent activity log, and this month's rule-based task checklist, write a short, friendly, prioritized "what to focus on this month" briefing (max ~120 words, plain text, no markdown headers). Reference specific things they've actually done when relevant. If a task is marked [skip] or [done], don't tell them to do it again — acknowledge it instead.

Recent activity:
${recentLogLines}

This month's checklist:
${taskLines}`;

  const response = await client.messages.create({
    model: MODEL,
    max_tokens: 400,
    messages: [{ role: "user", content: prompt }],
  });

  return response.content
    .filter((block): block is Anthropic.TextBlock => block.type === "text")
    .map((block) => block.text)
    .join("\n")
    .trim();
}
