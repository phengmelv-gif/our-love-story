'use client';
import { useEffect, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import Site from '../../components/Site';
import { db, sample, type Data, type Item } from '../../lib/data';

const read = (f: File) => new Promise<string>((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result as string); r.onerror = no; r.readAsDataURL(f); });
async function shrink(f: File) {
  const img = await createImageBitmap(f), k = Math.min(1, 1200 / Math.max(img.width, img.height)), c = document.createElement('canvas');
  c.width = img.width * k; c.height = img.height * k; c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', 0.75);
}

export default function Builder() {
  const [d, setD] = useState<Data>(sample);
  const [ready, setReady] = useState(false);
  const [preview, setPreview] = useState(false);
  const [msg, setMsg] = useState('');
  const [link, setLink] = useState('');
  useEffect(() => { try { const s = localStorage.getItem('draft'); if (s) setD(JSON.parse(s)); } catch {} setReady(true); }, []);
  useEffect(() => { if (ready) try { localStorage.setItem('draft', JSON.stringify(d)); } catch { setMsg('พื้นที่บันทึกร่างเต็ม กรุณาเผยแพร่ก่อนปิดหน้านี้'); } }, [d, ready]);
  const set = <K extends keyof Data>(k: K, v: Data[K]) => setD(p => ({ ...p, [k]: v }));
  const image = async (f: File | undefined, done: (s: string) => void) => { if (!f) return; try { done(await shrink(f)); } catch { setMsg('อ่านรูปไม่ได้ ลองใช้ JPG หรือ PNG'); } };
  const music = async (f?: File) => { if (!f) return; if (f.size > 3e6) return setMsg('ไฟล์เพลงต้องไม่เกิน 3 MB'); set('music', await read(f)); };
  const publish = async () => {
    if (!db) return setMsg('ต้องตั้งค่า Supabase ก่อนเผยแพร่ (ดู README)');
    setMsg('กำลังเผยแพร่…');
    const { data, error } = await db.rpc('publish_site', { p: d });
    if (error) return setMsg('เผยแพร่ไม่สำเร็จ: ' + error.message);
    setLink(`${location.origin}/?id=${data}`); setMsg('เผยแพร่แล้ว');
  };
  if (preview) return <><Site data={d} /><button className="btn fixed bottom-4 left-4 z-40" onClick={() => setPreview(false)}>กลับไปแก้ไข</button></>;

  const list = (key: 'memories' | 'timeline', label: string) => {
    const edit = (i: number, patch: Partial<Item>) => setD(p => ({ ...p, [key]: p[key].map((x, j) => j === i ? { ...x, ...patch } : x) }));
    return <section className="glass space-y-3"><h2 className="text-xl">{label}</h2>
      {d[key].map((m, i) => <div key={i} className="space-y-2 rounded-xl bg-white/70 p-3">
        <input type="date" className="field" value={m.date} onChange={e => edit(i, { date: e.target.value })} />
        <input className="field" aria-label="คำบรรยาย" value={m.title} onChange={e => edit(i, { title: e.target.value })} />
        {key === 'memories' && <>{m.image && <img src={m.image} alt="" className="h-24" />}<input type="file" accept="image/*" onChange={e => image(e.target.files?.[0], s => edit(i, { image: s }))} /></>}
        <button className="flex gap-1 text-main" onClick={() => set(key, d[key].filter((_, j) => j !== i))}><Trash2 size={18} />ลบ</button></div>)}
      <button className="btn flex gap-1" onClick={() => set(key, [...d[key], { date: '', title: 'ความทรงจำใหม่' }])}><Plus />เพิ่ม</button></section>;
  };
  const text = (k: 'partner' | 'owner' | 'start' | 'anniversary' | 'main' | 'soft', label: string, type = 'text') =>
    <label className="block">{label}<input type={type} className="field h-11" value={d[k]} onChange={e => set(k, e.target.value)} /></label>;

  return <main className="mx-auto max-w-xl space-y-5 p-4 pb-28">
    <h1 className="text-3xl">แต่งเรื่องราวความรักของเรา</h1>
    <section className="glass space-y-3">
      {text('partner', 'ชื่อแฟน')}{text('owner', 'ชื่อของคุณ')}{text('start', 'วันเวลาที่เริ่มคบ', 'datetime-local')}{text('anniversary', 'วันครบรอบ', 'date')}{text('main', 'สีหลัก', 'color')}{text('soft', 'สีพื้นหลัง', 'color')}
      <label className="block">รูปพื้นหลังหน้าแรก<input type="file" accept="image/*" onChange={e => image(e.target.files?.[0], s => set('hero', s))} /></label>
      {d.hero && <button className="text-main" onClick={() => set('hero', '')}>ลบรูปพื้นหลัง</button>}
      <label className="block">เพลง (ไม่เกิน 3 MB)<input type="file" accept="audio/*" onChange={e => music(e.target.files?.[0])} /></label>
      {d.music && <button className="text-main" onClick={() => set('music', '')}>ลบเพลง</button>}
      <label className="block">จดหมายรัก<textarea rows={8} className="field" value={d.letter} onChange={e => set('letter', e.target.value)} /></label>
      <label className="block">เหตุผลที่รัก (บรรทัดละ 1 ข้อ)<textarea rows={5} className="field" value={d.reasons.join('\n')} onChange={e => set('reasons', e.target.value.split('\n'))} /></label>
    </section>
    {list('memories', 'รูปความทรงจำ')}{list('timeline', 'ไทม์ไลน์')}
    <button className="text-main underline" onClick={() => setD(sample)}>คืนค่าข้อมูลตัวอย่างทั้งหมด</button>
    <div className="glass fixed inset-x-2 bottom-2 z-10 mx-auto max-w-xl !p-3 text-center">
      <div className="flex justify-center gap-3"><button className="btn" onClick={() => setPreview(true)}>ดูตัวอย่าง</button><button className="btn" onClick={publish}>เผยแพร่</button></div>
      <p role="status">{msg}</p>{link && <a href={link} className="break-all underline">{link}</a>}
    </div>
  </main>;
}
