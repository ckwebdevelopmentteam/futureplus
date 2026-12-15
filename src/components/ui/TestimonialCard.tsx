import { SITE_ASSETS, TestimonialItem } from "@/data/site-data";

export function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <div className={`relative pt-[30px] w-full ${item.rotateClass}`}>
      <img
        src={SITE_ASSETS.testimonialStar}
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-0 left-0 w-[50px] h-[50px] z-10 -rotate-6"
      />
      <div
        className="rounded-[20px] px-[30px] pt-[40px] pb-[30px] flex flex-col justify-between gap-[60px] md:gap-[80px] h-full"
        style={{ backgroundColor: item.cardBg }}
      >
        <p className="bp-card-title text-[#14261d] m-0">{item.quote}</p>

        <div className="flex items-center gap-[16px]">
          <div className="w-[56px] h-[56px] rounded-full overflow-hidden shrink-0">
            <img
              src={item.avatar}
              alt={item.name}
              className="w-full h-full object-cover rounded-full"
            />
          </div>
          <div className="flex flex-col gap-[2px]">
            <div className="bp-label-display text-[#14261d]">{item.name}</div>
            <p className="bp-body m-0" style={{ color: "#45564b" }}>
              {item.meta}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
