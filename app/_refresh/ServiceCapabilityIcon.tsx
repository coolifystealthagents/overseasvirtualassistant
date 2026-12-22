import type { ReactNode } from "react";

const shapes: Record<string, ReactNode> = {
  briefcase: <><rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3M3 12h18m-11 0v3h4v-3"/></>,
  building: <><rect x="4" y="3" width="16" height="18" rx="1"/><path d="M8 7h2m4 0h2M8 11h2m4 0h2M8 15h2m4 0h2M10 21v-3h4v3"/></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18m-13 5h2m4 0h2m-8 3h2"/></>,
  plane: <><path d="M17 21v-8l4-4-1-2-5 2-5-6-2 1 3 7-5 3-3-1-1 2 5 3 3 5 2-1-1-3 3-5 1 7z"/></>,
  shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></>,
};
const homeIcons: Record<string, string> = {
  "executive-assistance": "briefcase",
  "calendar-and-inbox-management": "calendar",
  "travel-and-expense-support": "plane",
  "real-estate-virtual-assistance": "building"
};
const capabilityIcons: Record<string, string> = {};
export function ServiceCapabilityIcon({ item, area }: { item: string; area: "home" | "scope" }) {
  const shape = shapes[(area === "home" ? homeIcons : capabilityIcons)[item]];
  if (!shape) return null;
  return <svg data-home-service-icon={area === "home" ? "" : undefined} data-native-scope-icon={area === "scope" ? "" : undefined}
    aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
    style={{ flex: "0 0 24px", marginTop: 1 }}>{shape}</svg>;
}
