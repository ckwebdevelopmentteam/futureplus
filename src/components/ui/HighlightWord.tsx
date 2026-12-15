import { SITE_ASSETS } from "@/data/site-data";

interface HighlightWordProps {
  children: React.ReactNode;
  as?: "h1" | "h2" | "span";
  className?: string;
}

export function HighlightWord({
  children,
  as: Tag = "span",
  className = "",
}: HighlightWordProps) {
  return (
    <span className="relative inline-flex items-start pr-[24px] md:pr-[30px] pb-[14px] md:pb-[22px]">
      <Tag
        className={`inline-block rotate-[5deg] text-[#497e64] ${className}`}
        style={{ color: "#497e64" }}
      >
        {children}
      </Tag>
      <img
        src={SITE_ASSETS.sparkle}
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-0 right-0 w-[22px] md:w-[32px] h-auto"
      />
      <img
        src={SITE_ASSETS.underline}
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute bottom-0 left-0 right-0 w-full h-[24px] md:h-[38px] object-fill"
      />
    </span>
  );
}
