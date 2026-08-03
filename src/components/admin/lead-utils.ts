export const STATUSES = [
  "New",
  "Contacted",
  "Meeting Scheduled",
  "Proposal Sent",
  "Won",
  "Lost",
] as const;

export type LeadStatus = (typeof STATUSES)[number];

export const STATUS_STYLES: Record<string, string> = {
  New: "border-primary/40 bg-primary/12 text-primary",
  Contacted: "border-sky-400/35 bg-sky-400/10 text-sky-300",
  "Meeting Scheduled": "border-violet-400/35 bg-violet-400/10 text-violet-300",
  "Proposal Sent": "border-amber-400/35 bg-amber-400/10 text-amber-300",
  Won: "border-emerald-400/35 bg-emerald-400/10 text-emerald-300",
  Lost: "border-rose-400/35 bg-rose-400/10 text-rose-300",
};

/** Returns the stored status verbatim. Falls back to "New" only when the DB value is empty. */
export function statusOf(value: string | null | undefined): string {
  return (value ?? "").trim() || "New";
}

export function formatDate(iso: string | null): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString(undefined, {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
