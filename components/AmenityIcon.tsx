/**
 * Line icons for the suite amenities (03/12/2026), drawn on a 24px grid with one hairline weight so
 * they read as a set. Colour comes from the parent (currentColor). Decorative: the label carries the meaning.
 */
export type AmenityIconName = "suites" | "bed" | "air" | "fridge" | "wifi" | "tv" | "sea" | "linen" | "housekeeping";

const paths: Record<AmenityIconName, React.ReactNode> = {
  suites: <>
    <path d="M4 20.5V4.5h16v16M2.5 20.5h19" />
    <path d="M6.75 7.5h2v3h-2zM11 7.5h2v3h-2zM15.25 7.5h2v3h-2zM6.75 13h2v3h-2zM11 13h2v3h-2zM15.25 13h2v3h-2z" />
  </>,
  bed: <>
    <path d="M5 10.5V7a1.5 1.5 0 0 1 1.5-1.5h11A1.5 1.5 0 0 1 19 7v3.5" />
    <path d="M3 19.5v-7.5a1.5 1.5 0 0 1 1.5-1.5h15A1.5 1.5 0 0 1 21 12v7.5M3 16h18" />
    <path d="M7.25 10.5V9a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75v1.5M12.25 10.5V9a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75v1.5" />
  </>,
  air: <>
    <rect x="2.5" y="4.5" width="19" height="7.5" rx="1" />
    <path d="M5.5 9.25h13" />
    <path d="M8.5 15c0 1.4-1.25 2-1.25 3.75M12 15v4M15.5 15c0 1.4 1.25 2 1.25 3.75" />
  </>,
  fridge: <>
    <rect x="6" y="2.75" width="12" height="18.5" rx="1.5" />
    <path d="M6 10h12M9 5.5v2M9 12.75v3" />
  </>,
  wifi: <>
    <path d="M2.75 9.25a13.5 13.5 0 0 1 18.5 0M5.75 12.6a9 9 0 0 1 12.5 0M8.8 15.9a4.6 4.6 0 0 1 6.4 0" />
    <circle cx="12" cy="19" r=".9" fill="currentColor" stroke="none" />
  </>,
  tv: <>
    <rect x="2.5" y="4" width="19" height="12.5" rx="1" />
    <path d="M12 16.5v3.75M8 20.25h8" />
  </>,
  sea: <>
    <path d="M7.5 11a4.5 4.5 0 0 1 9 0M3 11h18M12 3.5v1.5M5.6 6.1l1 1M18.4 6.1l-1 1" />
    <path d="M3 15.25q1.5-1.2 3 0t3 0 3 0 3 0 3 0 3 0M6 19.25q1.5-1.2 3 0t3 0 3 0 3 0" />
  </>,
  linen: <>
    <rect x="3.5" y="13" width="17" height="6.5" rx="1" />
    <path d="M3.5 16.25h17M5.5 13v-3a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1v3M7.5 9V6.5a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1V9" />
  </>,
  housekeeping: <>
    <path d="M5 17.5a7 7 0 0 1 14 0M12 10.5V8.5M10.25 8.5h3.5M3 17.5h18M4.5 20.5h15" />
  </>,
};

export function AmenityIcon({ name, className }: { name: AmenityIconName; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}
