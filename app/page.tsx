'use client';
import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';
import Site from '../components/Site';
import PasswordGate from '../components/PasswordGate';
import { db, sample, type Data } from '../lib/data';
import { withBasePath } from '../lib/paths';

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
<<<<<<< HEAD
  if (data) return <PasswordGate><Site data={data} /></PasswordGate>;
  return <div className="loading-screen"><div className="loading-card"><span className="loading-heart"><Heart size={28} fill="currentColor" aria-hidden="true" /></span><strong>{error ? 'ເປີດເລື່ອງລາວບໍ່ສຳເລັດ' : 'ກຳລັງກະກຽມຄວາມຊົງຈຳ'}</strong><p>{error || 'ລໍຖ້າຈັກໜ້ອຍເດີ…'}</p>{error && <a href="/" className="journal-primary">ລອງເປີດອີກຄັ້ງ ♡</a>}</div></div>;
=======

  const content = data ? <Site data={data} /> : <div className="loading-screen"><div className="loading-card"><span className="loading-heart"><Heart size={28} fill="currentColor" aria-hidden="true" /></span><strong>{error ? 'ເປີດເລື່ອງລາວບໍ່ສຳເລັດ' : 'ກຳລັງກະກຽມຄວາມຊົງຈຳ'}</strong><p>{error || 'ລໍຖ້າຈັກໜ້ອຍເດີ…'}</p>{error && <a href={withBasePath('/')} className="journal-primary">ລອງເປີດອີກຄັ້ງ ♡</a>}</div></div>;
  return <PasswordGate>{content}</PasswordGate>;
>>>>>>> 8409b34886a1c0e970c04054bddc0e2b276ae5ad
}
