'use client';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Gift, Heart, Volume2, VolumeX, X } from 'lucide-react';
import type { Data } from '../lib/data';

const fmt = (d: string) => (d ? new Intl.DateTimeFormat('lo-LA', { dateStyle: 'long' }).format(new Date(d)) : '');
function since(start: string, now: Date) {
  const s = new Date(start);
  if (isNaN(+s) || s > now) return [0, 0, 0, 0, 0];
  const add = (n: number) => { const d = new Date(s); d.setDate(1); d.setMonth(d.getMonth() + n); d.setDate(Math.min(s.getDate(), new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate())); return d; };
  let m = (now.getFullYear() - s.getFullYear()) * 12 + now.getMonth() - s.getMonth();
  if (add(m) > now) m--;
  const r = +now - +add(m);
  return [Math.floor(m / 12), m % 12, Math.floor(r / 864e5), Math.floor(r / 36e5) % 24, Math.floor(r / 6e4) % 60];
}
const Photo = ({ src, alt }: { src?: string; alt: string }) => src
  ? <img src={src} alt={alt} loading="lazy" className="aspect-square w-full object-cover" />
  : <div className="grid aspect-square w-full place-items-center bg-soft"><Heart className="text-main" size={40} /></div>;
const reveal = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true } };

export default function Site({ data }: { data: Data }) {
  const [stage, setStage] = useState<'closed' | 'opening' | 'open'>('closed');
  const [now, setNow] = useState<Date | null>(null);
  const [playing, setPlaying] = useState(false);
  const [zoom, setZoom] = useState<number | null>(null);
  const [letter, setLetter] = useState(false);
  const [picked, setPicked] = useState<number | null>(null);
  const [yes, setYes] = useState(false);
  const audio = useRef<HTMLAudioElement | null>(null);
  const box = useRef<{ ctx: AudioContext; timer: number } | null>(null);

  const stop = () => { audio.current?.pause(); if (box.current) { clearInterval(box.current.timer); box.current.ctx.close(); box.current = null; } setPlaying(false); };
  const play = async () => {
    if (data.music) {
      audio.current ??= new Audio(data.music); audio.current.loop = true;
      try { await audio.current.play(); setPlaying(true); } catch { setPlaying(false); }
    } else if (!box.current) { // ໃຊ້ສຽງກ່ອງດົນຕີເມື່ອບໍ່ມີໄຟລ໌ເພງ
      const ctx = new AudioContext(); let i = 0; const notes = [523, 659, 784, 988, 880, 784, 659, 587];
      const timer = window.setInterval(() => { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = notes[i++ % 8]; g.gain.setValueAtTime(0.08, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2); o.connect(g).connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 1.2); }, 450);
      box.current = { ctx, timer }; setPlaying(true);
    }
  };
  useEffect(() => { setNow(new Date()); const t = setInterval(() => setNow(new Date()), 1000); return () => { clearInterval(t); stop(); }; }, []);
  const open = () => { setStage('opening'); play(); setTimeout(() => setStage('open'), 1200); };
  const count = now ? since(data.start, now) : [0, 0, 0, 0, 0];
  const left = now && data.anniversary ? Math.ceil((+new Date(data.anniversary + 'T00:00') - +now) / 864e5) : 0;

  return (
    <MotionConfig reducedMotion="user">
      <div style={{ '--main': data.main, '--soft': data.soft } as React.CSSProperties} className="min-h-screen overflow-x-hidden bg-gradient-to-b from-soft via-[#fff8f3] to-soft">
        {Array.from({ length: 10 }, (_, i) => <span key={i} className="float" style={{ left: `${i * 10 + 3}%`, fontSize: 14 + (i % 4) * 7, animationDuration: `${9 + (i % 5) * 2}s`, animationDelay: `${i * 0.9}s` }}>{['♥', '✿', '♥', '✦'][i % 4]}</span>)}
        <button onClick={playing ? stop : play} className="btn fixed right-4 top-4 z-40 flex gap-2" aria-pressed={playing}>{playing ? <Volume2 /> : <VolumeX />}{playing ? 'ປິດເພງ' : 'ເປີດເພງ'}</button>

        <header className="relative grid min-h-screen place-items-center bg-cover bg-center p-6 text-center" style={data.hero ? { backgroundImage: `linear-gradient(#fff8f3bb,#fff8f3dd),url(${data.hero})` } : undefined}>
          <div>
            <h1 className="text-4xl font-bold md:text-6xl">ສຸກສັນວັນຄົບຮອບ ❤️</h1>
            <p className="hand my-5 text-2xl">ເຖິງ {data.partner} ຈາກ {data.owner}</p>
            <motion.div className="my-8 flex justify-center text-main" animate={stage === 'closed' ? { rotate: [0, -5, 5, 0] } : { scale: [1, 1.8, 0], rotate: 20 }} transition={{ duration: 1.2, repeat: stage === 'closed' ? Infinity : 0, repeatDelay: 1 }}><Gift size={130} strokeWidth={1} /></motion.div>
            {stage === 'open' ? <a href="#story" className="btn">ເບິ່ງເລື່ອງລາວຂອງພວກເຮົາ</a> : <button onClick={open} disabled={stage !== 'closed'} className="btn">ເປີດຂອງຂວັນ</button>}
          </div>
        </header>

        {stage === 'open' && <main>
          <motion.section {...reveal} id="story" className="sec">
            <h2 className="text-3xl">ໄລຍະເວລາຄວາມຮັກຂອງເຮົາ</h2>
            <p className="my-4 text-6xl font-bold text-main">{now ? Math.max(0, Math.floor((+now - +new Date(data.start)) / 864e5)) || 0 : 0} ມື້</p>
            <div className="grid grid-cols-5 gap-2">{['ປີ', 'ເດືອນ', 'ມື້', 'ຊມ.', 'ນາທີ'].map((u, i) => <div key={u} className="glass !p-3"><b className="text-2xl">{count[i]}</b><div>{u}</div></div>)}</div>
            <p className="hand mt-5 text-xl">ທຸກວິນາທີທີ່ຢູ່ນຳເຈົ້າລ້ວນມີຄວາມໝາຍ</p>
            {left > 0 && <p>ອີກ {left} ມື້ຈະຮອດວັນຄົບຮອບ {fmt(data.anniversary)}</p>}
          </motion.section>

          <section className="sec">
            <h2 className="mb-8 text-3xl">ຮູບຄວາມຊົງຈຳຂອງເຮົາ</h2>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">{data.memories.map((m, i) => <motion.button {...reveal} key={i} onClick={() => setZoom(i)} className={`bg-white p-2 pb-4 shadow-xl ${i % 2 ? 'rotate-2' : '-rotate-2'}`}><Photo src={m.image} alt={m.title} /><p className="hand mt-2">{m.title}</p><small>{fmt(m.date)}</small></motion.button>)}</div>
          </section>

          <section className="sec">
            <h2 className="mb-8 text-3xl">ໄທມ໌ລາຍຄວາມຮັກຂອງເຮົາ</h2>
            <ol className="border-l-2 border-main text-left">{data.timeline.map((t, i) => <motion.li {...reveal} key={i} className="relative mb-6 pl-8"><Heart className="absolute -left-[11px] top-5 fill-current text-main" size={20} /><div className="glass"><small>{fmt(t.date)}</small><p className="text-lg">{t.title}</p></div></motion.li>)}</ol>
          </section>

          <section className="sec">
            <h2 className="mb-8 text-3xl">ຈົດໝາຍຮັກ</h2>
            {!letter ? <button onClick={() => setLetter(true)} className="relative mx-auto block h-48 w-72 rounded-xl bg-soft shadow-xl" aria-label="ເປີດຈົດໝາຍ"><span className="absolute inset-x-0 top-0 h-28 bg-main/30" style={{ clipPath: 'polygon(0 0,100% 0,50% 100%)' }} /><Heart className="absolute left-[126px] top-20 fill-current text-main" size={36} /><span className="absolute inset-x-0 bottom-4">ແຕະເພື່ອເປີດ</span></button>
            : <motion.div initial={{ rotateX: -90 }} animate={{ rotateX: 0 }} className="hand rounded-xl bg-white p-6 text-left text-xl shadow-xl">{data.letter.split('\n').map((l, i) => <motion.p key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 + i * 0.5 }} className="min-h-[1em]">{l}</motion.p>)}<p className="mt-6 text-center text-main">ຮັກເຈົ້າຕະຫຼອດໄປ ❤️</p><p className="text-right">{data.owner}</p></motion.div>}
          </section>

          <section className="sec">
            <h2 className="mb-8 text-3xl">ເຫດຜົນທີ່ຂ້ອຍຮັກເຈົ້າ</h2>
            <div className="grid gap-4 md:grid-cols-3">{data.reasons.map((r, i) => <motion.button key={i} onClick={() => setPicked(picked === i ? null : i)} animate={{ scale: picked === i ? 1.07 : 1 }} whileTap={{ rotate: 3 }} className={`glass ${picked === i ? '!bg-soft' : ''}`}><Heart className={`mx-auto mb-3 text-main ${picked === i ? 'fill-current' : ''}`} />{r}</motion.button>)}</div>
          </section>

          <section className="sec flex min-h-screen flex-col items-center justify-center">
            <h2 className="mb-8 text-4xl">ຈະຢູ່ຄຽງຂ້າງກັນຕະຫຼອດໄປໄດ້ບໍ?</h2>
            <button onClick={() => setYes(true)} className="btn text-2xl">ໄດ້ ❤️</button>
            {yes && <><motion.p initial={{ scale: 0 }} animate={{ scale: 1 }} className="hand mt-8 text-3xl text-main">ເຢ້! ສັນຍາແລ້ວເດີ {data.partner} ເຮົາຈະຢູ່ນຳກັນຕະຫຼອດໄປ</motion.p><p className="mt-4">ຂອບໃຈທີ່ເປັນສ່ວນໜຶ່ງໃນຊີວິດຂອງຂ້ອຍ</p>
              {Array.from({ length: 40 }, (_, i) => <motion.span key={i} className="pointer-events-none fixed left-1/2 top-1/2 text-2xl text-main" initial={{ x: 0, y: 0 }} animate={{ x: Math.cos(i) * (100 + i * 8), y: Math.sin(i) * (100 + i * 8), opacity: 0 }} transition={{ duration: 2.5 }}>♥</motion.span>)}</>}
          </section>
        </main>}

        <AnimatePresence>{zoom !== null && data.memories[zoom] && <motion.div role="dialog" aria-modal initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setZoom(null)} className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-5">
          <figure className="w-full max-w-lg bg-white p-3 text-center">{data.memories[zoom].image ? <img src={data.memories[zoom].image} alt="" className="max-h-[70vh] w-full object-contain" /> : <Photo alt="" />}<figcaption className="hand mt-2">{data.memories[zoom].title}<br />{fmt(data.memories[zoom].date)}</figcaption></figure>
          <button aria-label="ປິດ" className="btn absolute left-4 top-4"><X /></button></motion.div>}</AnimatePresence>
      </div>
    </MotionConfig>
  );
}
