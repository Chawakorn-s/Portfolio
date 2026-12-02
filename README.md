# Portfolio 2026 – Chawakorn Setthasuk

เว็บไซต์พอร์ตโฟลิโอแบบ static (HTML/CSS/JS ล้วน ไม่ต้องติดตั้งอะไร)

## โครงไฟล์
- `index.html` เนื้อหาหน้าเว็บ (About, Experience, Skills, Contact)
- `script.js` รายการผลงานในส่วน Works (แก้ที่ array `works` ด้านบนสุด)
- `style.css` หน้าตา สี ฟอนต์ (สีอยู่ใน `:root` บนสุด)
- `assets/photo.jpg` รูปโปรไฟล์, `assets/works/` ใส่รูปผลงาน

## แก้ไขบ่อยๆ
- **เพิ่มรูปผลงาน:** ใส่ไฟล์ใน `assets/works/` (เช่น `kat-1.jpg`, อัตราส่วน 4:3) แล้วใน `script.js` ใส่ `img:"assets/works/kat-1.jpg"`
- **เพิ่มเคสใหม่:** คัดลอกก้อน `{ ... }` ใน `works` แล้วแก้ข้อความ
- **ใส่ลิงก์ LinkedIn:** ใน `index.html` ค้นหา `LinkedIn: Chawakorn Setthasuk` แล้วเปลี่ยนเป็น `<a href="URL ของคุณ">LinkedIn</a>`
- **เปลี่ยนรูปโปรไฟล์:** แทนที่ `assets/photo.jpg` (ขนาดประมาณ 200x260 ขึ้นไป)

## ขึ้น GitHub Pages
1. สร้าง repo ใหม่บน GitHub (ตั้งชื่ออะไรก็ได้ เช่น `portfolio`) แล้วอัปโหลดไฟล์ทั้งหมดในโฟลเดอร์นี้ไว้ที่ root
2. ไปที่ Settings → Pages → Source เลือก "Deploy from a branch" → Branch `main` / folder `/ (root)` → Save
3. รอ 1-2 นาที เว็บจะอยู่ที่ `https://<username>.github.io/<ชื่อ repo>/`
   (ถ้าตั้งชื่อ repo เป็น `<username>.github.io` ลิงก์จะสั้นลงเป็น `https://<username>.github.io/`)

## ดูในเครื่องก่อนอัปโหลด
เปิด `index.html` ด้วยเบราว์เซอร์ได้เลย หรือรัน `python3 -m http.server` ในโฟลเดอร์นี้แล้วเปิด http://localhost:8000
