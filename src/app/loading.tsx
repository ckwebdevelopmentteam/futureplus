export default function Loading() {
  return (
    <div role="status" className="bp-container flex min-h-[75svh] flex-col justify-center gap-8 py-32">
      <span className="sr-only">Loading page…</span>
      <div aria-hidden="true" className="grid items-center gap-10 lg:grid-cols-2">
        <div className="flex flex-col gap-5">
          <div className="fp-skeleton h-4 w-40 rounded-full" />
          <div className="fp-skeleton h-16 w-full rounded-2xl" />
          <div className="fp-skeleton h-16 w-4/5 rounded-2xl" />
          <div className="fp-skeleton mt-2 h-6 w-full rounded-full" />
          <div className="fp-skeleton h-6 w-3/4 rounded-full" />
          <div className="fp-skeleton mt-4 h-12 w-48 rounded-full" />
        </div>
        <div className="fp-skeleton aspect-[4/3] rounded-[28px]" />
      </div>
    </div>
  );
}
