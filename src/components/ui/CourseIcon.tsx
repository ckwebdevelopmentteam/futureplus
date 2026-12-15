import { CourseIconName } from "@/data/site-data";

export function CourseIcon({
  name,
  className = "w-[20px] h-[20px]",
  color = "#14261d",
}: {
  name: CourseIconName;
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {name === "art" && (
        <>
          <path d="M12 3a9 9 0 1 0 0 18c1 0 1.6-.8 1.6-1.6 0-.5-.2-.8-.4-1.1-.3-.3-.4-.6-.4-1 0-.9.7-1.6 1.6-1.6H16a5 5 0 0 0 5-5C21 6.5 17 3 12 3z" />
          <circle cx="7.5" cy="10.5" r="1" />
          <circle cx="10.5" cy="7" r="1" />
          <circle cx="15" cy="7.5" r="1" />
        </>
      )}
      {name === "chip" && (
        <>
          <rect x="6" y="6" width="12" height="12" rx="2" />
          <rect x="9.5" y="9.5" width="5" height="5" />
          <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
        </>
      )}
      {name === "rocket" && (
        <>
          <path d="M5 15c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z" />
          <path d="m12 15-3-3a22 22 0 0 1 2-4A13 13 0 0 1 22 2c0 2.7-.8 7.5-6 11a22 22 0 0 1-4 2z" />
          <path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5" />
        </>
      )}
      {name === "biz" && <path d="M4 20V10M10 20V4M16 20v-8M22 20H2" />}
      {name === "cam" && (
        <>
          <rect x="2" y="6" width="14" height="12" rx="2" />
          <path d="m16 10 6-3v10l-6-3" />
        </>
      )}
      {name === "cart" && (
        <>
          <circle cx="9" cy="20" r="1.5" />
          <circle cx="18" cy="20" r="1.5" />
          <path d="M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L21 8H6" />
        </>
      )}
      {name === "bolt" && <path d="M13 2 4 14h7l-1 8 9-12h-7z" />}
      {name === "fr" && <path d="M12 2 8 22M12 2l4 20M7 14h10M9.5 8h5" />}
      {name === "de" && <path d="M3 20h18M5 20V10l7-6 7 6v10M9 20v-6h6v6" />}
      {name === "globe" && (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
        </>
      )}
      {name === "exam" && (
        <>
          <path d="M9 3h6l1 2h3v16H5V5h3z" />
          <path d="m9 13 2 2 4-4" />
        </>
      )}
      {name === "ship" && (
        <path d="M2 18c2 2 4 2 6 0 2 2 4 2 6 0 2 2 4 2 6 0M4 15l-1-5h18l-1 5M12 10V3M8 6h8" />
      )}
      {name === "shield" && (
        <>
          <path d="M12 2 4 5v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V5z" />
          <path d="m9 12 2 2 4-4" />
        </>
      )}
      {name === "plane" && (
        <path d="M21 15V13l-8-5V3.5a1.5 1.5 0 0 0-3 0V8l-8 5v2l8-2.5V18l-2 1.5V21l3.5-1 3.5 1v-1.5L13 18v-5.5z" />
      )}
      {name === "gov" && (
        <path d="M3 21h18M5 21v-9M19 21v-9M9 21v-9M15 21v-9M2 12h20L12 3z" />
      )}
    </svg>
  );
}
