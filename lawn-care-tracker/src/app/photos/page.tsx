"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { LawnPhoto } from "@/lib/types";

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

export default function PhotosPage() {
  const [photos, setPhotos] = useState<LawnPhoto[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [analyzingId, setAnalyzingId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [file, setFile] = useState<File | null>(null);
  const [takenDate, setTakenDate] = useState(todayISO());
  const [notes, setNotes] = useState("");

  function loadPhotos() {
    return fetch("/api/photos")
      .then((res) => res.json())
      .then((data) => setPhotos(data.photos || []));
  }

  useEffect(() => {
    loadPhotos().finally(() => setLoading(false));
  }, []);

  async function handleUpload(e: React.FormEvent) {
    e.preventDefault();
    if (!file) {
      setError("Choose a photo first.");
      return;
    }
    setUploading(true);
    setError(null);
    try {
      const form = new FormData();
      form.append("photo", file);
      form.append("taken_date", takenDate);
      form.append("notes", notes);

      const res = await fetch("/api/photos", { method: "POST", body: form });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed.");

      setFile(null);
      setNotes("");
      await loadPhotos();

      handleAnalyze(data.photo.id, true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setUploading(false);
    }
  }

  async function handleAnalyze(id: number, silent = false) {
    setAnalyzingId(id);
    if (!silent) setError(null);
    try {
      const res = await fetch(`/api/photos/${id}/analyze`, { method: "POST" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "AI diagnosis failed.");
      await loadPhotos();
    } catch (err) {
      if (!silent) setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setAnalyzingId(null);
    }
  }

  async function handleDelete(id: number) {
    await fetch(`/api/photos/${id}`, { method: "DELETE" });
    setPhotos((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-2xl font-semibold text-[var(--color-green-dark)]">Photo Diagnosis</h1>
        <p className="text-sm text-[var(--color-muted)]">
          Upload a photo of a problem spot and get an AI diagnosis. Confirmed issues automatically show
          up as follow-up tasks on this month&apos;s calendar until you log a matching treatment.
        </p>
      </div>

      <form
        onSubmit={handleUpload}
        className="grid grid-cols-1 gap-4 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:grid-cols-2"
      >
        <label className="flex flex-col gap-1 text-sm">
          Photo
          <input
            type="file"
            accept="image/jpeg,image/png,image/gif,image/webp"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            className="rounded-md border border-[var(--color-border)] px-2 py-1.5"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Date taken
          <input
            type="date"
            value={takenDate}
            onChange={(e) => setTakenDate(e.target.value)}
            required
            className="rounded-md border border-[var(--color-border)] px-2 py-1.5"
          />
        </label>
        <label className="col-span-full flex flex-col gap-1 text-sm">
          What are you noticing? (optional)
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={2}
            placeholder="e.g. brown circular patches near the fence"
            className="rounded-md border border-[var(--color-border)] px-2 py-1.5"
          />
        </label>
        {error && <p className="col-span-full text-sm text-[var(--color-red)]">{error}</p>}
        <div className="col-span-full">
          <button
            type="submit"
            disabled={uploading}
            className="rounded-md bg-[var(--color-green)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--color-green-dark)] disabled:opacity-60"
          >
            {uploading ? "Uploading..." : "Upload & diagnose"}
          </button>
        </div>
      </form>

      {loading ? (
        <p className="text-sm text-[var(--color-muted)]">Loading...</p>
      ) : photos.length === 0 ? (
        <p className="text-sm text-[var(--color-muted)]">No photos yet.</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="flex flex-col gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-3"
            >
              <div className="relative aspect-video w-full overflow-hidden rounded-md bg-[var(--color-bg)]">
                <Image
                  src={`/uploads/${photo.filename}`}
                  alt={photo.notes || "Lawn photo"}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
              <div className="text-sm text-[var(--color-muted)]">{photo.taken_date}</div>
              {photo.notes && <p className="text-sm">{photo.notes}</p>}

              {photo.diagnosis_summary ? (
                <div className="rounded-md bg-[var(--color-green-pale)] p-2 text-sm">
                  <p className="font-medium text-[var(--color-green-dark)]">{photo.diagnosis_summary}</p>
                  {photo.diagnosis && (
                    <p className="mt-1 whitespace-pre-line text-xs text-[var(--color-ink)]">
                      {photo.diagnosis}
                    </p>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => handleAnalyze(photo.id)}
                  disabled={analyzingId === photo.id}
                  className="self-start rounded-md border border-[var(--color-green)] px-3 py-1 text-xs font-medium text-[var(--color-green-dark)] hover:bg-[var(--color-green-pale)] disabled:opacity-60"
                >
                  {analyzingId === photo.id ? "Analyzing..." : "✨ Diagnose with AI"}
                </button>
              )}

              <button
                onClick={() => handleDelete(photo.id)}
                className="self-start text-xs text-[var(--color-red)] hover:underline"
              >
                Delete photo
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
