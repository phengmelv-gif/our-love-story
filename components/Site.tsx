'use client';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
<<<<<<< HEAD
import { ArrowDown, ArrowUpRight, CalendarDays, ChevronLeft, ChevronRight, Clock3, Gift, Heart, Images, Mail, Music2, Pause, Play, Share2, Volume2, VolumeX, X } from 'lucide-react';
import type { Data, Item } from '../lib/data';
=======
import { ArrowDown, ArrowUpRight, CalendarDays, ChevronLeft, ChevronRight, Gift, Share2, Heart, Music2, Pause, Play, Volume2, VolumeX, X } from 'lucide-react';
import type { Data, Item } from '../lib/data';
import { withBasePath } from '../lib/paths';
>>>>>>> 8409b34886a1c0e970c04054bddc0e2b276ae5ad

const fmt = (d: string) => (d ? new Intl.DateTimeFormat('lo-LA', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(`${d.slice(0,10)}T12:00:00`)) : '');
function since(start: string, now: Date) {
  const s = new Date(start); if (isNaN(+s) || s > now) return [0, 0, 0, 0, 0];
  const add = (n: number) => { const d = new Date(s); d.setDate(1); d.setMonth(d.getMonth() + n); d.setDate(Math.min(s.getDate(), new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate())); return d; };
  let m = (now.getFullYear() - s.getFullYear()) * 12 + now.getMonth() - s.getMonth(); if (add(m) > now) m--;
  const r = +now - +add(m); return [Math.floor(m / 12), m % 12, Math.floor(r / 864e5), Math.floor(r / 36e5) % 24, Math.floor(r / 6e4) % 60];
}
const reveal = { initial: { opacity: 0, y: 12 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: .15 }, transition: { duration: .38 } };

export default function Site({ data }: { data: Data }) {
<<<<<<< HEAD
  const [now, setNow] = useState<Date | null>(null), [playing, setPlaying] = useState(false), [autoPlayBlocked, setAutoPlayBlocked] = useState(false), [lightbox, setLightbox] = useState<{ items: Item[]; index: number } | null>(null), [shareNotice, setShareNotice] = useState('');
=======
  const [now, setNow] = useState<Date | null>(null), [playing, setPlaying] = useState(false), [lightbox, setLightbox] = useState<{items: Item[]; index: number} | null>(null), [shareNotice, setShareNotice] = useState('');
>>>>>>> 8409b34886a1c0e970c04054bddc0e2b276ae5ad
  const [letter, setLetter] = useState(false), [picked, setPicked] = useState<number | null>(null), [yes, setYes] = useState(false);
  const audio = useRef<HTMLAudioElement | null>(null), box = useRef<{ ctx: AudioContext; timer: number } | null>(null), shareTimer = useRef<number | null>(null);
  const stop = () => { audio.current?.pause(); if (box.current) { clearInterval(box.current.timer); box.current.ctx.close(); box.current = null; } setPlaying(false); setAutoPlayBlocked(false); };
  const play = async () => {
<<<<<<< HEAD
    setAutoPlayBlocked(false);
    if (data.music) { audio.current ??= new Audio(data.music); audio.current.loop = true; try { await audio.current.play(); setPlaying(true); } catch { setPlaying(false); setAutoPlayBlocked(true); } }
    else if (!box.current) { const ctx = new AudioContext(); let i = 0; const notes = [523,659,784,988,880,784,659,587]; const timer = window.setInterval(() => { const o=ctx.createOscillator(), g=ctx.createGain(); o.frequency.value=notes[i++%8]; g.gain.setValueAtTime(.08,ctx.currentTime); g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+1.2); o.connect(g).connect(ctx.destination); o.start(); o.stop(ctx.currentTime+1.2); },450); box.current={ctx,timer}; setPlaying(true); }
  };
  useEffect(() => {
    try {
      if (sessionStorage.getItem('love-story-autoplay') !== 'yes') return;
      sessionStorage.removeItem('love-story-autoplay');
      void play();
    } catch { /* Let the music button remain available when storage is blocked. */ }
  }, [data.music]);
  useEffect(() => {
    setNow(new Date());
    let minuteTimer: number | undefined;
    const firstTick = window.setTimeout(() => {
      setNow(new Date());
      minuteTimer = window.setInterval(() => setNow(new Date()), 60_000);
    }, 60_000 - (Date.now() % 60_000));
    return () => {
      window.clearTimeout(firstTick);
      if (minuteTimer !== undefined) window.clearInterval(minuteTimer);
      if (shareTimer.current !== null) window.clearTimeout(shareTimer.current);
      audio.current?.pause();
      if (box.current) { clearInterval(box.current.timer); box.current.ctx.close(); }
    };
  }, []);
  const open = () => { document.getElementById('timeline')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
  const notifyShare = (message: string) => {
    setShareNotice(message);
    if (shareTimer.current !== null) window.clearTimeout(shareTimer.current);
    shareTimer.current = window.setTimeout(() => setShareNotice(''), 2600);
  };
  const sharePage = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: 'Our Love Story', text: `${data.owner} ແລະ ${data.partner}`, url });
        notifyShare('ສົ່ງລິ້ງແລ້ວ ♡');
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        notifyShare('ຄັດລອກລິ້ງແລ້ວ ♡');
      } else notifyShare('ບຣາວເຊີນີ້ຍັງແບ່ງປັນລິ້ງບໍ່ໄດ້');
    } catch (error) {
      if (error instanceof Error && error.name !== 'AbortError') notifyShare('ແບ່ງປັນລິ້ງບໍ່ສຳເລັດ');
    }
  };
  const showLightbox = (items: Item[], index: number) => setLightbox({ items, index });
  const moveLightbox = (step: number) => setLightbox(current => current && current.items.length > 1 ? { ...current, index: (current.index + step + current.items.length) % current.items.length } : current);
  const count = now ? since(data.start,now) : [0,0,0,0,0];
  const zoomedItem = lightbox?.items[lightbox.index] ?? null;
