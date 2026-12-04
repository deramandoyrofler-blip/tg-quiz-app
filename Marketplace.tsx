'use client';

import { useEffect, useRef, useState } from 'react';
import Loading from './loading';
import SellerListings from './SellerListings';
import Image from 'next/image';
import Script from 'next/script';

type TelegramUser = { id: number; first_name: string; last_name?: string; username?: string; photo_url?: string };
function readTelegram() {
  const app = (window as Window & { Telegram?: { WebApp?: { initDataUnsafe?: { user?: TelegramUser }; ready?: () => void } } }).Telegram?.WebApp;
  app?.ready?.();
  return app?.initDataUnsafe?.user ?? null;
}

function firstVisit(user: TelegramUser | null) {
  const key = `giftly-first-visit:${user?.id ?? 'guest'}`;
  try {
    const previous = localStorage.getItem(key);
    if (previous && Number.isFinite(Date.parse(previous))) return previous;
    const now = new Date().toISOString();
    localStorage.setItem(key, now);
    return now;
  } catch { return null; }
}

type IconName = 'user' | 'grid' | 'heart' | 'bag' | 'chart' | 'search' | 'chevron' | 'close' | 'arrow' | 'plus' | 'filter' | 'wallet' | 'check';
function Icon({ name, className = '' }: { name: IconName; className?: string }) {
  const paths: Record<IconName, string> = {
    user: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M4 21v-2a8 8 0 0 1 16 0v2',
    grid: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
    heart: 'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z',
    bag: 'M5 7h14l2 14H3L5 7Z M8 8V6a4 4 0 0 1 8 0v2',
    chart: 'M4 20V11 M12 20V4 M20 20V8',
    search: 'M21 21l-5-5 M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0',
    chevron: 'm9 5 7 7-7 7',
    close: 'm6 6 12 12 M6 18 18 6',
    arrow: 'M5 12h14 M13 6l6 6-6 6',
    plus: 'M12 5v14 M5 12h14',
    filter: 'M4 7h16 M4 17h16 M8 4v6 M16 14v6',
    wallet: 'M20 8V5H4v15h16V8H4 M16 11h6v6h-6z',
    check: 'm5 12 4 4L19 6',
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={`h-5 w-5 shrink-0 ${className}`}><path d={paths[name]} /></svg>;
}
function Ton({ className = '' }: { className?: string }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className={`h-4 w-4 shrink-0 ${className}`} fill="none"><path d="M4 5h16l-8 15L4 5Z M12 5v15" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>;
}
type Gift = { id: number; name: string; number: string; price: number; kind: string; color: string; tag?: string };
const gifts: Gift[] = [
  { id: 1, name: 'Plush Pepe', number: '12 408', price: 245, kind: 'frog', color: '#486663', tag: 'Редкий' },
  { id: 2, name: 'Diamond Ring', number: '8 291', price: 38.5, kind: 'ring', color: '#5b4b77' },
  { id: 3, name: 'Durov’s Cap', number: '3 704', price: 125, kind: 'cap', color: '#405b81', tag: 'Тренд' },
  { id: 4, name: 'Lol Pop', number: '21 093', price: 8.9, kind: 'pop', color: '#7b5068' },
  { id: 5, name: 'Precious Peach', number: '6 182', price: 17.2, kind: 'peach', color: '#765c47' },
  { id: 6, name: 'Eternal Rose', number: '15 602', price: 12.8, kind: 'rose', color: '#704554' },
  { id: 7, name: 'Magic Potion', number: '9 315', price: 24.5, kind: 'potion', color: '#4f4978', tag: 'Редкий' },
  { id: 8, name: 'Swiss Watch', number: '4 028', price: 62, kind: 'watch', color: '#4c6068' },
];
function GiftArt({ kind, id, className = '' }: { kind: string; id: string; className?: string }) {
  return <svg viewBox="0 0 240 200" aria-hidden="true" className={`h-full w-full ${className}`}>
    <defs>
      <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff2b3" /><stop offset=".35" stopColor="#e9b950" /><stop offset=".6" stopColor="#a96a1d" /><stop offset=".8" stopColor="#ffde7b" /><stop offset="1" stopColor="#be862e" /></linearGradient>
      <linearGradient id={`${id}-main`} x1="0" y1="0" x2=".9" y2="1"><stop stopColor={kind === 'frog' ? '#b6db83' : kind === 'cap' ? '#656e83' : '#ffb6d8'} /><stop offset=".5" stopColor={kind === 'frog' ? '#77ad56' : kind === 'cap' ? '#252c3c' : '#df5aab'} /><stop offset="1" stopColor={kind === 'frog' ? '#426b39' : kind === 'cap' ? '#111827' : '#8f2e83'} /></linearGradient>
      <linearGradient id={`${id}-ice`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#e9ffff" /><stop offset=".45" stopColor="#9be9ef" /><stop offset="1" stopColor="#4396c0" /></linearGradient>
      <radialGradient id={`${id}-peach`} cx=".3" cy=".2"><stop stopColor="#ffe4a8" /><stop offset=".6" stopColor="#ffa789" /><stop offset="1" stopColor="#e96677" /></radialGradient>
      <filter id={`${id}-shadow`} x="-50%" y="-50%" width="200%" height="220%"><feDropShadow dx="0" dy="12" stdDeviation="7" floodOpacity=".27" /></filter>
    </defs>
    <ellipse cx="120" cy="174" rx="49" ry="8" fill="#101216" opacity=".18" />
    <g filter={`url(#${id}-shadow)`}>
      {kind === 'frog' && <g><ellipse cx="120" cy="134" rx="43" ry="38" fill={`url(#${id}-main)`} /><ellipse cx="85" cy="156" rx="20" ry="13" fill="#648e48" /><ellipse cx="154" cy="156" rx="20" ry="13" fill="#6e9c4d" /><ellipse cx="120" cy="96" rx="48" ry="35" fill={`url(#${id}-main)`} /><ellipse cx="96" cy="67" rx="20" ry="22" fill="#91bb69" /><ellipse cx="143" cy="67" rx="20" ry="22" fill="#91bb69" /><ellipse cx="98" cy="65" rx="13" ry="15" fill="#f8f2d8" /><ellipse cx="143" cy="65" rx="13" ry="15" fill="#f8f2d8" /><ellipse cx="102" cy="66" rx="5" ry="9" fill="#282b25" /><ellipse cx="140" cy="66" rx="5" ry="9" fill="#282b25" /><path d="M87 103q33 27 66-1-28 12-66 1" fill="#873f36" /><path d="M91 102q29 14 59 0" fill="none" stroke="#c88166" strokeWidth="5" /><ellipse cx="120" cy="137" rx="22" ry="25" fill="#aac57c" /></g>}
      {kind === 'ring' && <g transform="rotate(-24 120 110)"><ellipse cx="120" cy="125" rx="37" ry="44" fill="none" stroke={`url(#${id}-gold)`} strokeWidth="15" /><path d="m87 64 15-18h35l16 18-33 37Z" fill={`url(#${id}-ice)`} /><path d="m87 64 33 37-12-37 12-18 13 18-13 37 33-37ZM87 64h66" stroke="#e2ffff" strokeWidth="1.8" fill="none" /><path d="m94 86 8 9m43-10-9 11" stroke="#f4cf70" strokeWidth="7" /></g>}
      {kind === 'cap' && <g transform="rotate(-14 120 110)"><path d="M65 121c0-54 20-76 56-76 37 0 58 30 57 76Z" fill={`url(#${id}-main)`} /><path d="M64 117c25-12 77-14 111 3 20 9 20 20-3 24-35 9-83 2-112-7-15-5-13-12 4-20" fill="#202635" /><path d="M91 52c-10 15-14 38-14 61M122 47v63" stroke="#81889a" strokeOpacity=".3" fill="none" strokeWidth="2" /><path d="m113 82 11-5 11 5-11 17Z" stroke="#9ca9be" fill="none" strokeWidth="2" /></g>}
      {kind === 'pop' && <g transform="rotate(23 120 100)"><rect x="115" y="100" width="10" height="77" rx="5" fill="#e8d2c3" /><circle cx="120" cy="81" r="45" fill={`url(#${id}-main)`} /><path d="M120 81c-19-25-40 13-12 24 34 15 49-29 24-44-34-22-65 25-38 49" fill="none" stroke="#ffe0e6" strokeWidth="10" strokeLinecap="round" /><path d="M96 47q-15 5-17 22" stroke="#fff0f3" strokeWidth="5" strokeLinecap="round" fill="none" /></g>}
      {kind === 'peach' && <g><path d="M121 77c-54-36-83 25-51 62 24 27 42 23 52 29 17-10 48-9 55-46 8-40-26-59-56-45" fill={`url(#${id}-peach)`} /><path d="M124 80q-17 27-3 65" stroke="#e67b7b" strokeWidth="3" fill="none" /><path d="M121 78q-2-39 42-40-5 35-42 40" fill="#6caa57" /><path d="m122 75 28-25" stroke="#acd480" strokeWidth="2" /><path d="m119 78-8-23" stroke="#805c3f" strokeWidth="7" strokeLinecap="round" /></g>}
      {kind === 'rose' && <g transform="rotate(16 120 100)"><path d="m120 160 2-75" stroke="#739960" strokeWidth="8" /><path d="M120 142q-40-2-35-28 29-1 35 28M122 121q37-2 32-25-29 0-32 25" fill="#709e5d" /><path d="M120 102C74 99 72 59 93 51c7-26 44-25 53-4 30 1 26 45-26 55" fill="#ba3c62" /><path d="M95 54q-9 43 32 39 34-13 14-42-27-16-39 8 0 22 25 19 20-23-7-22" stroke="#f0829f" strokeWidth="8" fill="none" strokeLinecap="round" /></g>}
      {kind === 'potion' && <g transform="rotate(12 120 100)"><rect x="105" y="35" width="30" height="28" rx="5" fill={`url(#${id}-gold)`} /><path d="M104 61v24c-51 36-43 82 16 82s67-47 16-82V61Z" fill={`url(#${id}-ice)`} /><path d="M82 118q39-15 77 0c18 49-95 49-77 0" fill={`url(#${id}-main)`} /><path d="M95 93q-25 26-12 47" stroke="#efffff" strokeWidth="6" strokeLinecap="round" fill="none" /><path d="m122 108-5 15h13l-9 19 3-15h-12Z" fill="#ffe9ac" /></g>}
      {kind === 'watch' && <g transform="rotate(-25 120 100)"><rect x="104" y="27" width="33" height="148" rx="12" fill={`url(#${id}-gold)`} /><path d="M105 40h30m-30 13h30m-30 96h30m-30 13h30" stroke="#9c722c" strokeWidth="3" /><circle cx="120" cy="101" r="38" fill={`url(#${id}-gold)`} /><circle cx="120" cy="101" r="29" fill="#233b38" /><path d="M120 79v23l16 10M120 76v4m-25 21h4m46 0h-4m-21 25v-4" stroke="#f5d890" strokeWidth="3" strokeLinecap="round" /><rect x="157" y="95" width="7" height="12" rx="3" fill="#d8ac51" /></g>}
    </g>
    <path d="m181 43 2 7 7 2-7 2-2 7-2-7-7-2 7-2Z" fill="#fff" opacity=".65" />
  </svg>;
}
function load<T,>(key: string, fallback: T): T { try { return JSON.parse(localStorage.getItem(key) || 'null') ?? fallback; } catch { return fallback; } }
const button = 'min-h-11 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4f78c]';

function BrandAvatar() {
  return <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-full bg-[#163322] shadow-[0_0_14px_#82ff623f]">
    <Image src="/giftly-avatar.webp" width={40} height={40} alt="" className="size-full object-cover brightness-110" />
  </span>;
}

function HolidayWordmark() {
  return <span className="relative inline-block">
    <span className="relative inline-block">g<svg aria-hidden="true" viewBox="0 0 48 34" className="pointer-events-none absolute -left-[.24em] top-[.24em] w-[1.08em] -translate-y-1/2 -rotate-12">
      <path d="M8 25C13 8 23 2 35 8c5 2 7 7 7 13l-8-3-3 8Z" fill="#e44858" stroke="#681f32" strokeWidth="2" />
      <path d="M8 23c8-2 17-2 25 0l1 7c-9-2-18-2-27 0Z" fill="#fff4e6" stroke="#d5c6c6" strokeWidth="1.5" />
      <circle cx="42" cy="21" r="5" fill="#fff4e6" />
    </svg></span>iftly
  </span>;
}

function WinterArtwork() {
  return <svg aria-hidden="true" viewBox="0 0 300 260" className="h-full w-full">
    <ellipse cx="155" cy="226" rx="112" ry="15" fill="#d8f4f8" opacity=".25" />
    <path d="M151 47 102 109h24l-43 50h30l-48 58h172l-48-58h30l-43-50h24Z" fill="#276359" stroke="#81cdb5" strokeWidth="2" />
    <path d="M151 47v170H65l48-58H83l43-50h-24Z" fill="#459481" opacity=".45" />
    <path d="M117 110q33 23 67 22m-86 32q52 31 112 21" fill="none" stroke="#f7cd85" strokeWidth="3" />
    <path d="m151 22 5 12 13 1-10 8 3 13-11-7-11 7 3-13-10-8 13-1Z" fill="#ffe2a0" />
    <circle cx="130" cy="111" r="6" fill="#ff8594" /><circle cx="174" cy="139" r="7" fill="#f6c97e" /><circle cx="120" cy="179" r="7" fill="#9ee6ef" /><circle cx="185" cy="193" r="6" fill="#ff8594" />
    <rect x="49" y="201" width="39" height="28" rx="4" fill="#c64b60" /><path d="M68 201v28m-19-18h39" stroke="#ffe2a0" strokeWidth="3" />
    <rect x="218" y="189" width="43" height="39" rx="5" fill="#8dd3dc" /><path d="M240 190v38m-22-25h43" stroke="#fff4e6" strokeWidth="3" />
    <g fill="#e4f8ff"><circle cx="62" cy="79" r="3" /><circle cx="223" cy="73" r="4" /><circle cx="251" cy="129" r="2" /><circle cx="73" cy="138" r="3" /><circle cx="201" cy="34" r="2" /><circle cx="94" cy="37" r="2" /></g>
  </svg>;
}
function Profile({ balance, owned, listed, favoriteCount, onTopUp, onCollection, telegram, visitedAt }: {
  balance: number; owned: number[]; listed: number[]; favoriteCount: number;
  onTopUp: () => void; onCollection: () => void;
  telegram: TelegramUser | null; visitedAt: string | null;
}) {
  const [failedPhoto, setFailedPhoto] = useState<string>();
  const name = telegram ? [telegram.first_name, telegram.last_name].filter(Boolean).join(' ') : '';
  const username = telegram?.username;
  const photo = telegram?.photo_url;
  const collectionValue = gifts.filter(g => owned.includes(g.id)).reduce((sum, g) => sum + g.price, 0);
  return <div className="mx-auto max-w-4xl space-y-6">
    <div><p className="mb-2 text-sm text-[#b4f78c]">Твой личный кабинет</p><h1 className="text-3xl font-semibold tracking-tight">Профиль</h1></div>
    <section className="flex flex-wrap items-center gap-5 rounded-3xl border border-white/10 bg-gradient-to-br from-[#283729] to-[#191d1b] p-6 md:p-8">
      <div className="grid size-20 shrink-0 place-items-center overflow-hidden rounded-3xl bg-[#b4f78c] text-3xl font-bold text-[#182416]">
        {photo && /^https:\/\//i.test(photo) && photo !== failedPhoto ? <Image src={photo} width={80} height={80} alt="Аватар из Telegram" className="size-full object-cover" onError={() => setFailedPhoto(photo)} /> : name.trim().slice(0, 1).toUpperCase() || <Icon name="user" />}
      </div>
      <div className="min-w-0 flex-1">
        <h2 className="break-words text-2xl font-semibold">{name || 'Профиль Telegram'}</h2>
        {username && <p className="mt-1 break-all text-sm text-[#c6f8a9]">@{username}</p>}
        <p className="mt-2 text-sm text-zinc-300">{telegram ? 'Данные из Telegram' : 'Открой приложение в Telegram, чтобы увидеть свой профиль.'}</p>
        <p className="mt-1 text-sm text-zinc-300">Первый вход на этом устройстве: {visitedAt ? <time dateTime={visitedAt}>{new Intl.DateTimeFormat('ru-RU', { dateStyle: 'long' }).format(new Date(visitedAt))}</time> : 'дата недоступна'}</p>
      </div>
    </section>
    <div className="grid gap-5 md:grid-cols-2">
      <section className="min-w-0 rounded-3xl border border-[#b4f78c]/20 bg-[#1c241d] p-6">
        <div className="flex items-center justify-between text-sm text-zinc-300"><h2>Баланс TON</h2><Icon name="wallet" /></div>
        <div className="mt-6 flex flex-wrap items-center gap-2"><Ton className="h-8 w-8 text-[#b4f78c]" /><span className="text-4xl font-semibold tracking-tight">{balance.toLocaleString('ru-RU', { maximumFractionDigits: 2 })}</span><span className="self-end pb-1 text-sm text-zinc-300">TON</span></div>
        <p className="mt-3 text-sm leading-relaxed text-zinc-300">Тестовые средства для покупок в демокаталоге. Это не баланс реального кошелька.</p>
        <button onClick={onTopUp} className={`${button} mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#b4f78c] px-4 text-sm font-semibold text-[#182416]`}><Icon name="plus" />Добавить 100 тестовых TON</button>
      </section>
      <section className="rounded-3xl border border-white/10 bg-[#191a1d] p-6">
        <h2 className="font-semibold">Моя коллекция</h2>
        <dl className="mt-5 space-y-4 text-sm">
          {[['Подарков', owned.length], ['На продаже', listed.length], ['В избранном', favoriteCount], ['Стоимость коллекции', `${collectionValue.toLocaleString('ru-RU', { maximumFractionDigits: 2 })} TON`]].map(([label, value]) => <div key={label} className="flex items-center justify-between gap-3"><dt className="text-zinc-300">{label}</dt><dd className="font-medium">{value}</dd></div>)}
        </dl>
        <button onClick={onCollection} className={`${button} mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 px-4 text-sm text-[#b4f78c]`}>Открыть мои подарки<Icon name="arrow" /></button>
      </section>
    </div>
    <p className="text-sm leading-relaxed text-zinc-300">Дата первого входа, демоколлекция и тестовые средства хранятся только на этом устройстве. Реальный TON-кошелёк не подключён.</p>
  </div>;
}
export default function Marketplace() {
  const [ready, setReady] = useState(false);
  const [telegram, setTelegram] = useState<TelegramUser | null>(null);
  const [visitedAt, setVisitedAt] = useState<string | null>(null);
  const syncTelegram = () => {
    const user = readTelegram();
    setTelegram(user);
    setVisitedAt(firstVisit(user));
  };
  useEffect(() => {
    syncTelegram();
    let active = true;
    const delay = new Promise(resolve => setTimeout(resolve, 1100));
    const fonts = document.fonts?.ready ?? Promise.resolve();
    Promise.all([delay, Promise.race([fonts, new Promise(resolve => setTimeout(resolve, 2500))])]).then(() => { if (active) setReady(true); });
    return () => { active = false; };
  }, []);
  return <><Script src="https://telegram.org/js/telegram-web-app.js" onReady={syncTelegram} />{ready ? <App telegram={telegram} visitedAt={visitedAt} /> : <Loading />}</>;
}
function App({ telegram, visitedAt }: { telegram: TelegramUser | null; visitedAt: string | null }) {
  const [page, setPage] = useState('Маркет');
  const [snow, setSnow] = useState(true);
  const [tab, setTab] = useState('Все подарки');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('popular');
  const [collection, setCollection] = useState('Все коллекции');
  const [maxPrice, setMaxPrice] = useState('');
  const [filters, setFilters] = useState(false);
  const [favorites, setFavorites] = useState<number[]>(() => load('giftly-favorites', []));
  const [sellerFavorites, setSellerFavorites] = useState<string[]>(() => load('giftly-seller-favorites', []));
  const toggleSellerFavorite = (slug: string) => setSellerFavorites(current => current.includes(slug) ? current.filter(item => item !== slug) : [...current, slug]);
  const [owned, setOwned] = useState<number[]>(() => load('giftly-owned', []));
  const [listed, setListed] = useState<number[]>(() => load('giftly-listed', []));
  const [listingPrices, setListingPrices] = useState<Record<number, number>>(() => load('giftly-listing-prices', {}));
  const [salePrice, setSalePrice] = useState('');
  const [priceError, setPriceError] = useState('');
  const [withdraw, setWithdraw] = useState(false);
  const [recipient, setRecipient] = useState('');
  const [withdrawError, setWithdrawError] = useState('');
  const catalog = gifts.map(g => ({ ...g, price: listed.includes(g.id) ? listingPrices[g.id] ?? g.price : g.price }));
  const [demoFunds, setDemoFunds] = useState<number>(() => load('giftly-demo-funds', 500));
  const balance = Math.round((demoFunds - gifts.filter(g => owned.includes(g.id)).reduce((sum, g) => sum + g.price, 0)) * 100) / 100;
  const [selected, setSelected] = useState<Gift | null>(null);
  const [wallet, setWallet] = useState(false);
  const [notice, setNotice] = useState('');
  const dialog = useRef<HTMLDivElement>(null);
  const modalOpen = !!selected || wallet;
  const openGift = (gift: Gift) => {
    setSelected(gift); setSalePrice(String(listingPrices[gift.id] ?? gift.price));
    setPriceError(''); setWithdraw(false); setWithdrawError('');
    setRecipient(telegram?.username ?? '');
  };
  const saveListing = () => {
    if (!selected || !owned.includes(selected.id)) return;
    const value = Number(salePrice.replace(',', '.'));
    if (!/^\d+(?:[.,]\d{1,2})?$/.test(salePrice.trim()) || !Number.isFinite(value) || value < 0.01 || value > 1000000) {
      setPriceError('Укажи цену от 0,01 до 1 000 000 TON, не больше двух знаков после запятой.'); return;
    }
    setListingPrices(v => ({ ...v, [selected.id]: value }));
    setListed(v => v.includes(selected.id) ? v : [...v, selected.id]);
    setNotice(`Демообъявление сохранено: ${value.toLocaleString('ru-RU')} TON`);
    setSelected(null);
  };
  useEffect(() => { try { localStorage.setItem('giftly-listing-prices', JSON.stringify(listingPrices)); } catch { setNotice('Не удалось сохранить цены'); } }, [listingPrices]);
  useEffect(() => { try { localStorage.setItem('giftly-seller-favorites', JSON.stringify(sellerFavorites)); } catch { setNotice('Не удалось сохранить избранные объявления'); } }, [sellerFavorites]);
  useEffect(() => { try { localStorage.setItem('giftly-demo-funds', JSON.stringify(demoFunds)); } catch { setNotice('Не удалось сохранить тестовый баланс'); } }, [demoFunds]);
  useEffect(() => { try { localStorage.setItem('giftly-favorites', JSON.stringify(favorites)); localStorage.setItem('giftly-owned', JSON.stringify(owned)); localStorage.setItem('giftly-listed', JSON.stringify(listed)); } catch { setNotice('Не удалось сохранить данные на устройстве'); } }, [favorites, owned, listed]);
  useEffect(() => { if (!notice) return; const t = setTimeout(() => setNotice(''), 4000); return () => clearTimeout(t); }, [notice]);
  useEffect(() => {
    if (!modalOpen) return;
    const previous = document.activeElement as HTMLElement;
    dialog.current?.focus();
    const listener = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setSelected(null); setWallet(false); }
      if (e.key === 'Tab') {
        const nodes = dialog.current?.querySelectorAll<HTMLElement>('button, input, select, [tabindex="0"]');
        if (!nodes?.length) return;
        const first = nodes[0], last = nodes[nodes.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === dialog.current)) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && (document.activeElement === last || document.activeElement === dialog.current)) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', listener);
    return () => { document.removeEventListener('keydown', listener); previous?.focus(); };
  }, [modalOpen]);
  const toggleFavorite = (id: number) => setFavorites(v => v.includes(id) ? v.filter(n => n !== id) : [...v, id]);
  const nav = [{ name: 'Маркет', icon: 'grid' }, { name: 'Избранное', icon: 'heart' }, { name: 'Мои подарки', icon: 'bag' }, { name: 'Профиль', icon: 'user' }] as const;
  return <div className="min-h-screen overflow-x-hidden bg-[#10161d] font-sans text-[#f3f3f5] selection:bg-[#b4f78c] selection:text-black">
    {snow && <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-20 overflow-hidden motion-reduce:hidden">
      {Array.from({ length: 32 }, (_, index) => (
        <span key={index} className="absolute top-0 rounded-full bg-[#e6f6ff] motion-safe:animate-[giftly-snowfall_linear_infinite]" style={{
          left: `${(index * 37.7) % 100}%`,
          width: 2 + index % 4,
          height: 2 + index % 4,
          opacity: 0.25 + (index % 5) * 0.12,
          animationDuration: `${9 + (index * 7) % 11}s`,
          animationDelay: `-${(index * 1.73) % 15}s`,
        }} />
      ))}
    </div>}
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[224px] flex-col border-r border-[#9cc6df]/20 bg-[#13202a] px-5 py-8 lg:flex">
      <a href="#" onClick={e => { e.preventDefault(); setPage('Маркет'); }} className={`${button} mb-12 flex items-center gap-2.5 px-3 text-2xl font-extrabold tracking-[-1px]`}><BrandAvatar /><HolidayWordmark /><span className="mb-3 h-1.5 w-1.5 rounded-full bg-[#f7cd85]" /></a>
      <div className="mb-4 px-3 text-xs font-medium tracking-[.13em] text-zinc-500">МАРКЕТПЛЕЙС</div>
      <nav className="space-y-2">{nav.map(n => <button key={n.name} onClick={() => { setPage(n.name); setTab('Все подарки'); }} className={`${button} flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium ${page === n.name ? 'bg-[#b4f78c]/10 text-[#b4f78c]' : 'text-zinc-300 hover:bg-white/5'}`}><Icon name={n.icon} />{n.name}{n.name === 'Избранное' && favorites.length > 0 && <span className="ml-auto text-xs">{favorites.length}</span>}</button>)}</nav>
      <div className="mt-auto rounded-2xl border border-white/10 bg-gradient-to-br from-[#283429] to-[#1b201c] p-4"><span className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-[#b4f78c]/10 text-[#b4f78c]"><Icon name="plus" /></span><p className="text-sm font-semibold">Подаркам — новую жизнь</p><p className="mt-2 text-sm leading-relaxed text-zinc-300">Собирай, продавай и находи особенное.</p><button onClick={() => setWallet(true)} className={`${button} mt-3 flex items-center gap-2 text-sm font-medium text-[#b4f78c]`}>Как это работает <Icon name="arrow" className="h-4 w-4" /></button></div>
      <div className="mt-6 flex justify-between px-2 text-xs text-zinc-500"><span>Telegram gifts marketplace</span><span>v.1.0</span></div>
    </aside>
    <div className="lg:ml-[224px]">
      <header className="flex min-h-[88px] flex-wrap items-center justify-between gap-3 border-b border-[#9cc6df]/20 bg-[#14212d] px-5 py-4 md:px-9">
        <div className="flex items-center gap-2 text-sm"><span className="text-lg font-extrabold lg:hidden"><HolidayWordmark /><span className="text-[#f7cd85]">.</span></span><span className="hidden text-zinc-300 lg:inline">Маркетплейс</span><Icon name="chevron" className="hidden h-3.5 w-3.5 text-zinc-500 lg:block" /><span className="hidden lg:inline">{page}</span><span className="ml-2 rounded-md border border-[#f7cd85]/30 bg-[#f7cd85]/10 px-2 py-1 text-xs text-[#ffe2a0]">Зимний выпуск</span></div>
        <div className="flex min-w-0 flex-wrap items-center gap-2 md:gap-3">
          <button type="button" aria-pressed={snow} onClick={() => setSnow(value => !value)} className={`${button} rounded-xl border border-[#9cc6df]/30 px-3 text-sm font-medium text-[#e6f6ff] motion-reduce:hidden ${snow ? 'bg-[#9cc6df]/15' : 'hover:bg-white/5'}`}>Снег</button>
          <button aria-label="Открыть баланс в профиле" onClick={() => setPage('Профиль')} className={`${button} hidden items-center gap-1 rounded-xl px-2 text-sm text-[#c6f8a9] md:flex`}><Ton />{balance.toLocaleString('ru-RU', { maximumFractionDigits: 2 })}<span>TON · демо</span></button>
          <button onClick={() => setWallet(true)} className={`${button} hidden items-center gap-2 rounded-xl border border-white/15 px-4 text-sm font-semibold text-zinc-200 xl:flex`}><Icon name="wallet" />Подключить кошелёк</button>
          <button aria-label="Открыть профиль" aria-pressed={page === 'Профиль'} onClick={() => { setPage('Профиль'); window.scrollTo({ top: 0, behavior: 'instant' }); }} className={`${button} flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#b4f78c] px-4 text-sm font-semibold text-[#182416] hover:bg-[#c8ffa8]`}><Icon name="user" />Профиль</button>
        </div>
      </header>
      <main className="mx-auto max-w-[1560px] px-5 pb-28 pt-7 md:px-9 lg:pb-10">
        {page === 'Профиль' ? <Profile telegram={telegram} visitedAt={visitedAt} balance={balance} owned={owned} listed={listed} favoriteCount={favorites.length + sellerFavorites.length} onTopUp={() => { setDemoFunds(v => v + 100); setNotice('Добавлено 100 тестовых TON. Реального пополнения нет.'); }} onCollection={() => { setPage('Мои подарки'); setTab('Все подарки'); setQuery(''); setCollection('Все коллекции'); setMaxPrice(''); }} /> : <>
        {page === 'Маркет' && <a href="#seller-listing-title" aria-label="Смотреть объявления продавцов" className={`${button} mb-7 block overflow-hidden rounded-[22px] border border-[#9cc6df]/25 bg-[#152538]`}>
          <Image src="/market-winter-banner.png" width={1376} height={768} alt="Маленькие подарки. Большая ценность. Больше, чем подарок. Покупай и продавай уникальные Telegram-подарки. Твоя следующая находка уже здесь. С Новым годом!" className="block h-auto w-full" />
          <span className="flex min-h-11 items-center gap-2 px-4 text-sm font-semibold text-[#b4f78c] sm:sr-only">Смотреть объявления <Icon name="arrow" className="h-4 w-4" /></span>
        </a>}
        {page === 'Мои подарки' && (
          <section aria-label="Загрузка подарка" className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#191a1d] p-4">
            <p id="gift-upload-help" className="max-w-lg text-sm text-zinc-300">
              Передайте NFT-подарок в чат @GiftLyManager — он автоматически зачислится в «Ваши подарки».
            </p>
            <a
              href="https://t.me/GiftLyManager?text=Hi"
              target="_blank"
              rel="noopener noreferrer"
              aria-describedby="gift-upload-help"
              className={`${button} inline-flex items-center gap-2 rounded-xl bg-[#b4f78c] px-4 text-sm font-semibold text-[#182416] hover:bg-[#c8ffa8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b4f78c]`}
            >
              Загрузить NFT-подарок <Icon name="arrow" className="h-4 w-4" />
            </a>
          </section>
        )}
        {page === 'Избранное' && <SellerListings favorites={sellerFavorites} onToggle={toggleSellerFavorite} favoritesOnly />}
        {page === 'Маркет' && <SellerListings favorites={sellerFavorites} onToggle={toggleSellerFavorite} />}
        {page === 'Мои подарки' && <section className="rounded-2xl border border-dashed border-white/15 px-5 py-12 text-center">
          <h1 className="text-2xl font-semibold">Мои подарки</h1>
          <p className="mt-3 text-sm text-zinc-300">У вас пока нет подтверждённых подарков. Вы можете приобрести их на маркете или загрузить самостоятельно.</p>
          <button onClick={() => setPage('Маркет')} className={`${button} mt-4 px-4 text-sm text-[#b4f78c]`}>Перейти на Маркет</button>
        </section>}
        </>}
        <footer className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/[.07] pt-5 text-xs text-zinc-400"><span>Не просто вещи. Часть твоей истории.</span><span>Демоверсия · Цены в TON · Без реальных сделок</span></footer>
      </main>
    </div>
    <nav aria-label="Мобильная навигация" className="fixed inset-x-0 bottom-0 z-30 flex justify-around border-t border-white/10 bg-[#17181bf5] pb-[env(safe-area-inset-bottom)] backdrop-blur-lg lg:hidden">{nav.map(n => <button key={n.name} aria-label={n.name} aria-pressed={page === n.name} onClick={() => { setPage(n.name); setTab('Все подарки'); }} className={`${button} flex flex-1 flex-col items-center gap-1 py-3 text-xs ${page === n.name ? 'text-[#b4f78c]' : 'text-zinc-300'}`}><Icon name={n.icon} />{n.name}</button>)}</nav>
    {notice && <div role="status" className="fixed bottom-24 left-1/2 z-50 w-max max-w-[90%] -translate-x-1/2 rounded-xl border border-[#b4f78c]/30 bg-[#293725] px-5 py-4 text-sm text-[#d9ffbf] shadow-xl lg:bottom-8">{notice}</div>}
    {modalOpen && <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/75 p-5 backdrop-blur-sm" onClick={() => { setSelected(null); setWallet(false); }}><div ref={dialog} role="dialog" aria-modal="true" aria-labelledby="dialog-title" tabIndex={-1} onClick={e => e.stopPropagation()} className="relative max-h-[90dvh] w-full max-w-sm overflow-y-auto rounded-3xl border border-white/10 bg-[#1b1d20] p-6 outline-none"><button aria-label="Закрыть" onClick={() => { setSelected(null); setWallet(false); }} className={`${button} absolute right-3 top-3 z-10 flex w-11 items-center justify-center rounded-full bg-black/20 text-white`}><Icon name="close" /></button>
      {selected ? <><div className="mb-5 h-48 rounded-2xl" style={{ background: selected.color }}><GiftArt kind={selected.kind} id="detail" /></div><h2 id="dialog-title" className="text-2xl font-semibold">{selected.name}</h2><p className="mt-1 text-sm text-zinc-300">Коллекционный подарок #{selected.number}</p><div className="my-5 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white/5 p-4"><span className="text-sm text-zinc-300">Стоимость</span><span className="flex items-center gap-1.5 text-xl font-semibold"><Ton />{selected.price.toLocaleString('ru-RU')} TON</span></div><p className="mb-5 text-sm leading-relaxed text-zinc-300">Демонстрационный подарок. Покупка не списывает настоящие TON, не передаёт NFT и сохраняется только в этом браузере.</p>
      {owned.includes(selected.id) ? <div className="space-y-3">
        <form onSubmit={e => { e.preventDefault(); saveListing(); }} className="space-y-3">
          <label htmlFor="sale-price" className="block text-sm font-medium">Твоя цена продажи, TON</label>
          <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-[#101113] px-3"><Ton /><input id="sale-price" inputMode="decimal" required maxLength={12} value={salePrice} onChange={e => { setSalePrice(e.target.value); setPriceError(''); }} aria-invalid={!!priceError} aria-describedby="price-error" className={`${button} w-full min-w-0 bg-transparent text-sm outline-none`} /></div>
          <p id="price-error" role="status" className="text-sm text-red-300">{priceError}</p>
          <button type="submit" className={`${button} w-full rounded-xl bg-[#b4f78c] px-3 text-sm font-semibold text-[#182416]`}>{listed.includes(selected.id) ? 'Сохранить новую цену · демо' : 'Выставить на маркет · демо'}</button>
        </form>
        {listed.includes(selected.id) && <button onClick={() => { setListed(v => v.filter(id => id !== selected.id)); setSelected(null); setNotice('Демообъявление снято с продажи'); }} className={`${button} w-full rounded-xl border border-white/15 px-3 text-sm`}>Снять с продажи</button>}
        <button aria-expanded={withdraw} onClick={() => { setWithdraw(!withdraw); setWithdrawError(''); }} className={`${button} flex w-full items-center justify-center gap-2 rounded-xl border border-[#b4f78c]/30 px-3 text-sm text-[#c6f8a9]`}><Icon name="arrow" />Вывести в Telegram</button>
        {withdraw && <form onSubmit={e => { e.preventDefault(); setWithdrawError('Вывод недоступен: подарок демонстрационный, Telegram-интеграция и проверка владения не настроены. Подарок остаётся в коллекции, средства не списаны.'); }} className="space-y-3 rounded-xl border border-amber-200/20 bg-amber-200/5 p-4">
          <h3 className="text-sm font-semibold">Вывод в Telegram</h3>
          <p className="text-sm leading-relaxed text-zinc-300">{listed.includes(selected.id) ? 'Сначала сними подарок с продажи. ' : ''}Настоящий вывод пока не подключён. Демоподарки нельзя отправить в Telegram.</p>
          <label className="block text-sm text-zinc-300">Получатель<input aria-label="Telegram-юзернейм получателя" value={recipient} onChange={e => setRecipient(e.target.value.replace(/^@/, ''))} required pattern="[A-Za-z0-9_]{5,32}" maxLength={32} placeholder="username" className={`${button} mt-2 w-full rounded-lg border border-white/15 bg-[#101113] px-3 text-white`} /></label>
          <button disabled={listed.includes(selected.id)} className={`${button} w-full rounded-lg border border-white/20 px-3 text-sm disabled:cursor-not-allowed disabled:text-zinc-300`}>Проверить возможность вывода</button>
          <p role="status" className="text-sm leading-relaxed text-amber-100">{withdrawError}</p>
        </form>}
        <p className="text-sm text-zinc-300">Объявление видно только в этом браузере.</p>
      </div> : <button onClick={() => {
        if (owned.includes(selected.id)) return;
        else { if (balance < selected.price) { setNotice('Недостаточно тестовых TON. Пополни демобаланс в профиле.'); return; } setOwned(v => [...v, selected.id]); setNotice('Подарок куплен за тестовые TON и добавлен в демоколлекцию'); }
        setSelected(null);
      }} className={`${button} w-full rounded-xl bg-[#b4f78c] px-4 font-semibold text-[#182416]`}>Купить · демо</button>}</> : <><span className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#b4f78c]/10 text-[#b4f78c]"><Icon name="wallet" className="h-7 w-7" /></span><h2 id="dialog-title" className="text-2xl font-semibold">Твоя коллекция начинается здесь</h2><p className="mt-4 text-sm leading-relaxed text-zinc-300">Сейчас giftly работает в деморежиме. Ты можешь покупать подарки, собирать коллекцию и выставлять их на продажу без настоящего кошелька.</p><p className="mt-3 text-sm leading-relaxed text-zinc-300">Данные хранятся только на этом устройстве. Telegram, TON Connect и реальные NFT-сделки пока не подключены.</p><button onClick={() => { setWallet(false); setPage('Маркет'); }} className={`${button} mt-6 w-full rounded-xl bg-[#b4f78c] px-4 font-semibold text-[#182416]`}>Попробовать демоверсию</button></>}
    </div></div>}
  </div>;
}
