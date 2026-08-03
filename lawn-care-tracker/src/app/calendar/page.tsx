"use client";

import { useEffect, useState } from "react";
import type { CalendarTask, MonthPlan } from "@/lib/calendar";
import { LOG_TYPE_LABELS } from "@/lib/types";

const STATUS_STYLES: Record<CalendarTask["status"], string> = {
  done: "bg-[var(--color-green-pale)] text-[var(--color-green-dark)]",
  skip: "bg-[var(--color-green-pale)] text-[var(--color-green-dark)]",
  due: "bg-[var(--color-amber-pale)] text-[var(--color-amber)]",
  overdue: "bg-[var(--color-red-pale)] text-[var(--color-red)]",
  upcoming: "bg-[var(--color-bg)] text-[var(--color-muted)]",
  info: "bg-[var(--color-bg)] text-[var(--color-muted)]",
};

const STATUS_LABELS: Record<CalendarTask["status"], string> = {
  done: "Done",
  skip: "Not due yet",
  due: "Due now",
  overdue: "Overdue",
  upcoming: "Upcoming",
  info: "Info",
};

function TaskRow({ task }: { task: CalendarTask }) {
  return (
    <li className="rounded-md border border-[var(--color-border)] bg-white p-2.5 text-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-medium">
          {task.dynamic && <span className="mr-1" aria-hidden>✨</span>}
          {task.title}
        </span>
        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_STYLES[task.status]}`}>
          {STATUS_LABELS[task.status]}
        </span>
      </div>
      <p className="mt-1 text-[var(--color-muted)]">{task.detail}</p>
      {task.note && <p className="mt-1 text-xs italic text-[var(--color-muted)]">{task.note}</p>}
      {task.category && (
        <p className="mt-1 text-xs text-[var(--color-muted)]">Category: {LOG_TYPE_LABELS[task.category]}</p>
      )}
    </li>
  );
}

function MonthCard({
  plan,
  isCurrent,
  aiAvailable,
  year,
}: {
  plan: MonthPlan;
  isCurrent: boolean;
  aiAvailable: boolean;
  year: number;
}) {
  const [insights, setInsights] = useState<string | null>(null);
  const [loadingInsights, setLoadingInsights] = useState(false);
  const [insightError, setInsightError] = useState<string | null>(null);

  async function fetchInsights() {
    setLoadingInsights(true);
    setInsightError(null);
    try {
      const res = await fetch("/api/calendar/insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ year, month: plan.month }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not get AI insights.");
      setInsights(data.insights || "No insights available.");
    } catch (err) {
      setInsightError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoadingInsights(false);
    }
  }

  return (
    <div
      className={`flex flex-col gap-3 rounded-lg border p-4 ${
        isCurrent
          ? "border-[var(--color-green)] bg-[var(--color-green-pale)]/30 ring-1 ring-[var(--color-green)]"
          : "border-[var(--color-border)] bg-[var(--color-surface)]"
      }`}
    >
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">{plan.label}</h3>
        {isCurrent && (
          <span className="rounded-full bg-[var(--color-green)] px-2 py-0.5 text-xs font-medium text-white">
            This month
          </span>
        )}
      </div>

      <ul className="flex flex-col gap-2">
        {plan.tasks.map((task) => (
          <TaskRow key={task.key} task={task} />
        ))}
      </ul>

      {aiAvailable && (
        <div className="border-t border-[var(--color-border)] pt-2">
          {!insights && !loadingInsights && (
            <button
              onClick={fetchInsights}
              className="text-xs font-medium text-[var(--color-green-dark)] hover:underline"
            >
              ✨ Get AI insights for {plan.label}
            </button>
          )}
          {loadingInsights && <p className="text-xs text-[var(--color-muted)]">Thinking...</p>}
          {insightError && <p className="text-xs text-[var(--color-red)]">{insightError}</p>}
          {insights && <p className="text-xs leading-relaxed text-[var(--color-ink)]">{insights}</p>}
        </div>
      )}
    </div>
  );
}

export default function CalendarPage() {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [months, setMonths] = useState<MonthPlan[]>([]);
  const [aiAvailable, setAiAvailable] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/calendar?year=${year}`)
      .then((res) => res.json())
      .then((data) => {
        setMonths(data.months || []);
        setAiAvailable(Boolean(data.aiAvailable));
      })
      .finally(() => setLoading(false));
  }, [year]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--color-green-dark)]">Monthly Calendar</h1>
          <p className="text-sm text-[var(--color-muted)]">
            A season-long lawn care plan, adjusted automatically from your activity log and photo
            diagnoses.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setYear((y) => y - 1)}
            className="rounded-md border border-[var(--color-border)] px-2 py-1 text-sm hover:bg-[var(--color-bg)]"
          >
            ← {year - 1}
          </button>
          <span className="font-medium">{year}</span>
          <button
            onClick={() => setYear((y) => y + 1)}
            className="rounded-md border border-[var(--color-border)] px-2 py-1 text-sm hover:bg-[var(--color-bg)]"
          >
            {year + 1} →
          </button>
        </div>
      </div>

      {!aiAvailable && !loading && (
        <p className="rounded-md border border-[var(--color-amber)] bg-[var(--color-amber-pale)] p-3 text-sm text-[var(--color-amber)]">
          AI insights are off. Add an <code>ANTHROPIC_API_KEY</code> to your <code>.env.local</code> file
          and restart the server to get personalized monthly notes on top of the rule-based checklist
          below.
        </p>
      )}

      {loading ? (
        <p className="text-sm text-[var(--color-muted)]">Loading calendar...</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {months.map((plan) => (
            <MonthCard
              key={plan.month}
              plan={plan}
              isCurrent={year === now.getFullYear() && plan.month === now.getMonth() + 1}
              aiAvailable={aiAvailable}
              year={year}
            />
          ))}
        </div>
      )}
    </div>
  );
}
