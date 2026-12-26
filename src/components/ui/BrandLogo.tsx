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

  if (compact) {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-[10px] bg-white px-[8px] py-[4px] border border-[rgba(20,38,29,0.12)] ${className}`}
      >
        <img
          src="/images/futureplus/logo.png"
          alt="Future+ Foundery"
          className="h-[26px] w-auto object-contain"
        />
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center select-none ${
        isLight
          ? "rounded-[14px] bg-[#f4f0e5] px-[14px] py-[8px] border border-white/20 shadow-xs"
          : ""
      } ${className}`}
    >
      <img
        src="/images/futureplus/logo.png"
        alt="Future+ Foundery"
        width={520}
        height={201}
        className={`w-auto object-contain ${isLight ? "h-[60px] md:h-[76px]" : "h-[34px] md:h-[42px]"}`}
      />
    </span>
  );
}
