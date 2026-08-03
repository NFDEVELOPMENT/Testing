import type { LawnLog, LawnPhoto, LawnProfile, LogType } from "./types";

export type TaskStatus = "done" | "due" | "overdue" | "upcoming" | "skip" | "info";

export interface CalendarTask {
  key: string;
  category: LogType | null;
  title: string;
  detail: string;
  status: TaskStatus;
  note?: string;
  dynamic?: boolean;
}

export interface MonthPlan {
  month: number;
  label: string;
  tasks: CalendarTask[];
}

interface BaselineTask {
  month: number;
  category: LogType | null;
  title: string;
  detail: string;
  cadenceDays?: number;
}

const MONTH_LABELS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const COOL_SEASON_TASKS: BaselineTask[] = [
  { month: 1, category: null, title: "Off-season planning", detail: "Lawn is dormant. Service the mower, sharpen blades, and plan the season ahead. Stay off frosted or frozen grass." },
  { month: 2, category: "soil-test", title: "Soil test", detail: "Test soil pH and nutrients before the season ramps up so fertilizer choices in spring are informed." },
  { month: 3, category: "weed-control", title: "Pre-emergent crabgrass control", detail: "Apply pre-emergent once soil temps sustain ~55°F. Resume mowing at 2.5-3in as growth returns." },
  { month: 4, category: "aerate", title: "Aerate if compacted", detail: "Core aerate now if soil is compacted (otherwise the bigger aeration window is fall). Spot-treat broadleaf weeds." },
  { month: 5, category: "mow", title: "Regular mowing at 3-3.5in", detail: "Mow regularly, never removing more than 1/3 of blade height. Watch for early insect activity." },
  { month: 6, category: "water", title: "Deep, infrequent watering", detail: "Raise mowing height for summer stress and water deeply (~1in/week) rather than a little every day. Watch for grubs and chinch bugs." },
  { month: 7, category: "pest-control", title: "Heat stress & pest watch", detail: "Mow high, water early morning, avoid heavy fertilizing in peak heat. Monitor for drought stress and fungal disease." },
  { month: 8, category: "pest-control", title: "Grub treatment window", detail: "If you're seeing spongy, dying patches, this is a good window to treat grubs. Start prepping for fall renovation." },
  { month: 9, category: "overseed", title: "Aerate + overseed", detail: "The best window of the year for cool-season lawns: core aerate and overseed, then feed with a higher-nitrogen fall fertilizer to fuel recovery." },
  { month: 9, category: "fertilize", title: "Fall fertilizer (higher N)", detail: "Apply a nitrogen-forward feeding to support post-summer recovery and fall growth.", cadenceDays: 42 },
  { month: 10, category: "fertilize", title: "Fall fertilizer (higher P/K)", detail: "A second fall application with more phosphorus/potassium builds winter hardiness and root strength.", cadenceDays: 42 },
  { month: 11, category: "mow", title: "Final mow of the season", detail: "Mow a bit shorter for the final cut(s) before dormancy. Apply a winterizer fertilizer if you haven't already. Clean and store equipment." },
  { month: 12, category: null, title: "Dormant season", detail: "Keep foot traffic light on dormant/frozen turf. Use the downtime to plan next year." },
];

