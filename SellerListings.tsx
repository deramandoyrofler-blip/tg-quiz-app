'use client';

import { useEffect, useRef, useState } from 'react';
import GiftSearch, { normalizeGiftNumber } from './GiftSearch';

const listings = [
  { name: 'Chill Flame', number: '172527', price: '6,2', seller: 'noaccessible', slug: 'ChillFlame-172527', asset: '/chill-flame-172527', backdrop: '/chill-flame-172527-backdrop.svg', description: 'Модель: Tiki Torch · Фон: Burgundy · Символ: Lemon', tags: ['Tiki Torch', 'Burgundy', 'Lemon'] },
];

function GiftPreview({ asset, backdrop }: { asset: string; backdrop: string }) {
  const container = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const node = container.current;
    if (!node || !('IntersectionObserver' in window)) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    let cancelled = false;
    let loading = false;
    let animation: import('lottie-web').AnimationItem | undefined;
    const sync = async () => {
      if (!visible || motion.matches) {
        animation?.pause();
        if (motion.matches) setReady(false);
        return;
      }
      if (animation) {
        if (animation.isLoaded) setReady(true);
        animation.play();
        return;
      }
      if (loading) return;
      loading = true;
      try {
        const { default: lottie } = await import('lottie-web');
        if (cancelled) return;
        animation = lottie.loadAnimation({ container: node, renderer: 'svg', autoplay: false, loop: true, path: `${asset}.json` });
        animation.addEventListener('DOMLoaded', () => {
          if (!cancelled && !motion.matches) {
            setReady(true);
            if (visible) animation?.play();
          }
        });
      } catch {
        // The static Telegram preview remains visible.
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      void sync();
    }, { threshold: 0.15 });
    observer.observe(node);
    motion.addEventListener('change', sync);
    return () => {
      cancelled = true;
      observer.disconnect();
      motion.removeEventListener('change', sync);
      animation?.destroy();
    };
  }, [asset]);

  return (
    <div className="relative aspect-square overflow-hidden rounded-md bg-[#6d414a] bg-cover bg-center" style={{ backgroundImage: `url(${backdrop})` }}>
      {!ready && <span className="absolute inset-0 grid place-items-center text-sm text-white">Превью подарка</span>}
      <div aria-hidden="true" className={`absolute inset-0 bg-cover bg-center ${ready ? 'invisible' : ''}`} style={{ backgroundImage: `url(${asset}.jpg)` }} />
      <div aria-hidden="true" ref={container} className={`absolute inset-[9%] ${ready ? '' : 'invisible'}`} />
      <span className="absolute bottom-2 left-2 rounded border border-white/35 bg-black/65 px-1.5 py-0.5 text-xs text-white">Telegram NFT</span>
    </div>
  );
}

const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b4f78c]';

function Purchase({ gift }: { gift: (typeof listings)[number] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const title = `purchase-title-${gift.slug}`;
  const description = `purchase-description-${gift.slug}`;

  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()} className={`mt-2 min-h-11 w-full rounded-md bg-[#b4f78c] px-2 text-sm font-semibold text-[#182416] hover:bg-[#c8ffa8] ${focus}`}>
        Купить
      </button>
      <dialog ref={dialog} aria-labelledby={title} aria-describedby={description} className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-2xl border border-white/15 bg-[#191a1d] p-5 text-white backdrop:bg-black/75">
        <h3 id={title} className="text-xl font-semibold">{gift.name} #{gift.number}</h3>
        <p className="mt-2 text-lg font-semibold text-[#b4f78c]">{gift.price} TON</p>
        <div id={description} className="mt-3 space-y-2 text-sm text-zinc-300">
          <p>{gift.description}</p>
          <p>Подтверждение откроет чат с @{gift.seller} в Telegram. Мини-приложение не списывает TON и не передаёт подарок.</p>
        </div>
        <div className="mt-5 flex flex-wrap justify-end gap-2">
          <button type="button" autoFocus onClick={() => dialog.current?.close()} className={`min-h-11 rounded-lg border border-white/20 px-3 text-sm ${focus}`}>Отмена</button>
          <a href={`https://t.me/${gift.seller}`} target="_blank" rel="noopener noreferrer" onClick={() => dialog.current?.close()} className={`inline-flex min-h-11 items-center rounded-lg bg-[#b4f78c] px-3 text-sm font-semibold text-[#182416] ${focus}`}>Подтвердить покупку</a>
        </div>
      </dialog>
    </>
  );
}

export default function SellerListings({ favorites, onToggle, favoritesOnly = false }: {
  favorites: string[];
  onToggle: (slug: string) => void;
  favoritesOnly?: boolean;
}) {
  const [search, setSearch] = useState('');
  const text = search.trim().replace(/^#+/, '').toLowerCase();
  const visible = listings.filter(gift => favoritesOnly
    ? favorites.includes(gift.slug)
    : [gift.name, gift.slug, ...gift.tags].some(tag => tag.toLowerCase().includes(text)) || (/^\d+$/.test(normalizeGiftNumber(search)) && normalizeGiftNumber(gift.number).includes(normalizeGiftNumber(search))));

  return (
    <section aria-labelledby="seller-listing-title" className="mb-7">
      <h2 id="seller-listing-title" className="mb-3 text-xl font-semibold">Объявления продавцов <span className="ml-2 text-sm font-normal text-zinc-300">{visible.length}</span></h2>
      {!favoritesOnly && (
        <div className="mb-4"><GiftSearch value={search} onChange={setSearch} /></div>
      )}
      {!visible.length && <p role="status" className="rounded-xl border border-dashed border-white/15 p-4 text-sm text-zinc-300">{favoritesOnly ? 'Нет сохранённых объявлений продавцов.' : 'Ничего не найдено. Попробуйте другой тег, название или номер.'}</p>}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {visible.map(gift => (
          <article key={gift.slug} className="min-w-0 rounded-lg border border-white/10 bg-[#1b1b1d]">
            <div className="relative">
            <a href={`https://t.me/nft/${gift.slug}`} target="_blank" rel="noopener noreferrer" aria-label={`Оригинал ${gift.name} №${gift.number} в Telegram`} className={`block rounded-md ${focus}`}>
              <GiftPreview asset={gift.asset} backdrop={gift.backdrop} />
            </a>
            <button type="button" aria-label={`В избранном: ${gift.name} #${gift.number}`} aria-pressed={favorites.includes(gift.slug)} onClick={() => onToggle(gift.slug)} className={`absolute right-1 top-1 grid size-11 place-items-center rounded-lg bg-black/75 ${favorites.includes(gift.slug) ? 'text-[#b4f78c]' : 'text-white'} ${focus}`}>
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" stroke="currentColor" strokeWidth="2" fill={favorites.includes(gift.slug) ? 'currentColor' : 'none'}><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8Z" /></svg>
            </button>
            </div>
            <div className="p-2">
              <h3 className="text-sm font-semibold text-white">{gift.name}</h3>
              <p className="text-sm text-zinc-300">#{gift.number}</p>
              <p className="mt-1 break-words text-sm text-zinc-300">{gift.tags.join(' · ')}</p>
              <p className="mt-2 text-sm font-semibold text-white">{gift.price} TON</p>
              <Purchase gift={gift} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