=======
    if (data.music) { audio.current ??= new Audio(withBasePath(data.music)); audio.current.loop = true; try { await audio.current.play(); setPlaying(true); } catch { setPlaying(false); } }
    else if (!box.current) { const ctx = new AudioContext(); let i = 0; const notes = [523,659,784,988,880,784,659,587]; const timer = window.setInterval(() => { const o=ctx.createOscillator(), g=ctx.createGain(); o.frequency.value=notes[i++%8]; g.gain.setValueAtTime(.08,ctx.currentTime); g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+1.2); o.connect(g).connect(ctx.destination); o.start(); o.stop(ctx.currentTime+1.2); },450); box.current={ctx,timer}; setPlaying(true); }
  };
  useEffect(() => {
    setNow(new Date());
    let minuteTimer: number | undefined;
    const firstTick = window.setTimeout(() => { setNow(new Date()); minuteTimer = window.setInterval(() => setNow(new Date()), 60_000); }, 60_000 - (Date.now() % 60_000));
    return () => { window.clearTimeout(firstTick); if (minuteTimer !== undefined) window.clearInterval(minuteTimer); audio.current?.pause(); if(box.current){clearInterval(box.current.timer); box.current.ctx.close();} };
  }, []);
  useEffect(() => {
    const playAfterPassword = () => { void play(); };
    window.addEventListener('love-story-password-unlocked', playAfterPassword);
    return () => window.removeEventListener('love-story-password-unlocked', playAfterPassword);
  }, [data.music]);
  const open = () => { document.getElementById('timeline')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
  const sharePage = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) { await navigator.share({ title: 'Our Love Story', text: `${data.owner} ແລະ ${data.partner}`, url }); setShareNotice('ແບ່ງປັນລິ້ງແລ້ວ ♡'); }
      else if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(url); setShareNotice('ຄັດລອກລິ້ງແລ້ວ ♡'); }
      else setShareNotice('ບຣາວເຊີນີ້ຍັງແບ່ງປັນລິ້ງບໍ່ໄດ້');
    } catch (error) { if (error instanceof Error && error.name !== 'AbortError') setShareNotice('ແບ່ງປັນລິ້ງບໍ່ສຳເລັດ'); }
    window.setTimeout(() => setShareNotice(''), 2600);
  };

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightbox(null);
      if (event.key === 'ArrowLeft') setLightbox(current => current ? { ...current, index: (current.index - 1 + current.items.length) % current.items.length } : null);
      if (event.key === 'ArrowRight') setLightbox(current => current ? { ...current, index: (current.index + 1) % current.items.length } : null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);
  const count = now ? since(data.start,now) : [0,0,0,0,0];
  const galleryMemories = data.memories.filter(item => Boolean(item.image));
