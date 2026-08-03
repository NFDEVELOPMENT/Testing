"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { CalendarTask, MonthPlan } from "@/lib/calendar";
import type { LawnLog } from "@/lib/types";
import { LOG_TYPE_LABELS } from "@/lib/types";

const STATUS_STYLES: Record<CalendarTask["status"], string> = {
  done: "bg-[var(--color-green-pale)] text-[var(--color-green-dark)]",
  skip: "bg-[var(--color-green-pale)] text-[var(--color-green-dark)]",
  due: "bg-[var(--color-amber-pale)] text-[var(--color-amber)]",
  overdue: "bg-[var(--color-red-pale)] text-[var(--color-red)]",
  upcoming: "bg-[var(--color-bg)] text-[var(--color-muted)]",
  info: "bg-[var(--color-bg)] text-[var(--color-muted)]",
};

export default function DashboardPage() {
  const [thisMonth, setThisMonth] = useState<MonthPlan | null>(null);
  const [recentLogs, setRecentLogs] = useState<LawnLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const now = new Date();
    Promise.all([
      fetch(`/api/calendar?year=${now.getFullYear()}`).then((r) => r.json()),
      fetch("/api/logs").then((r) => r.json()),
    ]).then(([calendarData, logsData]) => {
      const month = (calendarData.months || []).find((m: MonthPlan) => m.month === now.getMonth() + 1);
      setThisMonth(month || null);
      setRecentLogs((logsData.logs || []).slice(0, 5));
      setLoading(false);
    });
  }, []);

  const actionable = thisMonth?.tasks.filter((t) => t.status === "due" || t.status === "overdue") ?? [];

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-2xl font-semibold text-[var(--color-green-dark)]">Lawn Dashboard</h1>
        <p className="text-sm text-[var(--color-muted)]">
          A quick look at what your lawn needs right now.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/log"
          className="rounded-md bg-[var(--color-green)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--color-green-dark)]"
        >
          + Log activity
        </Link>
        <Link
          href="/photos"
          className="rounded-md border border-[var(--color-green)] px-4 py-2 text-sm font-medium text-[var(--color-green-dark)] hover:bg-[var(--color-green-pale)]"
        >
          + Upload photo
        </Link>
        <Link
          href="/calendar"
          className="rounded-md border border-[var(--color-border)] px-4 py-2 text-sm font-medium hover:bg-[var(--color-surface)]"
        >
          View full calendar
        </Link>
      </div>

      <section>
        <h2 className="mb-3 text-lg font-semibold">
          {thisMonth ? `${thisMonth.label} — what needs attention` : "This month"}
        </h2>
        {loading ? (
          <p className="text-sm text-[var(--color-muted)]">Loading...</p>
        ) : actionable.length === 0 ? (
          <p className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] p-3 text-sm text-[var(--color-muted)]">
            Nothing urgent right now — you&apos;re on top of it.
          </p>
        ) : (
          <ul className="flex flex-col gap-2">
            {actionable.map((task) => (
              <li
                key={task.key}
                className="flex items-center justify-between gap-3 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] p-3 text-sm"
              >
                <div>
                  <span className="font-medium">
                    {task.dynamic && <span className="mr-1" aria-hidden>✨</span>}
                    {task.title}
                  </span>
                  <p className="text-[var(--color-muted)]">{task.detail}</p>
                </div>
                <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_STYLES[task.status]}`}>
                  {task.status === "overdue" ? "Overdue" : "Due now"}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Recent activity</h2>
        {recentLogs.length === 0 ? (
          <p className="text-sm text-[var(--color-muted)]">
            No activity logged yet.{" "}
            <Link href="/log" className="text-[var(--color-green-dark)] hover:underline">
              Log your first entry
            </Link>
            .
          </p>
        ) : (
          <ul className="flex flex-col gap-2">
            {recentLogs.map((log) => (
              <li
                key={log.id}
                className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] p-3 text-sm"
              >
                <span className="font-medium">{log.date}</span> — {LOG_TYPE_LABELS[log.type]}
                {log.product ? ` · ${log.product}` : ""}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
