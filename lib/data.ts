import { createClient } from '@supabase/supabase-js';

export type Item = { date: string; title: string; image?: string; description?: string };
export type Data = {
  partner: string;
  owner: string;
  start: string;
  anniversary: string;
  hero: string;
  letter: string;
  music: string;
  main: string;
  soft: string;
  memories: Item[];
  timeline: Item[];
  reasons: string[];
};

export const sample: Data = {
  partner: 'Viengngern',
  owner: 'Pheng',
  start: '2025-02-17T00:00',
  anniversary: '2026-12-17',
  hero: '',
  music: '/love-song.mp3',
  main: '#bd6474',
  soft: '#f8dfe0',
  letter: 'ເຖິງ Viengngern,\nຂອບໃຈທີ່ຄອຍຟັງເລື່ອງນ້ອຍໆຂອງຂ້ອຍ.\nມື້ໃດໄດ້ຢູ່ນຳກັນ ກໍມັກມີຫຍັງໃຫ້ຫົວເລາະ.\nຂອບໃຈທີ່ແບ່ງຂອງກິນ ແມ່ນແຕ່ຄຳສຸດທ້າຍ 555.\nຢູ່ຂ້າງກັນທັງມື້ດີໆ ແລະ ມື້ເມື່ອຍ.\nດີໃຈທີ່ວັນທຳມະດາຂອງເຮົາມີກັນ.\nຈາກ Pheng ♡',
  memories: [
    { date: '2025-02-16', title: 'ທຣິບທຳອິດຫຼັງບໍ່ໄດ້ເຈີກັນດົນ', image: '/first-trip-after-time-apart.jpeg', description: 'ກັບມາເຈີກັນອີກຄັ້ງ ກ່ອນໜຶ່ງມື້ທີ່ເຮົາຈະຕົກລົງເປັນແຟນກັນ' },
    { date: '2025-02-17', title: 'ມື້ທີ່ເຮົາເລີ່ມຄົບກັນ', image: '/first-story.jpeg', description: 'ຮູບທຳອິດຂອງຄວາມຊົງຈຳທີ່ຄ່ອຍໆເຕີບໂຕມານຳກັນ' },
    { date: '2025-12-19', title: 'ທຣິບທຳອິດຫຼັງເປັນແຟນກັນ', image: '/vangvieng-first-trip.jpeg', description: 'ວັງວຽງ, ວັນທີ 19.12.2025 — ທຣິບທຳອິດຂອງເຮົາຫຼັງເປັນແຟນກັນ' },
    { date: '', title: 'ທຣິບລ່າສຸດທີ່ໄດ້ເຈີກັນ', image: '/latest-trip-01.jpeg', description: 'ພາບນີ້ມີທັງຕົ້ນຄຣິສມາສ ແລະຄົນຮູ້ໃຈຢູ່ຄົບທີມ' },
    { date: '', title: 'ທຣິບລ່າສຸດ: ຖ່າຍຮູບຄູ່ກັນ', image: '/latest-trip-02.jpeg', description: 'ເປີດທຣິບດ້ວຍສອງນິ້ວຄູ່ກັນ ມຸມຖ່າຍອາດຈະງົງໆ ແຕ່ຄົນຖ່າຍຍິ້ມເກັ່ງຫຼາຍ' },
    { date: '', title: 'ທ່າປາກຈູ່ປະຈຳທຣິບ', image: '/latest-trip-03.jpeg', description: 'ຄົນໜຶ່ງຍິ້ມ ອີກຄົນເຮັດປາກຈູ່—ແບ່ງໜ້າທີ່ກັນຊັດເຈນ' },
    { date: '', title: 'ມຸມເຊວຟີ້ຊິວໆ', image: '/latest-trip-04.jpeg', description: 'ຖ່າຍຈາກມຸມຕ່ຳກໍຍັງຍິ້ມໄດ້ ພອນສະຫວັນຄູ່ກັນແທ້ໆ' },
    { date: '', title: 'ສອງນິ້ວອີກແລ້ວ', image: '/latest-trip-05.jpeg', description: 'ທ່າປະຈຳທຣິບທີ່ບໍ່ເຄີຍຕົກຍຸກ' },
    { date: '', title: 'ແຂ່ງກັນເຮັດປາກຈູ່', image: '/latest-trip-06.jpeg', description: 'ຄະແນນສູສີກັນຫຼາຍ ກຳມະການຂໍຄິດຄະແນນກ່ອນ' },
    { date: '', title: 'ຄູ່ຫູສາຍຕິ໊ງຕ໊ອງ', image: '/latest-trip-07.jpeg', description: 'ເລີ່ມຈາກຄົນໜຶ່ງແລບລີ້ນ ອີກຄົນກໍເອົານຳທັນທີ' },
    { date: '', title: 'ເບິ່ງໜັງນຳກັນ', image: '/latest-trip-08.jpeg', description: 'ຕອນເບິ່ງໜັງ ກະຕ່າຍໃນຈໍເດັ່ນຈົນຄົນຖ່າຍຕ້ອງເກັບພາບໄວ້' },
    { date: '', title: 'ພະເອກຮູບນີ້ແມ່ນໝາຈອກ', image: '/latest-trip-09.jpeg', description: 'ຍືມໜ້າໝາຈອກມາຖ່າຍນຳແປບໜຶ່ງ ຄົນຢູ່ຫຼັງກ້ອງບໍ່ຍອມແພ້ຄອນເທັນ' },
    { date: '', title: 'ລອງເຮືອນຳກັນ', image: '/boat-ride-together.jpeg', description: 'ນັ່ງເຮືອລຳດຽວກັນ ແຕ່ຄົນໜຶ່ງຖືກ້ອງ ອີກຄົນພາຍໄປ' },
    { date: '', title: 'ຍ່າງທ່ຽວນຳກັນ', image: '/trip-together.jpeg', description: 'ບໍ່ເຫັນໜ້າໃນຮູບ ແຕ່ເຫັນມືທີ່ຈັບກັນຢູ່ ກໍພໍຮູ້ວ່າໄປນຳກັນ' },
    { date: '', title: 'ໄປຫຼິ້ນສົງການນຳກັນ ປີທີ 2', image: '/songkran-second-year.jpeg', description: 'ປີທີ 2 ກໍຍັງຫາເວລາມາຫົວເລາະ ແລະຫຼິ້ນນຳກັນໄດ້ຄືເກົ່າ' },
    { date: '', title: 'ຕອນ Viengngern ມາທ່ຽວ', image: '/movie-date-memory.jpeg', description: 'ມາທ່ຽວທັງທີ ເຮົາກໍໄປເບິ່ງໜັງນຳກັນ—ມື້ນັ້ນມີຮູບກັບສະຕິກເກີ້ຕິດມືກັບບ້ານ' },
    { date: '2026-02-17', title: 'ຄົບຮອບ 1 ປີ', description: 'ຂອບໃຈທີ່ຍັງແບ່ງປັນມື້ທຳມະດານຳກັນ' },
    { date: '2026-12-17', title: 'ຄົບຮອບ 1 ປີ 10 ເດືອນ', description: 'ອີກມື້ພິເສດທີ່ຢາກເກັບໄວ້ໃນຄວາມຊົງຈຳ' },
  ],
  timeline: [
    { date: '2025-02-16', title: 'ທຣິບທຳອິດຫຼັງບໍ່ໄດ້ເຈີກັນດົນ', image: '/first-trip-after-time-apart.jpeg', description: 'ກັບມາເຈີກັນອີກຄັ້ງ ກ່ອນໜຶ່ງມື້ທີ່ເຮົາຈະຕົກລົງເປັນແຟນກັນ' },
    { date: '2025-02-17', title: 'ມື້ເລີ່ມຄົບກັນ', image: '/first-story.jpeg', description: 'ຈຸດເລີ່ມຂອງເລື່ອງລາວພວກເຮົາ' },
    { date: '2025-08-17', title: 'ຄົບຮອບ 6 ເດືອນ', description: 'ຄ່ອຍໆຮູ້ຈັກນິໄສກັນຫຼາຍຂຶ້ນ ທັງມຸມດີໆ ແລະມຸມຂຳໆ' },
    { date: '2025-12-19', title: 'ທຣິບທຳອິດຫຼັງເປັນແຟນກັນ', image: '/vangvieng-first-trip.jpeg', description: 'ວັງວຽງ, 19.12.2025 — ທຣິບທຳອິດຫຼັງເປັນແຟນກັນ' },
    { date: '', title: 'ທຣິບລ່າສຸດທີ່ໄດ້ໄປນຳກັນ', image: '/latest-trip-02.jpeg', description: 'ເກັບຮູບມື້ດີໆໄວ້ຫຼາຍຮູບ ມີທັງຍິ້ມ ປາກຈູ່ ແລະທ່າຕິ໊ງຕ໊ອງ' },
    { date: '', title: 'ລອງເຮືອນຳກັນ', image: '/boat-ride-together.jpeg', description: 'ມີຄົນໜຶ່ງຖືກ້ອງ ແລະອີກຄົນພາຍເຮືອ—ແບ່ງວຽກກັນແບບລົງຕົວ' },
    { date: '', title: 'ຍ່າງທ່ຽວຈັບມືກັນ', image: '/trip-together.jpeg', description: 'ຮູບເງົາສອງຄົນກັບມືທີ່ຈັບກັນ ຮຽບງ່າຍແຕ່ອົບອຸ່ນ' },
    { date: '', title: 'ຫຼິ້ນສົງການນຳກັນ ປີທີ 2', image: '/songkran-second-year.jpeg', description: 'ອີກປີທີ່ມີຮູບຄູ່ນ່າຮັກໆ ແລະທ່າໂພສສຸດກວນ' },
    { date: '', title: 'ຕອນ Viengngern ມາທ່ຽວ', image: '/movie-date-memory.jpeg', description: 'ໄປເບິ່ງໜັງນຳກັນ ແລະຖ່າຍຮູບເກັບໄວ້' },
    { date: '2026-12-17', title: 'ຄົບຮອບ 1 ປີ 10 ເດືອນ', description: 'ດີໃຈທີ່ຍັງໄດ້ແບ່ງປັນມື້ທຳມະດານຳກັນ' },
  ],
  reasons: [
    'ຄອຍຟັງເລື່ອງນ້ອຍໆຂອງຂ້ອຍ',
    'ຖາມກັນວ່າມື້ນີ້ເປັນແນວໃດ',
    'ຈື່ລາຍລະອຽດນ້ອຍໆທີ່ຂ້ອຍເຄີຍບອກ',
    'ແບ່ງຂອງກິນກັນ ແມ່ນແຕ່ຄຳສຸດທ້າຍ',
    'ຢູ່ນຳກັນແລ້ວເປັນຕົວເອງໄດ້',
    'ຫົວເລາະນຳກັນກັບມຸກເກົ່າໆໄດ້ຕະຫຼອດ',
  ],
};

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
export const db = url && key ? createClient(url, key) : null;