>>>>>>> 8409b34886a1c0e970c04054bddc0e2b276ae5ad
  const days = now ? Math.max(0, Math.floor((+now - +new Date(data.start)) / 864e5)) : 0;
  const anniversary = data.anniversary ? new Date(`${data.anniversary}T00:00:00`) : null;
  const left = now && anniversary ? Math.ceil((+anniversary - +now)/864e5) : 0;

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightbox(null);
      if (event.key === 'ArrowLeft') moveLightbox(-1);
      if (event.key === 'ArrowRight') moveLightbox(1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  return <MotionConfig reducedMotion="user"><div style={{'--main':data.main || '#bd6474','--soft':data.soft || '#f8dfe0'} as React.CSSProperties} className="journal min-h-screen overflow-x-hidden bg-[#fff8ef] text-[#47352e]">
    <div className="heart-rain" aria-hidden="true">{Array.from({ length: 22 }, (_, i) => <Heart key={i} className="floating-heart" fill="currentColor" style={{ left: `${(i * 43 + 7) % 100}%`, animationDelay: `${-((i * 1.73) % 22)}s`, animationDuration: `${15 + (i % 6) * 2}s`, width: `${12 + (i % 4) * 5}px`, height: `${12 + (i % 4) * 5}px`, opacity: .12 + (i % 4) * .035 }} />)}</div>
<<<<<<< HEAD
    <nav className="journal-nav"><a href="#top" className="brand-mark"><Heart size={15} fill="currentColor" /> ບັນທຶກຄວາມຮັກ</a><div className="nav-links"><a href="#timeline">ເລື່ອງຂອງເຮົາ</a><a href="#gallery">ຮູບພາບ</a><a href="#letter">ຈົດໝາຍ</a><a href="#music">ເພງ</a></div><div className="nav-actions"><button onClick={sharePage} className="share-button" aria-label="ແບ່ງປັນເວັບໄຊ" title="ແບ່ງປັນ"><Share2 size={16}/></button><button onClick={playing?stop:play} className="sound-button" aria-label={playing?'ປິດເພງ':'ເປີດເພງ'}>{playing?<Volume2 size={16}/>:<VolumeX size={16}/>}</button></div></nav>
    {shareNotice&&<div className="share-toast" role="status">♡ {shareNotice}</div>}
    <header id="top" className="journal-hero"><div className="hero-copy"><span className="eyebrow"><Heart size={12} fill="currentColor"/> ບັນທຶກມື້ພິເສດຂອງເຮົາ</span><p className="overline">OUR LITTLE LOVE STORY · SPECIAL EDITION</p><h1>ທຸກວັນທຳມະດາ<br/>ກາຍເປັນວັນພິເສດ<br/>ເພາະມີເຈົ້າ</h1><p className="hero-names">♡ {data.owner} ແລະ {data.partner}</p><p className="hero-intro">ເລື່ອງລາວເລັກໆ ທີ່ມີຄວາມໝາຍກັບພວກເຮົາ</p><div className="hero-actions"><button className="journal-primary" onClick={open}><Gift size={15}/>ເບິ່ງເລື່ອງລາວ <ArrowDown size={14}/></button><a className="journal-secondary" href="#timeline">ເລື່ອງຂອງເຮົາ <ArrowUpRight size={13}/></a></div><div className="counter-card"><div className="counter-label"><Heart size={13} fill="currentColor"/> ຄົບຮອບ 1 ປີ 10 ເດືອນ · ຄົບກັນມາແລ້ວ</div><div className="counter-main">{days.toLocaleString('lo-LA')} <small>ມື້</small></div><div className="counter-parts">{['ປີ','ເດືອນ','ມື້','ຊົ່ວໂມງ','ນາທີ'].map((u,i)=><span key={u}><b>{count[i].toLocaleString('lo-LA')}</b> {u}</span>)}</div><small className="since-label">ເລີ່ມເດີນທາງນຳກັນ {fmt(data.start)}</small></div></div><motion.div className="hero-photo" initial={{opacity:0,rotate:2,y:12}} animate={{opacity:1,rotate:-2,y:0}} transition={{duration:.8}}>{data.hero?<img src={data.hero} alt="ພາບຄວາມຊົງຈຳຂອງເຮົາ"/>:<div className="photo-placeholder"><Heart size={34}/><span>ຮູບພາບຄວາມຊົງຈຳ</span></div>}<div className="photo-caption">little things, big love</div><div className="tape"/><div className="date-stamp"><CalendarDays size={12}/><b>{anniversary?fmt(data.anniversary):'♡'}</b><small>ວັນພິເສດ</small></div></motion.div></header>
    <main className="journal-main">
      <motion.section {...reveal} id="timeline" className="journal-section"><div className="section-heading"><span className="section-kicker">01 · OUR STORY</span><h2>ເລື່ອງຂອງເຮົາ</h2><p>ບາງຄວາມຊົງຈຳນ້ອຍໆ ທີ່ຂຽນເປັນເລື່ອງລາວໃຫຍ່ໃນໃຈ</p></div><div className="timeline-list">{data.timeline.map((t,i)=><motion.article {...reveal} key={`${t.date}-${t.title}-${i}`} className={`timeline-entry ${i%2?'right':'left'}`}><span className="timeline-dot"><Heart size={12} fill="currentColor"/></span><div className="timeline-card"><span className="timeline-date">{fmt(t.date)}</span><h3>{t.title}</h3><p>{t.description || 'ທຸກຊ່ວງເວລາທີ່ມີເຈົ້າ ລ້ວນເປັນຄວາມຊົງຈຳທີ່ດີ'}</p></div>{t.image&&<button className="polaroid timeline-photo" onClick={()=>showLightbox(data.timeline,i)}><img src={t.image} alt={t.title} loading="lazy" decoding="async"/><small>{t.title}</small></button>}</motion.article>)}</div><p className="timeline-end">♡ ຍັງມີເລື່ອງລາວອີກຫຼາຍ ທີ່ພວກເຮົາຈະຂຽນນຳກັນ</p></motion.section>
      <motion.section {...reveal} id="gallery" className="journal-section"><div className="section-heading"><span className="section-kicker">02 · OUR LITTLE GALLERY</span><h2>ພາບຄວາມຊົງຈຳ</h2><p>ແຕ່ລະຮູບ ເກັບຄວາມຮູ້ສຶກດີໆເອົາໄວ້</p></div><div className="gallery-grid">{data.memories.map((m,i)=><motion.button {...reveal} key={`${m.date}-${m.title}-${i}`} onClick={()=>showLightbox(data.memories,i)} className="gallery-card"><div className="polaroid gallery-photo">{m.image?<img src={m.image} alt={m.title} loading="lazy"/>:<div className="photo-placeholder"><Heart size={27}/></div>}</div><span className="gallery-date">{fmt(m.date)}</span><b>{m.title}</b>{m.description&&<small className="gallery-description">{m.description}</small>}<ArrowUpRight className="gallery-arrow" size={14}/></motion.button>)}</div></motion.section>
=======
    <nav className="journal-nav"><a href="#top" className="brand-mark"><Heart size={15} fill="currentColor" /> ບັນທຶກຄວາມຮັກ</a><div className="nav-links"><a href="#timeline">ເລື່ອງຂອງເຮົາ</a><a href="#gallery">ຮູບພາບ</a><a href="#letter">ຈົດໝາຍ</a><a href="#music">ເພງ</a></div><button onClick={sharePage} className="share-button" aria-label="ແບ່ງປັນເວັບໄຊ"><Share2 size={16}/></button><button onClick={playing?stop:play} className="sound-button" aria-label={playing?'ປິດເພງ':'ເປີດເພງ'}>{playing?<Volume2 size={16}/>:<VolumeX size={16}/>}</button></nav>
    {shareNotice&&<div className="share-toast" role="status">♡ {shareNotice}</div>}
    <header id="top" className="journal-hero"><div className="hero-copy"><span className="eyebrow"><Heart size={12} fill="currentColor"/> ບັນທຶກວັນພິເສດຂອງເຮົາ</span><p className="overline">OUR LITTLE LOVE STORY · SPECIAL EDITION</p><h1>ທຸກມື້ທຳມະດາ<br/>ກາຍເປັນມື້ພິເສດ<br/>ເພາະມີເຈົ້າ</h1><p className="hero-names">♡ {data.owner} ແລະ {data.partner}</p><p className="hero-intro">ເລື່ອງລາວເລັກໆ ທີ່ມີຄວາມໝາຍກັບພວກເຮົາ</p><div className="hero-actions"><button className="journal-primary" onClick={open}><Gift size={15}/>ເບິ່ງເລື່ອງລາວ <ArrowDown size={14}/></button><a className="journal-secondary" href="#timeline">ເລື່ອງຂອງເຮົາ <ArrowUpRight size={13}/></a></div><div className="counter-card"><div className="counter-label"><Heart size={13} fill="currentColor"/> ຄົບຮອບ 1 ປີ 10 ເດືອນ · ຄົບກັນມາແລ້ວ</div><div className="counter-main">{days.toLocaleString('lo-LA')} <small>ມື້</small></div><div className="counter-parts">{['ປີ','ເດືອນ','ມື້','ຊົ່ວໂມງ','ນາທີ'].map((u,i)=><span key={u}><b>{count[i].toLocaleString('lo-LA')}</b> {u}</span>)}</div><small className="since-label">ເລີ່ມເດີນທາງນຳກັນ {fmt(data.start)}</small></div></div><motion.div className="hero-photo" initial={{opacity:0,rotate:2,y:12}} animate={{opacity:1,rotate:-2,y:0}} transition={{duration:.8}}>{data.hero?<img src={withBasePath(data.hero)} alt="ພາບຄວາມຊົງຈຳຂອງເຮົາ"/>:<div className="photo-placeholder"><Heart size={34}/><span>ຮູບພາບຄວາມຊົງຈຳ</span></div>}<div className="photo-caption">little things, big love</div><div className="tape"/><div className="date-stamp"><CalendarDays size={12}/><b>{anniversary?fmt(data.anniversary):'♡'}</b><small>ວັນພິເສດ</small></div></motion.div></header>
    <main className="journal-main">
      <motion.section {...reveal} id="timeline" className="journal-section"><div className="section-heading"><span className="section-kicker">01 · OUR STORY</span><h2>ເລື່ອງຂອງເຮົາ</h2><p>ບາງຄວາມຊົງຈຳນ້ອຍໆ ທີ່ຂຽນເປັນເລື່ອງລາວໃຫຍ່ໃນໃຈ</p></div><div className="timeline-list">{data.timeline.map((t,i)=><motion.article {...reveal} key={`${t.date}-${t.title}-${i}`} className={`timeline-entry ${i%2?'right':'left'}`}><span className="timeline-dot"><Heart size={12} fill="currentColor"/></span><div className="timeline-card"><span className="timeline-date">{fmt(t.date)}</span><h3>{t.title}</h3><p>{t.description || 'ທຸກຊ່ວງເວລາທີ່ມີເຈົ້າ ລ້ວນເປັນຄວາມຊົງຈຳທີ່ດີ'}</p></div>{t.image&&<button className="polaroid timeline-photo" onClick={()=>setLightbox({items:data.timeline,index:i})}><img src={withBasePath(t.image)} alt={t.title}/><small>{t.title}</small></button>}</motion.article>)}</div><p className="timeline-end">♡ ຍັງມີເລື່ອງລາວອີກຫຼາຍ ທີ່ພວກເຮົາຈະຂຽນນຳກັນ</p></motion.section>
      <motion.section {...reveal} id="gallery" className="journal-section"><div className="section-heading"><span className="section-kicker">02 · OUR LITTLE GALLERY</span><h2>ພາບຄວາມຊົງຈຳ</h2><p>ແຕ່ລະຮູບ ເກັບຄວາມຮູ້ສຶກດີໆເອົາໄວ້</p></div><div className="gallery-grid">{galleryMemories.map((m,i)=><motion.button {...reveal} key={`${m.date}-${m.title}-${i}`} onClick={()=>setLightbox({items:galleryMemories,index:i})} className="gallery-card"><div className="polaroid gallery-photo"><img src={withBasePath(m.image)} alt={m.title} loading="lazy"/></div><span className="gallery-date">{fmt(m.date)}</span><b>{m.title}</b>{m.description&&<small className="gallery-description">{m.description}</small>}<ArrowUpRight className="gallery-arrow" size={14}/></motion.button>)}</div></motion.section>
>>>>>>> 8409b34886a1c0e970c04054bddc0e2b276ae5ad
      <motion.section {...reveal} id="letter" className="journal-section letter-section"><div className="section-heading"><span className="section-kicker">03 · A LITTLE NOTE</span><h2>ຈົດໝາຍຖຶງເຈົ້າ</h2><p>ຂໍ້ຄວາມຈາກໃຈ ສຳລັບຄົນພິເສດຂອງຂ້ອຍ</p></div><button className={`letter-card ${letter?'opened':''}`} onClick={()=>setLetter(!letter)}><span className="letter-seal"><Heart size={18} fill="currentColor"/></span>{letter?<div className="letter-copy">{data.letter.split('\n').map((l,i)=><p key={i}>{l||' '}</p>)}<b>ຮັກເຈົ້າສະເໝີ ♡</b></div>:<><small>WRITTEN WITH LOVE</small><strong>ເຖິງຄົນພິເສດ ♡</strong><span>ແຕະເພື່ອເປີດອ່ານ</span></>}</button></motion.section>
      <motion.section {...reveal} id="music" className="journal-section music-section"><div className="section-heading"><span className="section-kicker">04 · OUR SOUNDTRACK</span><h2>ເພງທີ່ເປັນຂອງເຮົາ</h2><p>ທຳນອງເພາະໆ ທີ່ພາໃຫ້ນຶກເຖິງຄວາມຊົງຈຳດີໆ</p></div><div className="music-card"><div className="music-cover"><Music2 size={20}/></div><div className="music-info"><small>♪ NOW PLAYING</small><b>{data.music?'ເພງຄວາມຊົງຈຳຂອງເຮົາ':'ທຳນອງຂອງພວກເຮົາ'}</b><span>{data.owner} & {data.partner} · Acoustic</span><div className="music-track"><i className={playing?'active':''}/></div><div className="music-time"><span>{playing?'♪ ♫ ♪':'0:00'}</span><span>♡ ∞</span></div></div><button className="music-play" aria-label={playing?'ຢຸດເພງ':'ເປີດເພງ'} onClick={playing?stop:play}>{playing?<Pause size={17} fill="currentColor"/>:<Play size={17} fill="currentColor"/>}</button></div><p className="music-note">{autoPlayBlocked?'ບຣາວເຊີບໍ່ອະນຸຍາດເປີດເພງເອງ ກະລຸນາແຕະປຸ່ມຫຼິ້ນ':'ເພງຈະດັງເມື່ອແຕະປຸ່ມຫຼິ້ນ · ຟັງໄດ້ທຸກເວລາທີ່ຄິດຮອດກັນ'}</p></motion.section>
      {data.reasons.length>0&&<motion.section {...reveal} className="journal-section reasons-section"><div className="section-heading"><span className="section-kicker">05 · LITTLE THINGS</span><h2>ເຫດຜົນທີ່ຮັກເຈົ້າ</h2></div><div className="reasons-grid">{data.reasons.map((r,i)=><button key={i} className={`reason-card ${picked===i?'chosen':''}`} onClick={()=>setPicked(picked===i?null:i)}><Heart size={16} fill={picked===i?'currentColor':'none'}/>{r}</button>)}</div></motion.section>}
      <motion.footer {...reveal} className="journal-footer"><Heart size={17} fill="currentColor"/><h2>ຂໍໃຫ້ເຮົາມີເລື່ອງໂປດຂອງກັນ<br/>ແລະກັນ ໃນທຸກໆວັນຕໍ່ຈາກນີ້</h2><span>ຮັກເຈົ້າ ♡</span>{left>0&&<small>ອີກ {left.toLocaleString('lo-LA')} ມື້ ຮອດມື້ຄົບຮອບຂອງເຮົາ</small>}</motion.footer>
    </main>
    <nav className="mobile-app-nav" aria-label="Quick navigation"><a href="#timeline"><Clock3 size={19}/><span>ເລື່ອງຂອງເຮົາ</span></a><a href="#gallery"><Images size={19}/><span>ຮູບພາບ</span></a><a href="#letter"><Mail size={19}/><span>ຈົດໝາຍ</span></a><a href="#music"><Music2 size={19}/><span>ເພງ</span></a></nav>
    <footer className="journal-bottom"><span>ບັນທຶກຄວາມຮັກ · Our Love Story</span><a href="#top">ກັບຂຶ້ນເທິງ ↑</a></footer>
<<<<<<< HEAD
    <AnimatePresence>{zoomedItem&&lightbox&&<motion.div role="dialog" aria-modal="true" aria-label={zoomedItem.title} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setLightbox(null)} className="photo-lightbox"><button aria-label="ປິດ" className="lightbox-close" onClick={()=>setLightbox(null)}><X/></button>{lightbox.items.length>1&&<><button type="button" aria-label="ຮູບກ່ອນໜ້າ" className="lightbox-nav lightbox-prev" onClick={event=>{event.stopPropagation();moveLightbox(-1);}}><ChevronLeft/></button><button type="button" aria-label="ຮູບຕໍ່ໄປ" className="lightbox-nav lightbox-next" onClick={event=>{event.stopPropagation();moveLightbox(1);}}><ChevronRight/></button></>}<figure onClick={event=>event.stopPropagation()}>{zoomedItem.image?<img src={zoomedItem.image} alt={zoomedItem.title}/>:<div className="photo-placeholder"><Heart/></div>}<figcaption>{zoomedItem.title}<small>{fmt(zoomedItem.date)}{lightbox.items.length>1&&` · ${lightbox.index+1}/${lightbox.items.length}`}</small></figcaption></figure></motion.div>}</AnimatePresence>
