export function normalizeGiftNumber(value: string) {
  return value.trim().replace(/^[#№]\s*/, '').replace(/\s/g, '');
}

export default function GiftSearch({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return <label className="flex min-h-11 min-w-0 items-center gap-3 rounded-md border border-[#363636] bg-[#242424] px-3 text-[#b0b0b0] focus-within:ring-2 focus-within:ring-[#b4f78c]">
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-4 shrink-0"><circle cx="10" cy="10" r="6" /><path d="m15 15 5 5" /></svg>
    <input type="search" aria-label="Поиск по названию NFT / номеру" placeholder="Поиск по названию NFT / номеру" value={value} onChange={event => onChange(event.target.value)} className="min-h-11 w-full min-w-0 bg-transparent text-base text-white outline-none placeholder:text-[#b0b0b0]" />
  </label>;
}
