import { createClient } from '@supabase/supabase-js';

export type Item = { date: string; title: string; image?: string; description?: string };
<<<<<<< HEAD
export type Data = { partner: string; owner: string; start: string; anniversary: string; hero: string; letter: string; music: string; main: string; soft: string; memories: Item[]; timeline: Item[]; reasons: string[] };
export const sample: Data = {
  partner: 'Viengngern', owner: 'Pheng', start: '2025-02-17T00:00', anniversary: '2026-12-17', hero: '', music: '/love-song.mp3', main: '#bd6474', soft: '#f8dfe0',
  letter: 'ເຖິງ Viengngern,\nຂອບໃຈທີ່ຄອຍຟັງເລື່ອງນ້ອຍໆຂອງຂ້ອຍ.\nມື້ໃດໄດ້ຢູ່ນຳກັນ ກໍມັກມີຫຍັງໃຫ້ຫົວເລາະ.\nຂອບໃຈທີ່ແບ່ງຂອງກິນ ແມ່ນແຕ່ຄຳສຸດທ້າຍ 555.\nຢູ່ຂ້າງກັນທັງມື້ດີໆ ແລະ ມື້ເມື່ອຍ.\nດີໃຈທີ່ວັນທຳມະດາຂອງເຮົາມີກັນ.\nຈາກ Pheng ♡',
  memories: [{ date: '2025-02-16', title: 'ທຣິບທຳອິດຫຼັງບໍ່ໄດ້ເຈີກັນດົນ', image: '/first-trip-after-time-apart.jpeg', description: 'ຮູບທຳອິດກ່ອນໜຶ່ງມື້ທີ່ເຮົາຈະຕົກລົງເປັນແຟນກັນ' }, { date: '2025-02-17', title: 'ມື້ທີ່ເຮົາເລີ່ມຄົບກັນ', description: 'ຈຸດເລີ່ມຂອງວັນທຳມະດາທີ່ມີຄວາມໝາຍ' }, { date: '2025-12-19', title: 'ທຣິບທຳອິດຫຼັງເປັນແຟນກັນ', image: '/vangvieng-first-trip.jpeg', description: 'ຄວາມຊົງຈຳທຣິບທຳອິດຂອງເຮົາທີ່ ວັງວຽງ' }, { date: '2025-12-19', title: 'ທຣິບລ່າສຸດທີ່ເຈີກັນ', image: '/latest-trip.jpeg', description: 'ອີກມື້ດີໆທີ່ໄດ້ເຈີກັນ ແລະ ເກັບພາບຄວາມຊົງຈຳໄວ້' }, { date: '', title: 'ມື້ທີ່ແຟນມາທ່ຽວ ແລ້ວໄປເບິ່ງໜັງນຳກັນ', image: '/movie-date-memory.jpeg', description: 'ເກັບຄວາມຊົງຈຳຕອນທີ່ Viengngern ມາທ່ຽວ ແລ້ວເຮົາໄປເບິ່ງໜັງນຳກັນ' }, { date: '', title: 'ຫຼິ້ນສົງການນຳກັນ ປີທີ 2', image: '/songkran-second-year.jpeg', description: 'ຄວາມຊົງຈຳສົງການນຳກັນໃນປີທີ 2 ຂອງເຮົາ' }, { date: '2026-02-17', title: 'ຄົບຮອບ 1 ປີ', description: 'ອີກຫຼາຍມື້ທີ່ໄດ້ຄຸຍ ແລະ ຫົວເລາະນຳກັນ' }, { date: '2026-12-17', title: 'ຄົບຮອບ 1 ປີ 10 ເດືອນ', description: 'ມື້ພິເສດອີກມື້ ທີ່ຢາກຈື່ຈຳນຳກັນ' }],
  timeline: [{ date: '2025-02-16', title: 'ທຣິບທຳອິດຫຼັງບໍ່ໄດ້ເຈີກັນດົນ', image: '/first-trip-after-time-apart.jpeg', description: 'ຮູບທຳອິດກ່ອນໜຶ່ງມື້ທີ່ເຮົາຈະຕົກລົງເປັນແຟນກັນ' }, { date: '2025-02-17', title: 'ມື້ເລີ່ມຄົບກັນ', image: '/first-story.jpeg', description: 'ຈຸດເລີ່ມຂອງເລື່ອງລາວພວກເຮົາ' }, { date: '2025-08-17', title: 'ຄົບຮອບ 6 ເດືອນ', description: 'ຄ່ອຍໆຮູ້ຈັກນິໄສກັນຫຼາຍຂຶ້ນ ທັງມຸມດີໆ ແລະ ມຸມຂຳໆ' }, { date: '2025-12-19', title: 'ທຣິບທຳອິດຫຼັງເປັນແຟນກັນ', image: '/vangvieng-first-trip.jpeg', description: 'ຄວາມຊົງຈຳທຣິບທຳອິດຂອງເຮົາທີ່ ວັງວຽງ' }, { date: '2025-12-19', title: 'ທຣິບລ່າສຸດທີ່ເຈີກັນ', image: '/latest-trip.jpeg', description: 'ອີກມື້ດີໆທີ່ໄດ້ເຈີກັນ ແລະ ເກັບພາບຄວາມຊົງຈຳໄວ້' }, { date: '', title: 'ມື້ທີ່ແຟນມາທ່ຽວ ແລ້ວໄປເບິ່ງໜັງນຳກັນ', image: '/movie-date-memory.jpeg', description: 'ເກັບຄວາມຊົງຈຳຕອນທີ່ Viengngern ມາທ່ຽວ ແລ້ວເຮົາໄປເບິ່ງໜັງນຳກັນ' }, { date: '', title: 'ຫຼິ້ນສົງການນຳກັນ ປີທີ 2', image: '/songkran-second-year.jpeg', description: 'ຄວາມຊົງຈຳສົງການນຳກັນໃນປີທີ 2 ຂອງເຮົາ' }, { date: '2026-02-17', title: 'ຄົບຮອບ 1 ປີ', description: 'ຂອບໃຈທີ່ມີກັນໃນທຸກໆມື້' }, { date: '2026-08-17', title: 'ຄົບຮອບ 1 ປີ 6 ເດືອນ', description: 'ມີເລື່ອງເລັກໆໃຫ້ຄຸຍກັນໄດ້ສະເໝີ' }, { date: '2026-12-17', title: 'ຄົບຮອບ 1 ປີ 10 ເດືອນ', description: 'ດີໃຈທີ່ຍັງໄດ້ແບ່ງປັນມື້ທຳມະດານຳກັນ' }],
  reasons: ['ຄອຍຟັງເລື່ອງນ້ອຍໆຂອງຂ້ອຍ', 'ຖາມກັນວ່າມື້ນີ້ເປັນແນວໃດ', 'ຈື່ລາຍລະອຽດນ້ອຍໆທີ່ຂ້ອຍເຄີຍບອກ', 'ແບ່ງຂອງກິນກັນ ແມ່ນແຕ່ຄຳສຸດທ້າຍ', 'ຢູ່ນຳກັນແລ້ວເປັນຕົວເອງໄດ້', 'ຫົວເລາະນຳກັນກັບມຸກເກົ່າໆໄດ້ຕະຫຼອດ'],
=======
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
>>>>>>> 8409b34886a1c0e970c04054bddc0e2b276ae5ad
};

