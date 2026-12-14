'use client';
import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';
import Site from '../components/Site';
import { db, sample, type Data } from '../lib/data';

export default function Page() {
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState('');
  useEffect(() => { (async () => {
    const id = new URLSearchParams(location.search).get('id');
    if (!id) return setData(sample);
    if (!db) return setError('ຍັງບໍ່ໄດ້ຕັ້ງຄ່າ Supabase');
    const res = await db.rpc('get_site', { p: id });
    if (res.error || !res.data) setError('ເປີດລິ້ງບໍ່ໄດ້ ກະລຸນາກວດລິ້ງ ຫຼື ອິນເຕີເນັດ ແລ້ວລອງໃໝ່');
    else setData(res.data);
  })().catch(() => setError('ເຊື່ອມຕໍ່ບໍ່ໄດ້ ກະລຸນາລອງໃໝ່')); }, []);
  if (data) return <Site data={data} />;
  return <div className="grid min-h-screen place-items-center p-6 text-center">{error || <Heart className="animate-ping text-main" size={48} aria-label="ກຳລັງໂຫຼດ" />}</div>;
}
