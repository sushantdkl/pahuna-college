"use client";

import type { ReactNode } from "react";

export function ProviderPageHeader({ title, text, action }: { title: string; text: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-stone-950">{title}</h1>
        <p className="mt-1 max-w-2xl text-sm leading-6 text-stone-600">{text}</p>
      </div>
      {action}
    </div>
  );
}

export function LoadingBlock({ label }: { label: string }) {
  return (
    <div role="status" className="space-y-3 rounded-lg border border-stone-200 bg-white p-5">
      <span className="sr-only">{label}</span>
      {[0, 1, 2].map((item) => (
        <div key={item} className="h-5 animate-pulse rounded bg-stone-100" />
      ))}
    </div>
  );
}

export function EmptyBlock({ title, text, action }: { title: string; text: string; action?: ReactNode }) {
  return (
    <div className="rounded-lg border border-dashed border-stone-300 bg-white p-6">
      <h2 className="font-bold text-stone-950">{title}</h2>
      <p className="mt-1 text-sm leading-6 text-stone-600">{text}</p>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}

export function ErrorBlock({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div role="alert" className="flex flex-col gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800 sm:flex-row sm:items-center sm:justify-between">
      <span>{message}</span>
      <button type="button" onClick={onRetry} className="min-h-11 rounded-lg border border-red-300 px-4 text-sm font-semibold hover:bg-red-100">Try again</button>
    </div>
  );
}

const tones: Record<string, string> = {
  good: "bg-emerald-50 text-emerald-800",
  wait: "bg-amber-50 text-amber-900",
  quiet: "bg-stone-100 text-stone-700",
};

const statusText: Record<string, { label: string; tone: string }> = {
  PUBLISHED: { label: "Published", tone: "good" },
  IN_REVIEW: { label: "Waiting for approval", tone: "wait" },
  PAUSED: { label: "Hidden by admin", tone: "quiet" },
  PENDING: { label: "Needs your reply", tone: "wait" },
  CONFIRMED: { label: "Confirmed", tone: "good" },
  REJECTED: { label: "Declined", tone: "quiet" },
  CANCELLED: { label: "Cancelled by guest", tone: "quiet" },
  COMPLETED: { label: "Completed", tone: "quiet" },
  NEW: { label: "New", tone: "wait" },
  IN_PROGRESS: { label: "In progress", tone: "wait" },
  RESPONDED: { label: "Replied", tone: "good" },
  CLOSED: { label: "Closed", tone: "quiet" },
};

export function StatusTag({ status }: { status: string }) {
  const item = statusText[status] || { label: status, tone: "quiet" };
  return <span className={`inline-flex shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${tones[item.tone]}`}>{item.label}</span>;
}

export function StatusFilter({ value, options, onChange }: { value: string; options: string[]; onChange: (value: string) => void }) {
  return (
    <label className="flex items-center gap-2 text-sm font-semibold text-stone-700">
      Show
      <select value={value} onChange={(event) => onChange(event.target.value)} className="min-h-11 rounded-lg border border-stone-300 bg-white px-3 text-sm font-normal">
        <option value="">All</option>
        {options.map((option) => (
          <option key={option} value={option}>{statusText[option]?.label || option}</option>
        ))}
      </select>
    </label>
  );
}

export function Pager({ page, totalPages, onChange }: { page: number; totalPages: number; onChange: (page: number) => void }) {
  if (totalPages <= 1) return null;
  const button = "min-h-11 rounded-lg border border-stone-300 bg-white px-4 text-sm font-semibold disabled:opacity-40";
  return (
    <nav aria-label="Pages" className="flex items-center justify-between gap-3 text-sm text-stone-600">
      <button type="button" className={button} disabled={page <= 1} onClick={() => onChange(page - 1)}>Previous</button>
      <span>Page {page} of {totalPages}</span>
      <button type="button" className={button} disabled={page >= totalPages} onClick={() => onChange(page + 1)}>Next</button>
    </nav>
  );
}

export function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export function formatNpr(value = 0) {
  return `NPR ${value.toLocaleString("en-IN")}`;
}

export const primaryButton = "inline-flex min-h-11 items-center justify-center rounded-lg bg-emerald-700 px-4 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:opacity-50";
export const secondaryButton = "inline-flex min-h-11 items-center justify-center rounded-lg border border-stone-300 bg-white px-4 text-sm font-semibold text-stone-800 transition hover:bg-stone-50 disabled:opacity-50";
