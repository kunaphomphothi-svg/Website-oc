# JAKDF Personnel Network — Phase 1

## โครงสร้าง
- `supabase/migrations/0001_phase1_core.sql` — ตาราง + RLS (วางใน SQL Editor ได้เลย)
- `supabase/functions/verify-discord-member/index.ts` — ตรวจสมาชิกดิสคอร์ดฝั่งเซิร์ฟเวอร์
- `src/lib/supabase.js`, `src/gate.js` — client + หน้า Lobby/ด่านตรวจ
- ไฟล์เทมเพลตเดิม (`index.html`) ของคุณ: วางไว้ที่ราก แล้วเพิ่มบรรทัดนี้ก่อน `</body>`:
  `<script type="module" src="/src/gate.js"></script>`

## ตั้งค่า (ทำตามลำดับ)
1. สร้างโปรเจกต์ Supabase → SQL Editor → รัน `0001_phase1_core.sql`
2. Discord Developer Portal → New Application → OAuth2 → เพิ่ม Redirect:
   `https://<PROJECT>.supabase.co/auth/v1/callback`
3. Supabase → Authentication → Providers → Discord: ใส่ Client ID/Secret
   และ Authentication → URL Configuration: ใส่ URL เว็บของคุณ (และ http://localhost:5173)
4. ปิด Email signup: Authentication → Providers → Email → ปิด "Enable sign ups"
5. Deploy ฟังก์ชัน:
   ```
   supabase functions deploy verify-discord-member
   supabase secrets set DISCORD_GUILD_ID=<Guild ID ของเซิร์ฟเวอร์>
   supabase secrets set ALLOWED_ORIGIN=https://เว็บของคุณ
   ```
6. คัดลอก `.env.example` → `.env` ใส่ URL และ anon key (ห้ามใส่ service-role key)
7. `npm install && npm run dev`, ล็อกอินครั้งแรก แล้วตั้งตัวเองเป็นแอดมินใน SQL Editor:
   `update public.profiles set role='admin' where discord_username='ชื่อคุณ';`

## สถานะการทดสอบ
ยังไม่ได้รันกับ Supabase จริง (ผมไม่มีเครือข่ายใน sandbox) — ต้องทดสอบตามรายการนี้ก่อนไปต่อ Phase 2:
- [ ] สมาชิกเซิร์ฟเวอร์ล็อกอินแล้วผ่านด่าน
- [ ] บัญชีที่ไม่ได้อยู่ในเซิร์ฟเวอร์เห็นข้อความ "denied"
- [ ] ผู้ใช้ A แก้/ลบ OC ของผู้ใช้ B ไม่ได้ (ลอง `update`/`delete` ผ่าน supabase-js)
- [ ] ผู้ใช้แก้ `guild_verified`/`role` ของตัวเองไม่ได้
- [ ] ผู้ใช้ที่ยังไม่ verified อ่านตาราง `oc_profiles` ของคนอื่นไม่ได้
