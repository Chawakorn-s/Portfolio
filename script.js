/* ===== แก้ผลงานที่นี่ =====
   t = หมวด (Marketing / AE / Branding), n = ชื่อโปรเจกต์/บริษัท, r = ตำแหน่ง, d = ช่วงเวลา
   res = ผลลัพธ์ (ตัวเลข), what = สิ่งที่ทำ, img = รูปงาน เช่น "assets/works/kat-1.jpg" (ไม่ใส่ = ช่อง placeholder)
   เพิ่มเคสใหม่: คัดลอกก้อน {...} หนึ่งก้อนแล้วแก้ข้อความ อย่าลืมจุลภาค (,) ระหว่างก้อน */
const works=[
 {t:"Marketing",img:"",n:"KAT Entertainment",r:"Marketing and Online",d:"Jan to May 2026",
  res:"Grand opening fully booked. 100+ influencers and KOLs coordinated at launch. THB 100,000 a month in Meta and TikTok ads managed.",
  what:"Set up the Instagram, Facebook, LINE and TikTok accounts from scratch, wrote the social media plan, designed video and graphic content and ran event marketing for the grand opening."},
 {t:"AE",img:"",n:"Prink Creation",r:"AE Intern",d:"Jun to Jul 2026",
  res:"4 pieces of work delivered with 12 KOLs, on projects with a combined budget of THB 800,000+.",
  what:"Account executive on 2+ client projects. Linked clients and internal teams to keep delivery on schedule and managed three corporate presentation videos from briefing to public release."},
 {t:"Marketing",img:"",n:"Bank of Thailand",r:"Public Relations Communications Intern",d:"Aug 2026 to present",
  res:"20+ video and graphic pieces produced and published for the bank’s channels.",
  what:"Filmed, edited and published video and graphic content, led the short recap videos for AM2026 Thailand and analyzes performance across the bank’s digital platforms."},
 {t:"Branding",img:"",n:"TU WEAR",r:"Founder",d:"Jun to Dec 2025",
  res:"1,000+ sales, with proceeds going to Thammasat Hospital.",
  what:"Founded a student-led charity merchandise brand and ran it end to end, from design to operations."},
 {t:"Branding",img:"",n:"Case of Thammasat (COT)",r:"Head of Corporate Communication",d:"Jul 2025 to Jun 2026",
  res:"Instagram reach grew to 1M+. A forum delivered with 700+ attendees.",
  what:"Led brand communications and worked to improve team and content performance."}
];
const grid=document.getElementById("grid");
function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;")}
function render(f){
  grid.innerHTML=works.filter(w=>f==="all"||w.t===f).map(w=>{
    const pic=w.img
      ? '<img class="shot" src="'+esc(w.img)+'" alt="'+esc(w.n)+'" loading="lazy">'
      : '<div class="ph">Image placeholder<br>Add a project visual here</div>';
    return '<article class="card">'+pic+
      '<span class="pill">'+esc(w.t)+'</span><h3>'+esc(w.n)+'</h3><p class="meta">'+esc(w.r)+', '+esc(w.d)+'</p>'+
      '<p class="res">'+esc(w.res)+'</p><details><summary>What I did</summary><p>'+esc(w.what)+'</p></details></article>';
  }).join("");
}
document.querySelectorAll(".filters button").forEach(b=>b.addEventListener("click",()=>{
  document.querySelectorAll(".filters button").forEach(x=>x.setAttribute("aria-pressed",x===b));
  render(b.dataset.f);
}));
render("all");
