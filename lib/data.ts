import { createClient } from '@supabase/supabase-js';
export type Item = { date: string; title: string; image?: string; description?: string };
export type Data = { partner: string; owner: string; start: string; anniversary: string; hero: string; letter: string; music: string; main: string; soft: string; memories: Item[]; timeline: Item[]; reasons: string[] };
export const sample: Data = {
  partner: 'ມະລິ', owner: 'ຕົ້ນ', start: '2023-02-14T18:00', anniversary: '2027-02-14', hero: '', music: '', main: '#d9536f', soft: '#ffd9e0',
  letter: 'ເຖິງຄົນພິເສດຂອງຂ້ອຍ\n\nຂອບໃຈທີ່ຢູ່ຂ້າງກັນ ທັງໃນມື້ທີ່ສົດໃສ ແລະ ມື້ທີ່ເມື່ອຍລ້າ. ທຸກມື້ທຳມະດາກາຍເປັນມື້ພິເສດ ເພາະມີເຈົ້າ.\n\nຢາກຈັບມືກັນແບບນີ້ໄປດົນໆເດີ',
  memories: [{ date: '2023-03-05', title: 'ວັນນັດພົບກັນຄັ້ງທຳອິດ', description: 'ຈຸດເລີ່ມຕົ້ນຂອງເລື່ອງລາວງາມໆ' }, { date: '2024-04-13', title: 'ມື້ຫຼິ້ນນ້ຳປີໃໝ່ລາວ', description: 'ມື້ມ່ວນໆທີ່ຫົວເລາະນຳກັນ' }, { date: '2025-12-31', title: 'ນັບຖອຍຫຼັງນຳກັນ', description: 'ຕ້ອນຮັບປີໃໝ່ພ້ອມຄົນພິເສດ' }],
  timeline: [{ date: '2022-11-01', title: 'ມື້ທຳອິດທີ່ໄດ້ຮູ້ຈັກກັນ', description: 'ຈຸດເລີ່ມຕົ້ນນ້ອຍໆຂອງເຮົາ' }, { date: '2022-12-10', title: 'ມື້ທຳອິດທີ່ໄດ້ພົບກັນ', description: 'ມື້ທີ່ຈື່ຈຳໄດ້ບໍ່ລືມ' }, { date: '2023-02-14', title: 'ມື້ທີ່ເລີ່ມຄົບກັນ', description: 'ຕົກລົງຈັບມືເດີນໄປນຳກັນ' }, { date: '2024-10-20', title: 'ທ່ຽວທະເລນຳກັນຄັ້ງທຳອິດ', description: 'ສຽງຄື້ນທະເລກັບຮອຍຍິ້ມຂອງເຈົ້າ' }, { date: '2027-02-14', title: 'ຄົບຮອບ 4 ປີຂອງພວກເຮົາ', description: 'ອີກໜຶ່ງປີທີ່ເຕັມໄປດ້ວຍຄວາມຮັກ' }],
  reasons: ['ຮອຍຍິ້ມຂອງເຈົ້າເຮັດໃຫ້ມື້ຂອງຂ້ອຍສົດໃສ', 'ເຈົ້າເຮັດໃຫ້ໂລກຂອງຂ້ອຍດີຂຶ້ນ', 'ຂ້ອຍມີຄວາມສຸກທຸກຄັ້ງທີ່ໄດ້ຢູ່ນຳເຈົ້າ'],
};
const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
export const db = url && key ? createClient(url, key) : null;
