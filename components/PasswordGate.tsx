'use client';
import { FormEvent, useEffect, useState } from 'react';
import { Heart, LockKeyhole, Sparkles } from 'lucide-react';

export default function PasswordGate({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [password, setPassword] = useState('');
  const [wrong, setWrong] = useState(false);
  useEffect(() => {
    try { setUnlocked(sessionStorage.getItem('love-story-unlocked') === 'yes'); } catch { /* Storage can be disabled by the browser. */ }
    setReady(true);
  }, []);
  const unlock = () => {
    try { sessionStorage.setItem('love-story-unlocked', 'yes'); } catch { /* Keep the unlock for this mounted page. */ }
    try { sessionStorage.setItem('love-story-autoplay', 'yes'); } catch { /* Autoplay is best effort when session storage is unavailable. */ }
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    setUnlocked(true);
  };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (password.trim() === '17.2.2025') unlock();
    else setWrong(true);
  };
  if (!ready) return <div className="loading-screen"><div className="loading-card"><span className="loading-heart"><Heart size={28} fill="currentColor" aria-hidden="true"/></span><strong>ກຳລັງກະກຽມຄວາມຊົງຈຳ</strong><p>ລໍຖ້າຈັກໜ້ອຍເດີ…</p></div></div>;
  if (unlocked) return <>{children}</>;
  return <main className="password-screen"><div className="password-floaters" aria-hidden="true">{['♡','♥','✨','🌸','♡','🌷','♥','✦','💗','♡'].map((emoji,i)=><span key={i} className={`password-floater floater-${i+1}`}>{emoji}</span>)}</div><div className="password-card"><span className="password-sparkle sparkle-one">✦</span><span className="password-sparkle sparkle-two">♡</span><div className="password-art"><span className="password-cloud cloud-one"/><span className="password-cloud cloud-two"/><span className="password-big-heart"><Heart size={48} fill="currentColor"/></span><span className="password-art-heart heart-one">♡</span><span className="password-art-heart heart-two">♡</span></div><span className="password-kicker"><Sparkles size={13}/> OUR LITTLE SECRET</span><h1>ມີຂອງຂວັນລໍຖ້າເຈົ້າຢູ່ ♡</h1><p>ໃສ່ລະຫັດຜ່ານ ເພື່ອເປີດອ່ານເລື່ອງລາວຂອງເຮົາ</p><form onSubmit={submit}><label htmlFor="love-password">ລະຫັດຜ່ານ</label><div className={`password-input-wrap ${wrong?'has-error':''}`}><LockKeyhole size={17}/><input id="love-password" type="password" autoComplete="off" placeholder="ໃສ່ລະຫັດຜ່ານ..." value={password} onChange={e=>{const value=e.target.value;setPassword(value);setWrong(false);if(value.trim()==='17.2.2025')unlock();}}/><span>♡</span></div>{wrong&&<span className="password-error" role="alert">ລະຫັດຍັງບໍ່ຖືກ ລອງໃໝ່ອີກຄັ້ງເດີ ♡</span>}<button className="password-submit" type="submit">ເປີດຄວາມຊົງຈຳ <Heart size={16} fill="currentColor"/></button></form><span className="password-foot">MADE WITH LOVE · FOREVER & ALWAYS</span></div><div className="password-bottom-hearts" aria-hidden="true">♡　✿　♡</div></main>;
}
