import { SITE_ASSETS } from "@/data/site-data";

interface BrandLogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = "dark",
  compact = false,
  className = "",
}: BrandLogoProps) {
  const isLight = variant === "light";

  const height = compact ? "h-[26px]" : isLight ? "h-[60px] md:h-[76px]" : "h-[40px] md:h-[50px]";
  const frame = compact
    ? "rounded-[10px] bg-white px-[8px] py-[4px] border border-[rgba(20,38,29,0.12)]"
    : isLight
      ? "rounded-[14px] bg-[#f4f0e5] px-[14px] py-[8px] border border-white/20 shadow-xs"
      : "";

  return (
    <span className={`inline-flex items-center justify-center select-none ${frame} ${className}`}>
      {/* The square sharing image has a wide white margin around the wordmark. */}
      <span className={`flex aspect-[12/5] items-center justify-center overflow-hidden ${height}`}>
        <img
          src={SITE_ASSETS.logoOfficial}
          alt="Future+ Foundery"
          width={1080}
          height={1080}
          className="h-[400%] w-auto max-w-none shrink-0"
        />
      </span>
    </span>
  );
}
