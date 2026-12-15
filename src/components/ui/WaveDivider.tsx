import { SITE_ASSETS } from "@/data/site-data";

export type WaveVariant = "default" | "gray" | "light-green" | "green";

const WAVE_SRC: Record<WaveVariant, string> = {
  default: SITE_ASSETS.waveDefault,
  gray: SITE_ASSETS.waveGray,
  "light-green": SITE_ASSETS.waveLightGreen,
  green: SITE_ASSETS.waveGreen,
};

export function WaveDivider({
  variant = "gray",
  className = "",
}: {
  variant?: WaveVariant;
  className?: string;
}) {
  return (
    <div
      className={`relative w-full h-[64px] md:h-[90px] overflow-hidden select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <div
        className="absolute inset-x-0 bottom-0 h-[56px] md:h-[76px]"
        style={{
          backgroundImage: `url(${WAVE_SRC[variant]})`,
          backgroundRepeat: "repeat-x",
          backgroundPosition: "center top",
          backgroundSize: "1920px auto",
        }}
      />
    </div>
  );
}
