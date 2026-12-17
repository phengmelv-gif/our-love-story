'use client';
import { useEffect, useState } from 'react';
import { Check, ChevronDown, Eye, Heart, Music2, Plus, RotateCcw, Trash2, Upload } from 'lucide-react';
import Site from '../../components/Site';
import PasswordGate from '../../components/PasswordGate';
import { db, sample, type Data, type Item } from '../../lib/data';
import { withBasePath } from '../../lib/paths';

const read = (f: File) => new Promise<string>((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result as string); r.onerror = no; r.readAsDataURL(f); });
async function shrink(f: File) { const img = await createImageBitmap(f), k = Math.min(1, 1200 / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = img.width * k; c.height = img.height * k; c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', .75); }

const previousAnniversaryDates: Record<string, string> = {
  '2025-02-15': '2025-02-17',
  '2025-08-15': '2025-08-17',
  '2026-02-15': '2026-02-17',
  '2026-08-15': '2026-08-17',
  '2026-12-15': '2026-12-17',
};
function migrateDraftDates(draft: Data): Data {
  const fixDate = (date: string) => previousAnniversaryDates[date] ?? date;
  const timeline = draft.timeline.map(item => ({ ...item, date: fixDate(item.date) }));
  const firstSampleStory = sample.timeline[0];
  if (timeline[0]?.date === firstSampleStory.date && timeline[0]?.title === firstSampleStory.title && !timeline[0].image) {
    timeline[0] = { ...timeline[0], image: firstSampleStory.image };
  }
  return {
    ...draft,
    start: draft.start === '2025-02-15T18:00' ? sample.start : draft.start,
    anniversary: fixDate(draft.anniversary),
    memories: draft.memories.map(item => ({ ...item, date: fixDate(item.date) })),
    timeline,
  };
}

const groups = [
  { id: 'home', icon: '⌂', title: 'ໜ້າຫຼັກ ແລະ ຂໍ້ມູນເວັບ', subtitle: 'ຕັ້ງຊື່ ແລະ ມື້ສຳຄັນ' },
  { id: 'design', icon: '✿', title: 'ຮູບແບບ ແລະ ສີສັນ', subtitle: 'ເລືອກພາບ ແລະ ສີຂອງເລື່ອງ' },
  { id: 'letter', icon: '✉', title: 'ຈົດໝາຍຮັກ', subtitle: 'ຂຽນຄວາມໃນໃຈສຳລັບຄົນພິເສດ' },
  { id: 'memories', icon: '▧', title: 'ຮູບຄວາມຊົງຈຳ', subtitle: 'ເພີ່ມຮູບ ແລະ ຄຳບັນຍາຍ' },
  { id: 'timeline', icon: '▦', title: 'ໄທມ໌ລາຍຄວາມຊົງຈຳ', subtitle: 'ເລົ່າເຫດການສຳຄັນຂອງພວກເຮົາ' },
  { id: 'music', icon: '♫', title: 'ເພງປະກອບ', subtitle: 'ເພີ່ມເພງທີ່ມີຄວາມໝາຍ' },
];

export default function Builder() {
  const [d, setD] = useState<Data>(sample), [ready, setReady] = useState(false), [preview, setPreview] = useState(false), [msg, setMsg] = useState(''), [link, setLink] = useState('');
  const [active, setActive] = useState('home'), [open, setOpen] = useState('home');
  useEffect(() => { try { const s = localStorage.getItem('draft'); if (s) setD(migrateDraftDates(JSON.parse(s))); } catch {} setReady(true); }, []);
  useEffect(() => { if (ready) try { localStorage.setItem('draft', JSON.stringify(d)); } catch { setMsg('ບໍ່ສາມາດບັນທຶກຮ່າງໄດ້ ກະລຸນາເຜີຍແຜ່ກ່ອນອອກຈາກໜ້ານີ້'); } }, [d, ready]);
  const set = <K extends keyof Data>(k: K, v: Data[K]) => setD(p => ({ ...p, [k]: v }));
  const image = async (f: File | undefined, done: (s: string) => void) => { if (!f) return; try { done(await shrink(f)); setMsg(''); } catch { setMsg('ອ່ານຮູບບໍ່ໄດ້ ກະລຸນາເລືອກ JPG ຫຼື PNG'); } };
  const music = async (f?: File) => { if (!f) return; if (f.size > 3e6) return setMsg('ໄຟລ໌ເພງຕ້ອງມີຂະໜາດບໍ່ເກີນ 3 MB'); try { set('music', await read(f)); setMsg(''); } catch { setMsg('ອ່ານໄຟລ໌ເພງບໍ່ໄດ້'); } };
<<<<<<< HEAD
  const publish = async () => { if (!db) return setMsg('ກະລຸນາຕັ້ງຄ່າ Supabase ກ່ອນເຜີຍແຜ່ (ເບິ່ງ README)'); setMsg('ກຳລັງເຜີຍແຜ່…'); try { const { data, error } = await db.rpc('publish_site', { p: d }); if (error) return setMsg('ເຜີຍແຜ່ບໍ່ສຳເລັດ ກະລຸນາລອງໃໝ່'); setLink(`${location.origin}/?id=${data}`); setMsg('ເຜີຍແຜ່ສຳເລັດແລ້ວ'); } catch { setMsg('ເຊື່ອມຕໍ່ບໍ່ສຳເລັດ ກະລຸນາກວດອິນເຕີເນັດ'); } };
  if (preview) return <PasswordGate><Site data={d} /><button className="builder-preview-back" onClick={() => setPreview(false)}>ກັບໄປແກ້ໄຂ</button></PasswordGate>;

  const field = (k: 'partner' | 'owner' | 'start' | 'anniversary', label: string, type = 'text') => <label className="block text-sm font-semibold text-ink">{label}<input type={type} className="field mt-1.5 h-11" value={d[k]} onChange={e => set(k, e.target.value)} /></label>;
  const list = (key: 'memories' | 'timeline') => { const edit = (i: number, patch: Partial<Item>) => setD(p => ({ ...p, [key]: p[key].map((x, j) => j === i ? { ...x, ...patch } : x) })); return <div className="space-y-3">{d[key].map((m, i) => <div key={i} className="space-y-3 rounded-2xl border border-stone-200 bg-white p-4"><label className="block text-sm font-semibold">ວັນທີ<input type="date" className="field mt-1.5" value={m.date} onChange={e => edit(i, { date: e.target.value })} /></label><label className="block text-sm font-semibold">{key === 'timeline' ? 'ເຫດການ' : 'ຄຳບັນຍາຍ'}<input className="field mt-1.5" value={m.title} onChange={e => edit(i, { title: e.target.value })} /></label><label className="block text-sm font-semibold">ຄຳອະທິບາຍ<input className="field mt-1.5" value={m.description || ''} placeholder="ຂຽນຄວາມຊົງຈຳສັ້ນໆ" onChange={e => edit(i, { description: e.target.value })} /></label><label className="block text-sm font-semibold">{key === 'timeline' ? 'ຮູບປະກອບເລື່ອງນີ້ (ເພີ່ມໄດ້ 1 ຮູບ)' : 'ຮູບຄວາມຊົງຈຳ (ເພີ່ມໄດ້ 1 ຮູບ)'}<input type="file" accept="image/*" className="mt-2 block w-full text-sm" onChange={e => image(e.target.files?.[0], s => edit(i, { image: s }))} /></label>{m.image && <div className="flex items-center gap-3"><img src={m.image} alt={m.title || 'ຮູບຄວາມຊົງຈຳ'} className="h-28 rounded-xl object-cover"/><button className="text-sm text-rose-700" onClick={() => edit(i,{image:''})}>ລຶບຮູບ</button></div>}<button className="flex items-center gap-1 text-sm text-rose-700" onClick={() => set(key, d[key].filter((_, j) => j !== i))}><Trash2 size={16} />ລຶບລາຍການ</button></div>)}<button className="btn flex items-center gap-2" onClick={() => set(key, [...d[key], { date: '', title: key === 'timeline' ? 'ເຫດການສຳຄັນ' : 'ຄວາມຊົງຈຳໃໝ່' }])}><Plus size={18} />ເພີ່ມລາຍການ</button></div>; };

  const content = (id: string) => {
    if (id === 'home') return <div className="space-y-3"><p className="rounded-xl bg-rose-50 p-3 text-sm text-rose-900">ວັນເລີ່ມຄົບໃນຕົວຢ່າງແມ່ນ 17 ກຸມພາ 2025. ຕົວນັບຈະອັບເດດຕາມມື້ນີ້; ແກ້ວັນໄດ້ທີ່ນີ້.</p><div className="grid gap-4 sm:grid-cols-2">{field('partner', 'ຊື່ຄົນພິເສດ')}{field('owner', 'ຊື່ຂອງທ່ານ')}{field('start', 'ວັນ ແລະ ເວລາທີ່ເລີ່ມຄົບກັນ', 'datetime-local')}{field('anniversary', 'ມື້ຄົບຮອບ', 'date')}</div></div>;
    if (id === 'design') return <div className="space-y-4"><label className="block text-sm font-semibold">ຮູບພື້ນຫຼັງໜ້າຫຼັກ<input type="file" accept="image/*" className="mt-2 block w-full text-sm" onChange={e => image(e.target.files?.[0], s => set('hero', s))} /></label>{d.hero && <div className="flex items-center gap-3"><img src={d.hero} alt="ຮູບພື້ນຫຼັງ" className="h-20 w-28 rounded-xl object-cover" /><button className="text-sm text-rose-700" onClick={() => set('hero', '')}>ລຶບຮູບ</button></div>}<div className="grid gap-4 sm:grid-cols-2"><label className="text-sm font-semibold">ສີຫຼັກ<input type="color" className="field mt-1.5 h-12 p-1" value={d.main} onChange={e => set('main', e.target.value)} /></label><label className="text-sm font-semibold">ສີພື້ນຫຼັງ<input type="color" className="field mt-1.5 h-12 p-1" value={d.soft} onChange={e => set('soft', e.target.value)} /></label></div></div>;
    if (id === 'letter') return <div className="space-y-4"><label className="block text-sm font-semibold">ຈົດໝາຍຮັກ<textarea rows={8} className="field mt-1.5" value={d.letter} onChange={e => set('letter', e.target.value)} /></label><label className="block text-sm font-semibold">ເຫດຜົນທີ່ຮັກ (ໜຶ່ງຂໍ້ຕໍ່ໜຶ່ງແຖວ)<textarea rows={5} className="field mt-1.5" value={d.reasons.join('\n')} onChange={e => set('reasons', e.target.value.split('\n'))} /></label></div>;
=======
  const publish = async () => { if (!db) return setMsg('ກະລຸນາຕັ້ງຄ່າ Supabase ກ່ອນເຜີຍແຜ່ (ເບິ່ງ README)'); setMsg('ກຳລັງເຜີຍແຜ່…'); try { const { data, error } = await db.rpc('publish_site', { p: d }); if (error) return setMsg('ເຜີຍແຜ່ບໍ່ສຳເລັດ ກະລຸນາລອງໃໝ່'); setLink(`${location.origin}${withBasePath('/')}?id=${data}`); setMsg('ເຜີຍແຜ່ສຳເລັດແລ້ວ'); } catch { setMsg('ເຊື່ອມຕໍ່ບໍ່ສຳເລັດ ກະລຸນາກວດອິນເຕີເນັດ'); } };
  if (preview) return <><Site data={d} /><button className="btn fixed bottom-4 left-4 z-40" onClick={() => setPreview(false)}>ກັບໄປແກ້ໄຂ</button></>;

  const field = (k: 'partner' | 'owner' | 'start' | 'anniversary', label: string, type = 'text') => <label className="block text-sm font-semibold text-ink">{label}<input type={type} className="field mt-1.5 h-11" value={d[k]} onChange={e => set(k, e.target.value)} /></label>;
  const list = (key: 'memories' | 'timeline') => { const edit = (i: number, patch: Partial<Item>) => setD(p => ({ ...p, [key]: p[key].map((x, j) => j === i ? { ...x, ...patch } : x) })); return <div className="space-y-3">{d[key].map((m, i) => <div key={i} className="space-y-3 rounded-2xl border border-stone-200 bg-white p-4"><label className="block text-sm font-semibold">ວັນທີ<input type="date" className="field mt-1.5" value={m.date} onChange={e => edit(i, { date: e.target.value })} /></label><label className="block text-sm font-semibold">{key === 'timeline' ? 'ເຫດການ' : 'ຄຳບັນຍາຍ'}<input className="field mt-1.5" value={m.title} onChange={e => edit(i, { title: e.target.value })} /></label><label className="block text-sm font-semibold">ຄຳອະທິບາຍ<input className="field mt-1.5" value={m.description || ''} placeholder="ຂຽນຄວາມຊົງຈຳສັ້ນໆ" onChange={e => edit(i, { description: e.target.value })} /></label><label className="block text-sm font-semibold">ຮູບພາບ (ຖ້າມີ)<input type="file" accept="image/*" className="mt-2 block w-full text-sm" onChange={e => image(e.target.files?.[0], s => edit(i, { image: s }))} /></label>{m.image && <div className="flex items-center gap-3"><img src={withBasePath(m.image)} alt={m.title || 'ຮູບຄວາມຊົງຈຳ'} className="h-28 rounded-xl object-cover"/><button className="text-sm text-rose-700" onClick={() => edit(i,{image:''})}>ລຶບຮູບ</button></div>}<button className="flex items-center gap-1 text-sm text-rose-700" onClick={() => set(key, d[key].filter((_, j) => j !== i))}><Trash2 size={16} />ລຶບລາຍການ</button></div>)}<button className="btn flex items-center gap-2" onClick={() => set(key, [...d[key], { date: '', title: key === 'timeline' ? 'ເຫດການສຳຄັນ' : 'ຄວາມຊົງຈຳໃໝ່' }])}><Plus size={18} />ເພີ່ມລາຍການ</button></div>; };

  const content = (id: string) => {
    if (id === 'home') return <div className="space-y-3"><p className="rounded-xl bg-rose-50 p-3 text-sm text-rose-900">ຕົວນັບເວລາຈະຄຳນວນຈາກວັນເລີ່ມຄົບເຖິງມື້ນີ້; ປ່ຽນວັນເລີ່ມຄົບໄດ້ທີ່ນີ້.</p><div className="grid gap-4 sm:grid-cols-2">{field('partner', 'ຊື່ຄົນພິເສດ')}{field('owner', 'ຊື່ຂອງທ່ານ')}{field('start', 'ວັນ ແລະ ເວລາທີ່ເລີ່ມຄົບກັນ', 'datetime-local')}{field('anniversary', 'ວັນຄົບຮອບ', 'date')}</div></div>;
    if (id === 'design') return <div className="space-y-4"><label className="block text-sm font-semibold">ຮູບພື້ນຫຼັງໜ້າຫຼັກ<input type="file" accept="image/*" className="mt-2 block w-full text-sm" onChange={e => image(e.target.files?.[0], s => set('hero', s))} /></label>{d.hero && <div className="flex items-center gap-3"><img src={withBasePath(d.hero)} alt="ຮູບພື້ນຫຼັງ" className="h-20 w-28 rounded-xl object-cover" /><button className="text-sm text-rose-700" onClick={() => set('hero', '')}>ລຶບຮູບ</button></div>}<div className="grid gap-4 sm:grid-cols-2"><label className="text-sm font-semibold">ສີຫຼັກ<input type="color" className="field mt-1.5 h-12 p-1" value={d.main} onChange={e => set('main', e.target.value)} /></label><label className="text-sm font-semibold">ສີພື້ນຫຼັງ<input type="color" className="field mt-1.5 h-12 p-1" value={d.soft} onChange={e => set('soft', e.target.value)} /></label></div></div>;
    if (id === 'letter') return <div className="space-y-4"><label className="block text-sm font-semibold">ໝາຍຮັກ<textarea rows={8} className="field mt-1.5" value={d.letter} onChange={e => set('letter', e.target.value)} /></label><label className="block text-sm font-semibold">ເຫດຜົນທີ່ຮັກ (ໜຶ່ງຂໍ້ຕໍ່ໜຶ່ງແຖວ)<textarea rows={5} className="field mt-1.5" value={d.reasons.join('\n')} onChange={e => set('reasons', e.target.value.split('\n'))} /></label></div>;
>>>>>>> 8409b34886a1c0e970c04054bddc0e2b276ae5ad
    if (id === 'memories') return list('memories'); if (id === 'timeline') return list('timeline');
    return <div className="space-y-3"><p className="text-sm text-stone-600">ເພງຈະດັງເມື່ອຄົນຮັກເປີດກ່ອງຂອງຂວັນ</p><label className="block text-sm font-semibold">ເລືອກໄຟລ໌ເພງ (ບໍ່ເກີນ 3 MB)<input type="file" accept="audio/*" className="mt-2 block w-full text-sm" onChange={e => music(e.target.files?.[0])} /></label>{d.music && <div className="flex items-center gap-2 text-sm text-emerald-800"><Music2 size={18} />ເພີ່ມເພງແລ້ວ<button className="ml-2 text-rose-700" onClick={() => set('music', '')}>ລຶບ</button></div>}</div>;
  };

<<<<<<< HEAD
  return <main className="builder-shell">
    <header className="sticky top-0 z-20 flex min-h-16 items-center justify-between border-b border-stone-200 bg-white/95 px-4 py-2 backdrop-blur md:px-7"><a href="/" className="flex items-center gap-2 font-bold text-rose-800"><Heart size={22} fill="currentColor" /><span>Our Love Story</span></a><span className="hidden text-sm text-stone-500 sm:block">ບັນທຶກຮ່າງອັດຕະໂນມັດ <Check size={15} className="inline text-emerald-700" /></span><button className="btn !px-4 !py-2" onClick={() => setPreview(true)}><Eye className="mr-1 inline" size={17} />ເບິ່ງຕົວຢ່າງ</button></header>
    <div className="builder-layout">
      <aside className="builder-sidebar"><div className="mb-5"><div className="flex items-center gap-3"><h1 className="text-2xl font-bold md:text-3xl">ສ້າງເລື່ອງລາວຂອງທ່ານ</h1><span className="builder-status">● ພ້ອມແກ້ໄຂ</span></div><p className="mt-2 text-sm text-stone-500">ຂໍ້ມູນຈະຖືກບັນທຶກໄວ້ໃນບຣາວເຊີນີ້</p></div>
=======
  return <main className="min-h-screen bg-[#f8f6f2] text-stone-800">
    <header className="sticky top-0 z-20 flex min-h-16 items-center justify-between border-b border-stone-200 bg-white/95 px-4 py-2 backdrop-blur md:px-7"><a href={withBasePath('/')} className="flex items-center gap-2 font-bold text-rose-800"><Heart size={22} fill="currentColor" /><span>Our Love Story</span></a><span className="hidden text-sm text-stone-500 sm:block">ບັນທຶກຮ່າງອັດຕະໂນມັດ <Check size={15} className="inline text-emerald-700" /></span><button className="btn !px-4 !py-2" onClick={() => setPreview(true)}><Eye className="mr-1 inline" size={17} />ເບິ່ງຕົວຢ່າງ</button></header>
    <div className="mx-auto grid max-w-[1500px] lg:grid-cols-[390px_minmax(0,1fr)]">
      <aside className="border-b border-stone-200 bg-white p-4 md:p-6 lg:min-h-[calc(100vh-64px)] lg:border-b-0 lg:border-r"><div className="mb-5"><div className="flex items-center gap-3"><h1 className="text-2xl font-bold md:text-3xl">ສ້າງເລື່ອງລາວຂອງທ່ານ</h1><span className="whitespace-nowrap rounded-full bg-emerald-50 px-2.5 py-1 text-xs text-emerald-800">● ພ້ອມແກ້ໄຂ</span></div><p className="mt-2 text-sm text-stone-500">ຂໍ້ມູນຈະຖືກບັນທຶກໄວ້ໃນບຣາວເຊີນີ້</p></div>
>>>>>>> 8409b34886a1c0e970c04054bddc0e2b276ae5ad
        <div className="space-y-2">{groups.map(g => <section key={g.id} className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm"><button className="flex w-full items-center gap-3 p-4 text-left" onClick={() => { setOpen(open === g.id ? '' : g.id); setActive(g.id); }}><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-rose-50 text-xl text-rose-800">{g.icon}</span><span className="min-w-0 flex-1"><b className="block">{g.title}</b><small className="text-stone-500">{g.subtitle}</small></span><ChevronDown className={`transition ${open === g.id ? 'rotate-180' : ''}`} size={18} /></button>{open === g.id && <div className="border-t border-stone-100 p-4">{content(g.id)}</div>}</section>)}</div>
        <button className="mt-5 flex items-center gap-2 text-sm text-rose-800 underline" onClick={() => { setD(sample); setMsg('ຄືນຄ່າຕົວຢ່າງແລ້ວ'); }}><RotateCcw size={15} />ຄືນຄ່າເລີ່ມຕົ້ນ</button>
      </aside>
      <section className="builder-preview-area"><div className="mx-auto max-w-4xl"><div className="mb-4 flex items-center gap-2 overflow-x-auto pb-2">{groups.map((g, i) => <button key={g.id} onClick={() => { setActive(g.id); setOpen(g.id); }} className={`builder-chip ${active === g.id ? 'active' : ''}`}>{g.icon} {g.title.split(' ')[0]}{i === 0 ? '' : ''}</button>)}</div><div className="builder-preview-card"><div className="builder-preview-inner"><div className="builder-preview-heart"><Heart fill="currentColor" /></div><p className="hand mb-3 text-lg text-rose-700">ເລື່ອງພິເສດສຳລັບສອງເຮົາ</p><h2 className="text-3xl font-bold leading-relaxed text-stone-800 md:text-4xl">ເລື່ອງລາວຄວາມຮັກ<br />ຂອງ {d.partner || 'ພວກເຮົາ'}</h2><p className="my-5 text-stone-600">ຈາກ {d.owner || 'ຂ້ອຍ'} ດ້ວຍຄວາມຮັກ</p><div className="mx-auto mb-6 grid max-w-md grid-cols-2 gap-3 text-left text-sm"><span className="rounded-xl bg-rose-50 p-3">♡ ຮູບຄວາມຊົງຈຳ<br /><b>{d.memories.length} ຮູບ</b></span><span className="rounded-xl bg-rose-50 p-3">♡ ເຫດການສຳຄັນ<br /><b>{d.timeline.length} ເຫດການ</b></span></div><button onClick={() => setPreview(true)} className="btn w-full">ເປີດເບິ່ງເລື່ອງລາວ <span className="ml-2">→</span></button><p className="mt-4 text-sm text-stone-500">ຕົວຢ່າງຈະອັບເດດຕາມຂໍ້ມູນຂອງທ່ານ</p></div></div></div></section>
    </div>
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-stone-200 bg-white/95 p-3 shadow-lg backdrop-blur"><div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 sm:flex-row"><p role="status" className="max-w-full truncate text-sm text-stone-600">{msg}{link && <> · <a className="underline" href={link}>{link}</a></>}</p><div className="flex shrink-0 gap-2"><button className="btn !border !border-stone-300 !bg-white !py-2.5 !text-stone-700 !shadow-none" onClick={() => setPreview(true)}><Eye className="mr-1 inline" size={17} />ຕົວຢ່າງ</button><button className="btn !bg-amber-400 !py-2.5 !text-amber-950" onClick={publish}><Upload className="mr-1 inline" size={17} />ເຜີຍແຜ່</button></div></div></div>
  </main>;
}
