"use client";

import { useEffect, useState } from "react";
import type { LawnLog, LogType } from "@/lib/types";
import { LOG_TYPE_LABELS } from "@/lib/types";

const TYPE_OPTIONS: LogType[] = [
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

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

export default function LogPage() {
  const [logs, setLogs] = useState<LawnLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [type, setType] = useState<LogType>("mow");
  const [date, setDate] = useState(todayISO());
  const [product, setProduct] = useState("");
  const [nPct, setNPct] = useState("");
  const [pPct, setPPct] = useState("");
  const [kPct, setKPct] = useState("");
  const [amount, setAmount] = useState("");
  const [notes, setNotes] = useState("");

  function loadLogs() {
    return fetch("/api/logs")
      .then((res) => res.json())
      .then((data) => setLogs(data.logs || []));
  }

  useEffect(() => {
    loadLogs().finally(() => setLoading(false));
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/logs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          date,
          product,
          n_pct: nPct,
          p_pct: pPct,
          k_pct: kPct,
          amount,
          notes,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Could not save activity.");
      }
      setProduct("");
      setNPct("");
      setPPct("");
      setKPct("");
      setAmount("");
      setNotes("");
      await loadLogs();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id: number) {
    await fetch(`/api/logs/${id}`, { method: "DELETE" });
    setLogs((prev) => prev.filter((l) => l.id !== id));
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-2xl font-semibold text-[var(--color-green-dark)]">Activity Log</h1>
        <p className="text-sm text-[var(--color-muted)]">
          Log what you did to your lawn. Your monthly calendar adapts based on what you log here —
          especially fertilizer and nitrogen applications.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-4 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:grid-cols-2 md:grid-cols-3"
      >
        <label className="flex flex-col gap-1 text-sm">
          Activity
          <select
            value={type}
            onChange={(e) => setType(e.target.value as LogType)}
            className="rounded-md border border-[var(--color-border)] px-2 py-1.5"
          >
            {TYPE_OPTIONS.map((t) => (
              <option key={t} value={t}>
                {LOG_TYPE_LABELS[t]}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 text-sm">
          Date
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            className="rounded-md border border-[var(--color-border)] px-2 py-1.5"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          Product / brand (optional)
          <input
            type="text"
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            placeholder="e.g. Scotts Turf Builder"
            className="rounded-md border border-[var(--color-border)] px-2 py-1.5"
          />
        </label>

        {type === "fertilize" && (
          <>
            <label className="flex flex-col gap-1 text-sm">
              N %
              <input
                type="number"
                step="0.1"
                min="0"
                value={nPct}
                onChange={(e) => setNPct(e.target.value)}
                className="rounded-md border border-[var(--color-border)] px-2 py-1.5"
              />
            </label>
            <label className="flex flex-col gap-1 text-sm">
              P %
              <input
                type="number"
                step="0.1"
                min="0"
                value={pPct}
                onChange={(e) => setPPct(e.target.value)}
                className="rounded-md border border-[var(--color-border)] px-2 py-1.5"
              />
            </label>
            <label className="flex flex-col gap-1 text-sm">
              K %
              <input
                type="number"
                step="0.1"
                min="0"
                value={kPct}
                onChange={(e) => setKPct(e.target.value)}
                className="rounded-md border border-[var(--color-border)] px-2 py-1.5"
              />
            </label>
          </>
        )}

        <label className="flex flex-col gap-1 text-sm">
          Amount (optional)
          <input
            type="text"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="e.g. 2 lbs, 1 bag"
            className="rounded-md border border-[var(--color-border)] px-2 py-1.5"
          />
        </label>

        <label className="col-span-full flex flex-col gap-1 text-sm">
          Notes (optional)
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={2}
            className="rounded-md border border-[var(--color-border)] px-2 py-1.5"
          />
        </label>

        {error && <p className="col-span-full text-sm text-[var(--color-red)]">{error}</p>}

        <div className="col-span-full">
          <button
            type="submit"
            disabled={submitting}
            className="rounded-md bg-[var(--color-green)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--color-green-dark)] disabled:opacity-60"
          >
            {submitting ? "Saving..." : "Log activity"}
          </button>
        </div>
      </form>

      <div>
        <h2 className="mb-3 text-lg font-semibold">History</h2>
        {loading ? (
          <p className="text-sm text-[var(--color-muted)]">Loading...</p>
        ) : logs.length === 0 ? (
          <p className="text-sm text-[var(--color-muted)]">No activity logged yet.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {logs.map((log) => (
              <li
                key={log.id}
                className="flex items-start justify-between gap-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-3 text-sm"
              >
                <div>
                  <div className="font-medium">
                    {log.date} — {LOG_TYPE_LABELS[log.type]}
                  </div>
                  <div className="text-[var(--color-muted)]">
                    {[
                      log.product,
                      log.n_pct != null || log.p_pct != null || log.k_pct != null
                        ? `N-P-K ${log.n_pct ?? "-"}-${log.p_pct ?? "-"}-${log.k_pct ?? "-"}`
                        : null,
                      log.amount,
                      log.notes,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </div>
                </div>
                <button
                  onClick={() => handleDelete(log.id)}
                  className="shrink-0 text-xs text-[var(--color-red)] hover:underline"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
