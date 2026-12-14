import { createClient } from '@supabase/supabase-js';
export type Item = { date: string; title: string; image?: string };
export type Data = { partner: string; owner: string; start: string; anniversary: string; hero: string; letter: string; music: string; main: string; soft: string; memories: Item[]; timeline: Item[]; reasons: string[] };
export const sample: Data = {
  partner: 'มะลิ', owner: 'ต้น', start: '2023-02-14T18:00', anniversary: '2027-02-14', hero: '', music: '', main: '#d9536f', soft: '#ffd9e0',
  letter: 'ถึงคนที่เรารัก\n\nขอบคุณที่อยู่ข้างกันทั้งวันที่สดใสและวันที่เหนื่อย ทุกวันธรรมดากลายเป็นวันพิเศษเพราะมีเธอ\n\nอยากจับมือกันแบบนี้ไปอีกนาน ๆ นะ',
  memories: [{ date: '2023-03-05', title: 'เดตแรกของเรา' }, { date: '2024-04-13', title: 'สงกรานต์ที่เปียกไปทั้งตัว' }, { date: '2025-12-31', title: 'นับถอยหลังด้วยกัน' }],
  timeline: [{ date: '2022-11-01', title: 'วันแรกที่รู้จักกัน' }, { date: '2022-12-10', title: 'วันแรกที่ได้เจอกัน' }, { date: '2023-02-14', title: 'วันที่เริ่มคบกัน' }, { date: '2024-10-20', title: 'ความทรงจำที่ประทับใจ: ทริปทะเลครั้งแรก' }, { date: '2027-02-14', title: 'ครบรอบ 4 ปีของเรา' }],
  reasons: ['Because your smile makes my day.', 'Because you make my world better.', "Because I feel happy when I'm with you."],
};
const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
export const db = url && key ? createClient(url, key) : null;
