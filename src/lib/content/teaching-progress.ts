"use client";

export const COMPLETED_TEACHINGS_KEY = "gyf_completed_teachings_v1";

export function readCompletedTeachings(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(COMPLETED_TEACHINGS_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export function writeCompletedTeachings(slugs: string[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(COMPLETED_TEACHINGS_KEY, JSON.stringify(slugs));
  } catch {
    // Ignore storage quota or private-mode restrictions.
  }
}

export function toggleCompletedTeaching(slug: string, current: string[]): string[] {
  const exists = current.includes(slug);
  const next = exists ? current.filter((item) => item !== slug) : [...current, slug];
  writeCompletedTeachings(next);
  return next;
}
