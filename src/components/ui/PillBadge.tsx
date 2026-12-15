interface PillBadgeProps {
  text: string;
  bg?: string;
  dotColor?: string;
  textColor?: string;
  className?: string;
}

export function PillBadge({
  text,
  bg = "#ffffff",
  dotColor = "#e8722c",
  textColor = "#14261d",
  className = "",
}: PillBadgeProps) {
  return (
    <div
      className={`inline-flex items-center gap-[10px] rounded-full px-5 py-[6px] w-fit ${className}`}
      style={{ backgroundColor: bg }}
    >
      <span
        className="w-[6px] h-[6px] rounded-full shrink-0"
        style={{ backgroundColor: dotColor }}
      />
      <p
        className="bp-body-medium text-[14px] md:text-[16px] leading-[1.4em] m-0"
        style={{ color: textColor }}
      >
        {text}
      </p>
    </div>
  );
}
