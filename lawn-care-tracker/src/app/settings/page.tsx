"use client";

import { useEffect, useState } from "react";
import type { LawnProfile } from "@/lib/types";

export default function SettingsPage() {
  const [profile, setProfile] = useState<LawnProfile | null>(null);
  const [aiAvailable, setAiAvailable] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/settings")
      .then((res) => res.json())
      .then((data) => {
        setProfile(data.profile);
        setAiAvailable(Boolean(data.aiAvailable));
      })
      .finally(() => setLoading(false));
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!profile) return;
    setSaving(true);
    setSaved(false);
    setError(null);
    try {
      const res = await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not save settings.");
      setProfile(data.profile);
      setSaved(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSaving(false);
    }
  }

  if (loading || !profile) {
    return <p className="text-sm text-[var(--color-muted)]">Loading...</p>;
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-2xl font-semibold text-[var(--color-green-dark)]">Settings</h1>
        <p className="text-sm text-[var(--color-muted)]">
          Your lawn profile shapes the baseline monthly calendar before your activity log adjusts it.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex max-w-lg flex-col gap-4 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-4"
      >
        <fieldset className="flex flex-col gap-2">
          <legend className="text-sm font-medium">Grass type</legend>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name="grass_type"
              checked={profile.grass_type === "cool-season"}
              onChange={() => setProfile({ ...profile, grass_type: "cool-season" })}
            />
            Cool-season (Kentucky bluegrass, fescue, ryegrass)
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name="grass_type"
              checked={profile.grass_type === "warm-season"}
              onChange={() => setProfile({ ...profile, grass_type: "warm-season" })}
            />
            Warm-season (Bermuda, Zoysia, St. Augustine, Centipede)
          </label>
        </fieldset>

        <label className="flex flex-col gap-1 text-sm">
          Grass species (optional)
          <input
            type="text"
            value={profile.grass_species ?? ""}
            onChange={(e) => setProfile({ ...profile, grass_species: e.target.value })}
            placeholder="e.g. Kentucky Bluegrass"
            className="rounded-md border border-[var(--color-border)] px-2 py-1.5"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          Region / ZIP (optional)
          <input
            type="text"
            value={profile.region ?? ""}
            onChange={(e) => setProfile({ ...profile, region: e.target.value })}
            placeholder="e.g. Northern Virginia, 22101"
            className="rounded-md border border-[var(--color-border)] px-2 py-1.5"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          Lawn size (optional)
          <input
            type="text"
            value={profile.lawn_size ?? ""}
            onChange={(e) => setProfile({ ...profile, lawn_size: e.target.value })}
            placeholder="e.g. 5,000 sq ft"
            className="rounded-md border border-[var(--color-border)] px-2 py-1.5"
          />
        </label>

        {error && <p className="text-sm text-[var(--color-red)]">{error}</p>}
        {saved && <p className="text-sm text-[var(--color-green-dark)]">Saved.</p>}

        <button
          type="submit"
          disabled={saving}
          className="self-start rounded-md bg-[var(--color-green)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--color-green-dark)] disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save settings"}
        </button>
      </form>

      <div className="max-w-lg rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-sm">
        <h2 className="font-medium">AI features</h2>
        <p className="mt-1 text-[var(--color-muted)]">
          Status: {aiAvailable ? (
            <span className="font-medium text-[var(--color-green-dark)]">Enabled</span>
          ) : (
            <span className="font-medium text-[var(--color-amber)]">Disabled</span>
          )}
        </p>
        <p className="mt-2 text-[var(--color-muted)]">
          To enable AI-personalized calendar insights and photo diagnosis, copy{" "}
          <code>.env.example</code> to <code>.env.local</code>, add your{" "}
          <code>ANTHROPIC_API_KEY</code>, and restart the dev server. The rule-based calendar always
          works without a key.
        </p>
      </div>
    </div>
  );
}
