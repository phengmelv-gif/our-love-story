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
