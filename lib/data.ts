import { createClient } from '@supabase/supabase-js';
export type Item = { date: string; title: string; image?: string; description?: string };
export type Data = { partner: string; owner: string; start: string; anniversary: string; hero: string; letter: string; music: string; main: string; soft: string; memories: Item[]; timeline: Item[]; reasons: string[] };
export const sample: Data = {
  partner: 'Viengngern', owner: 'Pheng', start: '2025-02-15T18:00', anniversary: '2026-12-15', hero: '', music: '/love-song.mp3', main: '#bd6474', soft: '#f8dfe0',
  letter: 'ເຖິງ Viengngern\n\nຂອບໃຈທີ່ຄອຍຟັງເລື່ອງຈຸກຈິກຂອງຂ້ອຍ ແລະ ແບ່ງຂອງກິນນຳກັນ.\nຢູ່ນຳກັນແລ້ວ ມື້ທຳມະດາກໍມ່ວນຂຶ້ນຫຼາຍ.\nຂໍໃຫ້ມີມື້ແບບນີ້ນຳກັນອີກດົນໆເດີ.\n\nຈາກ Pheng ♡',
  memories: [{ date: '2025-02-15', title: 'ມື້ທີ່ເຮົາເລີ່ມຄົບກັນ', description: 'ຈື່ມື້ນີ້ໄດ້ດີ ເຖິງຈະຕື່ນເຕັ້ນຈົນເວົ້າບໍ່ຄ່ອຍອອກ' }, { date: '2026-04-14', title: 'ມື້ພັກທີ່ໄດ້ຢູ່ນຳກັນ', description: 'ກິນຂອງແຊບ ແລະ ຫົວເລາະກັບເລື່ອງເກົ່າໆ' }, { date: '2026-12-15', title: 'ຄົບຮອບ 1 ປີ 10 ເດືອນ', description: 'ອີກໜຶ່ງວັນທຳມະດາທີ່ຢາກຈື່ຈຳ' }],
  timeline: [{ date: '2025-02-15', title: 'ມື້ເລີ່ມຄົບກັນ', description: 'ຈຸດເລີ່ມຂອງມື້ດີໆຫຼາຍມື້ຕໍ່ຈາກນັ້ນ' }, { date: '2025-08-15', title: 'ຄົບຮອບ 6 ເດືອນ', description: 'ເລີ່ມຮູ້ຈັກນິໄສກັນຫຼາຍຂຶ້ນ ທັງນິໄສດີໆ ແລະ ນິໄສມັກແຍ່ງຂອງກິນ' }, { date: '2026-02-15', title: 'ຄົບຮອບ 1 ປີ', description: 'ຂອບໃຈທີ່ຄອຍຢູ່ຂ້າງກັນມາຕະຫຼອດປີ' }, { date: '2026-08-15', title: 'ຄົບຮອບ 1 ປີ 6 ເດືອນ', description: 'ຍັງມີເລື່ອງໃຫ້ຄຸຍກັນທຸກມື້ ແລະ ບາງເລື່ອງກໍຄຸຍຊ້ຳຢູ່ໄດ້' }, { date: '2026-12-15', title: 'ຄົບຮອບ 1 ປີ 10 ເດືອນ', description: 'ມື້ນີ້ກໍຍັງດີໃຈທີ່ມີກັນຢູ່' }],
  reasons: ['ຄອຍຟັງຂ້ອຍເລົ່າເລື່ອງຈຸກຈິກໄດ້ຕະຫຼອດ', 'ແບ່ງຂອງກິນກັນ ເຖິງຈະເຫຼືອຄຳສຸດທ້າຍ', 'ຈື່ໄດ້ວ່າຂ້ອຍມັກກິນຫຍັງ', 'ຄອຍຖາມວ່າມື້ນີ້ເປັນແນວໃດ', 'ຢູ່ນຳແລ້ວຂ້ອຍເປັນຕົວເອງໄດ້', 'ຫົວເລາະນຳກັນໄດ້ແມ່ນແຕ່ມຸກເກົ່າ', 'ຄອຍໃຫ້ກຳລັງໃຈໃນມື້ທີ່ເມື່ອຍ'],
};
const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
export const db = url && key ? createClient(url, key) : null;
