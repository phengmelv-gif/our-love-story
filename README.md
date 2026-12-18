# Our Love Story
## รันในเครื่อง
ติดตั้ง Node.js 20 ขึ้นไป แล้วรัน `npm install` และ `npm run dev`
- ตัวเว็บ: http://localhost:3000
- หน้าแก้ไข: http://localhost:3000/builder

## ทำลิงก์ส่งให้แฟน
1. สร้างโปรเจกต์ใน supabase.com แล้วรัน `supabase.sql` ใน SQL Editor
2. คัดลอก `.env.example` เป็น `.env.local` แล้วใส่ Project URL และ anon key
3. นำโค้ดขึ้น GitHub แล้ว Import ที่ vercel.com พร้อมใส่ Environment Variables สองตัวเดิม
4. เปิด /builder กรอกข้อมูล กด "เผยแพร่" แล้วส่งลิงก์ที่ได้

## ข้อควรรู้
- ใครมีลิงก์ก็เปิดดูได้
- การเผยแพร่แต่ละครั้งได้ลิงก์ใหม่ ลิงก์เก่าลบได้จาก Supabase
- /builder ไม่มีรหัสผ่าน คนที่รู้ที่อยู่เว็บสามารถเผยแพร่ข้อมูลลงฐานข้อมูลของคุณได้ ควรเพิ่ม Supabase Auth หากจะเปิดให้ใช้ระยะยาว
- ข้อมูลรวม (รูปและเพลง) ต้องไม่เกินประมาณ 8 MB

## Deploy to GitHub Pages
This repository is configured to publish as a static site at `https://phengmelv-gif.github.io/our-love-story/` whenever changes reach `main`.

1. In GitHub, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. If the source is set to **Deploy from a branch** with `main` / `/ (root)`, GitHub Pages displays this README instead of the website.
2. If you use Supabase publishing and shared `?id=` links, add repository Actions secrets named `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
3. Push to `main` or run **Actions → Deploy to GitHub Pages → Run workflow**. The deployed site is available from the Pages deployment URL.

GitHub Pages serves the exported frontend only. Supabase features need those public client configuration values and a configured Supabase project; no server-side Next.js functions run on Pages.
