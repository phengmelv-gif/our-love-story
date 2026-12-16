'use client';

import { FormEvent, useEffect, useState } from 'react';
import { Heart, LockKeyhole } from 'lucide-react';

export default function PasswordGate({ children }: { children: React.ReactNode }) {
  const [unlocked, setUnlocked] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    try { setUnlocked(sessionStorage.getItem('love-story-unlocked') === 'yes'); } catch { /* Keep the gate usable when storage is blocked. */ }
  }, []);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (password !== '17.2.2025') {
      setError('ລະຫັດຍັງບໍ່ຖືກ ລອງໃໝ່ອີກເທື່ອເດີ ♡');
      return;
    }
    try {
      sessionStorage.setItem('love-story-unlocked', 'yes');
      sessionStorage.setItem('love-story-autoplay', 'yes');
    } catch { /* Unlock for this page view even if storage is unavailable. */ }
    setError('');
    setUnlocked(true);
  };

  if (unlocked) return <>{children}</>;
  return <main className="password-screen">
    <div className="password-hearts" aria-hidden="true">♡　♥　✿　♡　♥</div>
    <form className="password-card" onSubmit={submit}>
      <div className="password-icon"><Heart size={30} fill="currentColor" /></div>
      <span className="password-kicker">A LITTLE SURPRISE FOR YOU</span>
      <h1>ມີຂອງຂວັນນ້ອຍໆລໍຖ້າຢູ່ ♡</h1>
      <p>ໃສ່ລະຫັດຂອງພວກເຮົາ ແລ້ວເຂົ້າໄປເບິ່ງນຳກັນ</p>
      <label className="password-label"><LockKeyhole size={16} />ລະຫັດຜ່ານ<input value={password} onChange={event => setPassword(event.target.value)} type="password" inputMode="text" autoComplete="current-password" placeholder="ລອງໃສ່ລະຫັດຂອງເຮົາ" /></label>
      {error && <p className="password-error" role="alert">{error}</p>}
      <button className="password-submit" type="submit">ເປີດຂອງຂວັນ 💝</button>
    </form>
  </main>;
}