const WARM_SEASON_TASKS: BaselineTask[] = [
  { month: 1, category: null, title: "Dormant season", detail: "Lawn is likely brown and dormant. Minimal activity needed." },
  { month: 2, category: "weed-control", title: "Pre-emergent for winter weeds", detail: "Apply pre-emergent before green-up to get ahead of crabgrass and winter annual weeds." },
  { month: 3, category: "mow", title: "Green-up & first mow", detail: "Once the lawn is actively greening up, give it its first mow of the season. A light nitrogen feeding can help after green-up is established.", cadenceDays: 35 },
  { month: 4, category: "fertilize", title: "Begin regular fertilization", detail: "Start a feeding cycle roughly every 4-6 weeks through the growing season. Dethatch or aerate now if needed.", cadenceDays: 35 },
  { month: 5, category: "fertilize", title: "Peak growth feeding", detail: "Mow frequently as growth peaks. Keep to the fertilizing cadence and watch for early pest pressure.", cadenceDays: 35 },
  { month: 6, category: "water", title: "Deep watering + feeding", detail: "Continue the feeding cycle. Water deeply (~1in/week). Watch for grubs and armyworms.", cadenceDays: 35 },
  { month: 7, category: "fertilize", title: "Mid-summer feeding", detail: "Continue the feeding cycle while watching for heat/drought stress. Treat weeds as needed.", cadenceDays: 35 },
  { month: 8, category: "fertilize", title: "Last full feeding of the season", detail: "This is typically the last full-strength nitrogen application — late feeding can push tender growth into fall frost risk.", cadenceDays: 35 },
  { month: 9, category: "fertilize", title: "Potassium hardening application", detail: "Reduce nitrogen and apply potassium to help the lawn harden off before winter.", cadenceDays: 42 },
  { month: 10, category: "weed-control", title: "Pre-emergent for winter weeds", detail: "Apply pre-emergent for winter weeds as mowing frequency drops with slowing growth." },
  { month: 11, category: "mow", title: "Final mow before dormancy", detail: "Give the lawn its final mow(s) before dormancy sets in. Keep watching for winter weeds." },
  { month: 12, category: null, title: "Dormant season", detail: "Lawn is dormant. Minimal activity needed." },
];

function toDate(iso: string): Date {
  return new Date(iso + (iso.length === 10 ? "T00:00:00" : ""));
}

function daysBetween(a: Date, b: Date): number {
  return Math.round((b.getTime() - a.getTime()) / 86_400_000);
}

function monthBounds(year: number, month: number): { start: Date; end: Date } {
  const start = new Date(year, month - 1, 1);
  const end = new Date(year, month, 0, 23, 59, 59);
  return { start, end };
}

function mostRecentLog(logs: LawnLog[], category: LogType, onOrBefore: Date): LawnLog | undefined {
  return logs
    .filter((l) => l.type === category && toDate(l.date).getTime() <= onOrBefore.getTime())
    .sort((a, b) => toDate(b.date).getTime() - toDate(a.date).getTime())[0];
}

function logInMonth(logs: LawnLog[], category: LogType, start: Date, end: Date): LawnLog | undefined {
  return logs
    .filter((l) => l.type === category)
    .find((l) => {
      const t = toDate(l.date).getTime();
      return t >= start.getTime() && t <= end.getTime();
    });
}

function describeLog(log: LawnLog): string {
  const bits: string[] = [];
  if (log.product) bits.push(log.product);
  if (log.n_pct != null || log.p_pct != null || log.k_pct != null) {
    bits.push(`N-P-K ${log.n_pct ?? "-"}-${log.p_pct ?? "-"}-${log.k_pct ?? "-"}`);
  }
  if (log.amount) bits.push(log.amount);
  return bits.length ? ` (${bits.join(", ")})` : "";
}

const DIAGNOSIS_KEYWORD_MAP: Array<{ keywords: string[]; category: LogType }> = [
  { keywords: ["grub", "insect", "armyworm", "chinch"], category: "pest-control" },
  { keywords: ["fungus", "fungal", "disease", "blight", "dollar spot", "brown patch", "rust"], category: "pest-control" },
  { keywords: ["weed", "clover", "crabgrass", "dandelion"], category: "weed-control" },
  { keywords: ["nitrogen", "nutrient", "deficien", "yellow", "chlorosis"], category: "fertilize" },
  { keywords: ["compact", "thatch"], category: "aerate" },
  { keywords: ["drought", "dry", "water", "irrigation"], category: "water" },
];

function categoryForDiagnosis(text: string): LogType {
  const lower = text.toLowerCase();
  for (const entry of DIAGNOSIS_KEYWORD_MAP) {
    if (entry.keywords.some((k) => lower.includes(k))) return entry.category;
  }
  return "other";
}

