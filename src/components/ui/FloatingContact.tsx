import Link from "next/link";
import { ClipboardList, Phone } from "lucide-react";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/data/site-data";

export function FloatingContact({ scanning = false }: { scanning?: boolean }) {
  const actions = [
    {
      label: "Contact form",
      href: scanning ? "/contact?type=scanning#enquiry" : "/contact#enquiry",
      icon: <ClipboardList aria-hidden="true" size={20} className="text-[#b85010]" />,
    },
    {
      label: "Call us",
      href: SITE_CONFIG.phoneHref,
      icon: <Phone aria-hidden="true" size={19} className="fill-current text-[#0866f5]" />,
    },
    {
      label: "WhatsApp",
      href: buildWhatsAppUrl(),
      icon: (
        <svg aria-hidden="true" viewBox="0 0 16 16" className="size-5 fill-current text-[#128a42]">
          <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.103a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93a7.9 7.9 0 0 0-2.327-5.606zM7.994 14.521a6.57 6.57 0 0 1-3.355-.919l-.24-.144-2.494.655.665-2.433-.156-.25a6.57 6.57 0 0 1-1.01-3.504c0-3.626 2.958-6.585 6.594-6.585a6.55 6.55 0 0 1 4.66 1.932 6.55 6.55 0 0 1 1.929 4.66c-.004 3.636-2.962 6.588-6.593 6.588zm3.615-4.932c-.198-.1-1.17-.58-1.354-.644-.182-.068-.315-.1-.446.1-.133.198-.514.644-.63.778-.115.132-.232.15-.43.05-.198-.1-.837-.308-1.593-.983-.59-.525-.986-1.175-1.102-1.373-.115-.198-.012-.305.087-.404.09-.089.198-.232.297-.348.1-.115.133-.198.198-.33.067-.134.034-.249-.016-.349-.05-.099-.447-1.076-.612-1.473-.16-.387-.323-.334-.446-.34-.115-.006-.248-.007-.38-.007a.73.73 0 0 0-.53.248c-.182.198-.694.678-.694 1.655s.711 1.92.81 2.052c.1.134 1.399 2.139 3.39 2.999.474.204.844.326 1.133.418.476.151.91.13 1.253.079.382-.057 1.17-.48 1.338-.944.165-.464.165-.861.115-.944-.049-.083-.181-.132-.38-.231z" />
        </svg>
      ),
      target: "_blank",
      rel: "noopener noreferrer",
    },
  ];

  return (
    <nav
      aria-label="Quick contact"
      className="fixed right-[max(0.5rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 grid gap-2 md:right-[max(1rem,env(safe-area-inset-right))] md:top-1/2 md:bottom-auto md:-translate-y-1/2 md:gap-2.5"
    >
      {actions.map(({ label, href, icon, target, rel }) => (
        <Link
          key={label}
          href={href}
          target={target}
          rel={rel}
          aria-label={label}
          className="group relative grid size-11 place-items-center rounded-full border border-secondary/20 bg-(--bp-cream-light) text-secondary shadow-[0_3px_12px_rgba(33,19,49,0.18)] transition-colors hover:border-secondary hover:bg-secondary-soft focus-visible:bg-secondary-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary md:size-12"
        >
          {icon}
          <span
            aria-hidden="true"
            className="pointer-events-none invisible absolute top-1/2 right-full mr-2 -translate-y-1/2 whitespace-nowrap rounded-full bg-secondary px-3 py-1.5 text-sm font-semibold text-white opacity-0 transition-opacity group-focus-visible:visible group-focus-visible:opacity-100 md:group-hover:visible md:group-hover:opacity-100"
          >
            {label}
          </span>
        </Link>
      ))}
    </nav>
  );
}
