"use client";

import { useSyncExternalStore } from "react";

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const WEEK = 7 * DAY;

// Captured once on the client so the snapshot stays stable between renders.
const clientNow = typeof window === "undefined" ? 0 : Date.now();

function subscribe() {
  return () => {};
}

function formatRelative(date: Date, now: number): string {
  const diff = now - date.getTime();
  if (diff < HOUR) return `${Math.max(1, Math.floor(diff / MINUTE))}m ago`;
  if (diff < DAY) return `${Math.floor(diff / HOUR)}h ago`;
  if (diff < 2 * DAY) return "Yesterday";
  if (diff < WEEK) return `${Math.floor(diff / DAY)}d ago`;
  return `${Math.floor(diff / WEEK)}w ago`;
}

function formatAbsolute(date: Date): string {
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
}

interface RelativeTimeProps {
  date: string;
  className?: string;
}

// Renders an absolute date on the server (so prerendering stays static) and a relative time on the client.
export function RelativeTime({ date, className }: RelativeTimeProps) {
  const now = useSyncExternalStore(
    subscribe,
    () => clientNow,
    () => null,
  );
  const parsed = new Date(date);

  return (
    <time dateTime={date} className={className}>
      {now === null ? formatAbsolute(parsed) : formatRelative(parsed, now)}
    </time>
  );
}