export function buildYearCalendar(
  profile: LawnProfile,
  logs: LawnLog[],
  photos: LawnPhoto[],
  year: number,
  today: Date = new Date()
): MonthPlan[] {
  const baseline = profile.grass_type === "warm-season" ? WARM_SEASON_TASKS : COOL_SEASON_TASKS;
  const months: MonthPlan[] = [];

  for (let month = 1; month <= 12; month++) {
    const { start, end } = monthBounds(year, month);
    const isFuture = start.getTime() > today.getTime();
    const isPast = end.getTime() < today.getTime();
    const evalPoint = isFuture ? end : today;

    const tasks: CalendarTask[] = baseline
      .filter((t) => t.month === month)
      .map((t, idx): CalendarTask => {
        const key = `${month}-${idx}`;
        if (t.category === null) {
          return { key, category: null, title: t.title, detail: t.detail, status: "info" };
        }

        if (t.cadenceDays) {
          const last = mostRecentLog(logs, t.category, evalPoint);
          if (last) {
            const daysSince = daysBetween(toDate(last.date), evalPoint);
            if (daysSince < t.cadenceDays) {
              const nextDue = new Date(toDate(last.date).getTime() + t.cadenceDays * 86_400_000);
              return {
                key,
                category: t.category,
                title: t.title,
                detail: t.detail,
                status: "skip",
                note: `Not due yet — last applied ${last.date}${describeLog(last)}. Next application due around ${nextDue.toISOString().slice(0, 10)}.`,
              };
            }
            return {
              key,
              category: t.category,
              title: t.title,
              detail: t.detail,
              status: isFuture ? "upcoming" : isPast ? "overdue" : "due",
              note: `Last applied ${last.date}${describeLog(last)} — ${daysSince} days ago, past the ~${t.cadenceDays}-day window.`,
            };
          }
          return {
            key,
            category: t.category,
            title: t.title,
            detail: t.detail,
            status: isFuture ? "upcoming" : isPast ? "overdue" : "due",
          };
        }

        const done = logInMonth(logs, t.category, start, end);
        if (done) {
          return {
            key,
            category: t.category,
            title: t.title,
            detail: t.detail,
            status: "done",
            note: `Logged ${done.date}${describeLog(done)}.`,
          };
        }
        return {
          key,
          category: t.category,
          title: t.title,
          detail: t.detail,
          status: isFuture ? "upcoming" : isPast ? "overdue" : "due",
        };
      });

    if (!isFuture && !isPast) {
      const recentNitrogen = logs
        .filter((l) => l.type === "fertilize" && l.n_pct != null && l.n_pct > 0)
        .find((l) => {
          const days = daysBetween(toDate(l.date), today);
          return days >= 0 && days <= 14;
        });
      if (recentNitrogen) {
        tasks.unshift({
          key: `nitrogen-flush-${month}`,
          category: "mow",
          title: "Mow more frequently — recent nitrogen boost",
          detail: `You logged a nitrogen application on ${recentNitrogen.date}${describeLog(recentNitrogen)}. Expect a growth flush — mow every 4-5 days for the next couple of weeks instead of your usual schedule.`,
          status: "due",
          dynamic: true,
        });
      }

      for (const photo of photos) {
        if (!photo.diagnosis_summary) continue;
        const diagnosedAt = toDate(photo.taken_date);
        const category = categoryForDiagnosis(photo.diagnosis_summary);
        const resolved = logs.some(
          (l) => l.type === category && toDate(l.date).getTime() > diagnosedAt.getTime()
        );
        if (!resolved) {
          tasks.unshift({
            key: `photo-${photo.id}`,
            category,
            title: "Follow up on photo diagnosis",
            detail: photo.diagnosis_summary,
            status: "due",
            note: `From a photo uploaded ${photo.taken_date}.`,
            dynamic: true,
          });
        }
      }
    }

    months.push({ month, label: MONTH_LABELS[month - 1], tasks });
  }

  return months;
}