=======
    <AnimatePresence>{lightbox&&(()=>{const item=lightbox.items[lightbox.index];const move=(step:number)=>setLightbox(current=>current?{...current,index:(current.index+step+current.items.length)%current.items.length}:null);return <motion.div role="dialog" aria-modal="true" aria-label={item.title} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setLightbox(null)} className="photo-lightbox"><button aria-label="ປິດ" className="lightbox-close" onClick={()=>setLightbox(null)}><X/></button>{lightbox.items.length>1&&<><button type="button" aria-label="ຮູບກ່ອນໜ້າ" className="lightbox-nav lightbox-prev" onClick={e=>{e.stopPropagation();move(-1)}}><ChevronLeft/></button><button type="button" aria-label="ຮູບຕໍ່ໄປ" className="lightbox-nav lightbox-next" onClick={e=>{e.stopPropagation();move(1)}}><ChevronRight/></button></>}<figure onClick={e=>e.stopPropagation()}>{item.image?<img src={withBasePath(item.image)} alt={item.title}/>:<div className="photo-placeholder"><Heart/></div>}<figcaption>{item.title}<small>{fmt(item.date)}{lightbox.items.length>1&&` · ${lightbox.index+1}/${lightbox.items.length}`}</small></figcaption></figure></motion.div>})()}</AnimatePresence>
>>>>>>> 8409b34886a1c0e970c04054bddc0e2b276ae5ad
  </div></MotionConfig>;
}
