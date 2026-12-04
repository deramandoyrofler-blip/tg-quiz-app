export default function Loading() {
  return <div role="status" aria-live="polite" className="flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-[#101113] px-6 text-white">
    <div className="relative flex h-28 w-28 items-center justify-center">
      <div className="absolute inset-0 rounded-[36px] border border-[#b4f78c]/15 motion-safe:animate-pulse" />
      <div className="flex h-20 w-20 -rotate-6 items-center justify-center rounded-[26px] bg-[#b4f78c] text-[#182416] shadow-[0_0_70px_#b4f78c20]">
        <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-11 w-11 shrink-0"><path d="M10 18h28l3 24H7l3-24ZM17 20V13a7 7 0 0 1 14 0v7" strokeLinejoin="round" /></svg>
      </div>
    </div>
    <p className="mt-7 text-4xl font-extrabold tracking-tight">giftly<span className="text-[#b4f78c]">.</span></p>
    <p className="mt-3 text-sm text-zinc-300">У каждой находки — своя история</p>
    <div className="mt-10 flex items-center gap-3 text-sm text-zinc-300"><span className="h-4 w-4 rounded-full border-2 border-[#b4f78c]/25 border-t-[#b4f78c] motion-safe:animate-spin" />Открываем маркетплейс</div>
    <p className="mt-12 text-xs tracking-widest text-zinc-300">TELEGRAM GIFTS MARKETPLACE</p>
  </div>;
}
