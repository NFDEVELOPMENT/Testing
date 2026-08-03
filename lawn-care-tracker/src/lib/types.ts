export type LogType =
  | "mow"
  | "fertilize"
  | "water"
  | "weed-control"
  | "pest-control"
  | "aerate"
  | "overseed"
  | "soil-test"
  | "other";

export interface LawnLog {
  id: number;
  type: LogType;
  date: string;
  product: string | null;
  n_pct: number | null;
  p_pct: number | null;
  k_pct: number | null;
  amount: string | null;
  notes: string | null;
  created_at: string;
}

export interface LawnPhoto {
  id: number;
  filename: string;
  taken_date: string;
  notes: string | null;
  diagnosis: string | null;
  diagnosis_summary: string | null;
  log_id: number | null;
  created_at: string;
}

export interface LawnProfile {
  id: 1;
  grass_type: "cool-season" | "warm-season";
  grass_species: string | null;
  region: string | null;
  lawn_size: string | null;
  updated_at: string;
}

export const LOG_TYPE_LABELS: Record<LogType, string> = {
  mow: "Mow",
  fertilize: "Fertilize",
  water: "Water",
  "weed-control": "Weed control",
  "pest-control": "Pest/disease control",
  aerate: "Aerate",
  overseed: "Overseed",
  "soil-test": "Soil test",
  other: "Other",
};