export const sample: Data = {
  partner: 'Viengngern',
  owner: 'Pheng',
  start: '2025-02-17T00:00',
  anniversary: '2026-12-17',
  hero: '/first-photo.jpeg',
  music: '/love-song.mp3',
  main: '#bd6474',
  soft: '#f8dfe0',
  letter: 'ຄົບຮອບ 1 ປີ 10 ເດືອນແລ້ວເດີ້ຄົນເກັ່ງ\nຂອບໃຈທີ່ເປັນກຳລັງໃຈສຳຄັນໃຫ້ກັນສະເໝີໃນທຸກໆເລື່ອງ\nເຖິງບາງຊ່ວງຈະຫຍຸ້ງ ຫຼື ບໍ່ຄ່ອຍມີເວລາໃຫ້ກັນປານໃດ\nແຕ່ຄວາມຮັກທີ່ມີໃຫ້ບໍ່ເຄີຍຫຼຸດລົງເລີຍ\nອີກບໍ່ດົນກໍຈະ 2 ປີແລ້ວ\nສູ້ໆໄປນຳກັນເດີ້\nຈາກ Pheng ♡',
  memories: [
    { date: '', title: 'ຮູບຄູ່ຂອງເຮົາ', image: '/first-photo.jpeg', description: 'ຄົນໜຶ່ງຍິ້ມໃຫ້ກ້ອງ ອີກຄົນກໍຕັ້ງໃຈຖ່າຍ ເກັບຮູບນີ້ໄວ້ເບິ່ງນຳກັນ ♡' },
    { date: '2025-02-17', title: 'ມື້ທຳອິດທີ່ເຮົາເປັນແຟນກັນ', image: '/relationship-start.jpeg', description: 'ມື້ທີ່ເຮົາຕົກລົງເລີ່ມຄົບກັນ ♡' },
    { date: '2025-04-17', title: 'ຄົບຮອບ 2 ເດືອນ · ໄປຫາແຟນຄັ້ງທີ 2', image: '/second-visit-two-months.jpeg', description: 'ມື້ຄົບຮອບ 2 ເດືອນ ແລະເປັນຄັ້ງທີ 2 ທີ່ໄປຫາ Viengngern' },
    { date: '2026-02-17', title: 'ຄົບຮອບ 1 ປີ', image: '/first-anniversary.jpeg', description: 'ຮູບມື້ຄົບຮອບປີທຳອິດ ມີທັງທ້ອງຟ້າ ແລະຫົວໃຈນ້ອຍໆ' },
    { date: '2026-12-17', title: 'ຄົບຮອບ 1 ປີ 10 ເດືອນ', image: '/first-story.jpeg', description: 'ຮູບຄູ່ທີ່ເກັບໄວ້ ນຳມາເປັນຄວາມຊົງຈຳໃນວັນພິເສດຂອງເຮົາ' },
    { date: '2025-02-16', title: 'ທຣິບທຳອິດຫຼັງບໍ່ໄດ້ເຈີກັນດົນ', image: '/first-trip-after-time-apart.jpeg', description: 'ໄດ້ກັບມາເຈີກັນອີກ ແລະຖ່າຍຮູບນຳກັນ ກ່ອນເປັນແຟນກັນໜຶ່ງມື້' },
    { date: '2025-12-19', title: 'ທຣິບທຳອິດຫຼັງເປັນແຟນກັນ', image: '/vangvieng-first-trip.jpeg', description: 'ວັງວຽງ · 19.12.2025 — ທຣິບທຳອິດຂອງເຮົາຫຼັງເປັນແຟນກັນ' },
    { date: '', title: 'ມື້ລ່າສຸດທີ່ໄດ້ເຈີກັນ', image: '/latest-trip-01.jpeg', description: 'ມີທັງຊຸ້ມປະດັບງາມໆ ແລະຄົນທີ່ຢາກຖ່າຍຮູບນຳຢູ່ຂ້າງໆ' },
    { date: '', title: 'ເຊວຟີ້ສອງນິ້ວ', image: '/latest-trip-02.jpeg', description: 'ສອງນິ້ວມາຄົບ ສ່ວນຄົນຖ່າຍກໍຕັ້ງໃຈສຸດໆ' },
    { date: '', title: 'ຖ່າຍຮູບຢູ່ໜ້າຮ້ານຕຸ໊ກຕາ', image: '/latest-trip-03.jpeg', description: 'ຄົນໜຶ່ງເຮັດໜ້າຈູ່ ອີກຄົນກໍຍິ້ມ—ຄູ່ນີ້ແບ່ງກັນຄົນລະທ່າ' },
    { date: '', title: 'ເຊວຟີ້ມຸມໃກ້ໆ', image: '/latest-trip-04.jpeg', description: 'ຂະຍັບເຂົ້າກ້ອງອີກນິດ ຈົນໄດ້ຮູບຄູ່ແບບໃກ້ຊິດ' },
    { date: '', title: 'ທ່າສອງນິ້ວຄູ່ກັນອີກແລ້ວ', image: '/latest-trip-05.jpeg', description: 'ທ່ານີ້ຄືທ່າປະຈຳຂອງເຮົາແທ້ໆ' },
    { date: '', title: 'ແຂ່ງກັນເຮັດປາກຈູ່', image: '/latest-trip-06.jpeg', description: 'ຄົນລະມຸມປາກ ແຕ່ຄວາມຕັ້ງໃຈເຮັດໜ້າຕະຫຼົກຄືກັນ' },
    { date: '', title: 'ພ້ອມໃຈແລບລີ້ນ', image: '/latest-trip-07.jpeg', description: 'ຄົນໜຶ່ງເລີ່ມກ່ອນ ອີກຄົນກໍຕາມທັນຄືເຄີຍ' },
    { date: '', title: 'ໄປເບິ່ງໜັງນຳກັນ', image: '/latest-trip-08.jpeg', description: 'ເບິ່ງໜັງຢູ່ ແຕ່ກະຕ່າຍໃນຈໍດຶງສາຍຕາກວ່າໝູ່' },
    { date: '', title: 'ຖ່າຍຮູບກັບໝາຈອກ', image: '/latest-trip-09.jpeg', description: 'ໝາຈອກຂໍເຂົ້າກ້ອງນຳໜຶ່ງຮູບ ງານນີ້ຍອມໃຫ້ເປັນພະເອກ' },
    { date: '', title: 'ລອງພາຍເຮືອນຳກັນ', image: '/boat-ride-together.jpeg', description: 'ລອງລົງເຮືອນຳກັນ ຄົນໜຶ່ງຖ່າຍຮູບ ອີກຄົນຊ່ວຍພາຍ' },
    { date: '', title: 'ຍ່າງທ່ຽວນຳກັນ', image: '/trip-together.jpeg', description: 'ຮູບນີ້ເຫັນເງົາສອງຄົນຈັບມືກັນ ເບິ່ງແລ້ວອົບອຸ່ນດີ' },
    { date: '', title: 'ຫຼິ້ນສົງການນຳກັນ ປີທີ 2', image: '/songkran-second-year.jpeg', description: 'ປີທີ 2 ກໍຍັງຫາເວລາມາຫຼິ້ນນຳກັນ ແຖມຍັງມີທ່າວີອີກ' },
    { date: '', title: 'Viengngern ມາທ່ຽວ ແລ້ວໄປເບິ່ງໜັງນຳກັນ', image: '/movie-date-memory.jpeg', description: 'ມື້ທີ່ມາທ່ຽວ ເຮົາກໍໄດ້ໄປເບິ່ງໜັງນຳກັນ' },
    { date: '2026-02-17', title: 'ຄົບຮອບ 1 ປີ', image: '/first-anniversary.jpeg', description: 'ຂອບໃຈທີ່ຍັງແບ່ງປັນມື້ທຳມະດານຳກັນ' },
    { date: '2026-12-17', title: 'ຄົບຮອບ 1 ປີ 10 ເດືອນ', description: 'ອີກມື້ພິເສດທີ່ຢາກເກັບໄວ້ໃນຄວາມຊົງຈຳ' },
  ],
  timeline: [
    { date: '2025-02-16', title: 'ທຣິບທຳອິດຫຼັງບໍ່ໄດ້ເຈີກັນດົນ', image: '/first-trip-after-time-apart.jpeg', description: 'ໄດ້ກັບມາເຈີກັນອີກ ກ່ອນເປັນແຟນກັນໜຶ່ງມື້' },
    { date: '2025-02-17', title: 'ມື້ເລີ່ມຄົບກັນ', image: '/relationship-start.jpeg', description: 'ມື້ທີ່ເຮົາຕົກລົງເລີ່ມຄົບກັນ ♡' },
    { date: '2025-04-17', title: 'ຄົບຮອບ 2 ເດືອນ · ໄປຫາແຟນຄັ້ງທີ 2', image: '/second-visit-two-months.jpeg', description: 'ອີກມື້ທີ່ໄດ້ໄປຫາກັນ ໃນວັນຄົບຮອບ 2 ເດືອນ' },
    { date: '2025-08-17', title: 'ຄົບຮອບ 6 ເດືອນ', description: 'ຄ່ອຍໆຮູ້ຈັກນິໄສກັນຫຼາຍຂຶ້ນ ທັງມຸມດີໆ ແລະມຸມຂຳໆ' },
    { date: '2025-12-19', title: 'ທຣິບທຳອິດຫຼັງເປັນແຟນກັນ', image: '/vangvieng-first-trip.jpeg', description: 'ວັງວຽງ · 19.12.2025 — ທຣິບທຳອິດຂອງເຮົາຫຼັງເປັນແຟນກັນ' },
    { date: '', title: 'ທຣິບລ່າສຸດທີ່ໄດ້ໄປນຳກັນ', image: '/latest-trip-02.jpeg', description: 'ເກັບຮູບມື້ດີໆໄວ້ຫຼາຍຮູບ ມີທັງຍິ້ມ ປາກຈູ່ ແລະທ່າຕິ໊ງຕ໊ອງ' },
    { date: '', title: 'ລອງເຮືອນຳກັນ', image: '/boat-ride-together.jpeg', description: 'ມີຄົນໜຶ່ງຖືກ້ອງ ແລະອີກຄົນພາຍເຮືອ—ແບ່ງວຽກກັນແບບລົງຕົວ' },
    { date: '', title: 'ຍ່າງທ່ຽວຈັບມືກັນ', image: '/trip-together.jpeg', description: 'ຮູບເງົາສອງຄົນກັບມືທີ່ຈັບກັນ ຮຽບງ່າຍແຕ່ອົບອຸ່ນ' },
    { date: '', title: 'ຫຼິ້ນສົງການນຳກັນ ປີທີ 2', image: '/songkran-second-year.jpeg', description: 'ອີກປີທີ່ມີຮູບຄູ່ນ່າຮັກໆ ແລະທ່າໂພສສຸດກວນ' },
    { date: '', title: 'ຕອນ Viengngern ມາທ່ຽວ', image: '/movie-date-memory.jpeg', description: 'ໄປເບິ່ງໜັງນຳກັນ ແລະຖ່າຍຮູບເກັບໄວ້' },
    { date: '2026-12-17', title: 'ຄົບຮອບ 1 ປີ 10 ເດືອນ', image: '/first-story.jpeg', description: 'ດີໃຈທີ່ຍັງໄດ້ແບ່ງປັນມື້ທຳມະດານຳກັນ' },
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
