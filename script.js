/* =====================================================================
   แก้ผลงานที่นี่ (ไฟล์เดียวควบคุมส่วน Works และ Creative work)
   ---------------------------------------------------------------------
   id    = ชื่อสั้นภาษาอังกฤษสำหรับลิงก์หน้าผลงาน (case#kat) ห้ามซ้ำ ไม่มีเว้นวรรค
   t     = หมวด: Marketing / AE / Branding (ต้องสะกดตรงนี้เท่านั้น ปุ่มกรองจับคู่ตามคำนี้)
   n,r,d = ชื่อโปรเจกต์ / ตำแหน่ง / ช่วงเวลา
   res   = ผลลัพธ์ที่เป็นตัวเลข     what = สิ่งที่ทำ
   dir   = ชื่อโฟลเดอร์รูปใน assets/works/ (เช่น "kat")
   cover = รูปปก เช่น "kat/kat-1" (ไม่ต้องใส่นามสกุล ระบบลอง jpg/JPG/jpeg/png ให้เอง)
   groups= กลุ่มภาพ/วิดีโอ: {h:หัวข้อ, p:คำอธิบายสั้น, files:[ชื่อไฟล์...]}
           รูป: ใส่ชื่อไม่ต้องมีนามสกุล  วิดีโอ: ต้องใส่ .mp4 เช่น "kat-17.mp4"
   links = ลิงก์ภายนอก {label, url}
   เพิ่มเคสใหม่: คัดลอกก้อน {...} หนึ่งก้อนไปวางต่อท้าย แล้วแก้ข้อความ (อย่าลืมจุลภาค)
   ===================================================================== */
const works = [
 {id:"kat", t:"Marketing", n:"KAT Entertainment", r:"Marketing and Online", d:"Jan to May 2026",
  dir:"kat", cover:"kat/kat-1",
  res:"Grand opening fully booked. 100+ influencers and KOLs coordinated at launch. THB 100,000 a month in Meta and TikTok ads managed.",
  what:"Set up the Instagram, Facebook, LINE and TikTok accounts from scratch, wrote the social media plan, produced graphics, photography and short-form video, prepared influencer briefs, tracked reach, engagement and conversion, and ran event marketing for the grand opening.",
  groups:[
   {h:"Graphics for the venue", p:"Posters and lineup graphics I designed for the venue’s events and social channels.",
    files:["kat-1","kat-11","kat-12","kat-13","kat-15"]},
   {h:"Video content", p:"Short-form videos I shot, edited and published.",
    files:["kat-17.mp4","kat-18.mp4","kat-19.mp4","kat-20.mp4","kat-21.mp4"]},
   {h:"KOL and model photography", p:"Photos I took of models and KOLs during the event.",
    files:["kat-4","kat-5","kat-6"]},
   {h:"Monthly reports and data analysis", p:"Monthly performance summaries and analysis of the results.",
    files:["kat-22","kat-23","kat-24","kat-25","kat-26"]},
   {h:"Behind the scenes and planning", p:"The working atmosphere and event planning.",
    files:["kat-2","kat-3","kat-7","kat-8","kat-9","kat-10","kat-14"]}
  ],
  links:[{label:"Sample influencer brief (Google Drive)", url:"https://drive.google.com/file/d/1DeLJJouxSUiNWI35M1ASUy0V45NvQiM9/view?usp=share_link"}]},

 {id:"prink", t:"AE", n:"Prink Creation", r:"AE Intern", d:"Jun to Jul 2026",
  dir:"prink", cover:"prink/prink_AE_RK11",
  res:"4 pieces of work delivered with 12 KOLs; the projects had a combined budget of THB 800,000+.",
  what:"Account executive on 2+ client projects. Linked clients and internal teams to keep delivery on schedule and managed three corporate presentation videos from briefing to public release.",
  groups:[
   {h:"Brand events: Phi Ta Khon (Loei) and Awakening BKK 2026 (Song Wat)", p:"On site as an AE intern, looking after the client and the overall event for the Ruang Khao (RK) brand.",
    files:["prink_AE_RK5","prink_AE_RK7","prink_AE_RK8","prink_AE_RK9","prink_AE_RK10","prink_AE_RK11","prink_AE_RK12"]},
   {h:"Furano: promotional shoot at Siam", p:"Trained as an AE and KOL specialist: oversaw the overall job, joined the promo shoot at Siam and supported the creative team.",
    files:["prink_AE_Furano2","prink_AE_Furano3","prink_AE_Furano4","prink_AE_Furano5"]},
   {h:"Internship life", p:"The everyday atmosphere of the internship.",
    files:["prink_AE_intern"]}
  ], links:[]},

 {id:"bot", t:"Marketing", n:"Bank of Thailand", r:"Intern, Communication Strategy and Corporate Relations", d:"Aug 2026 to present",
  dir:"bot", cover:"bot/bot-3",
  res:"20+ videos and graphics shot, edited and published for the Bank of Thailand’s channels, from daily event coverage to a TikTok campaign.",
  what:"I help a central bank show up the way a brand does online. I plan, shoot, edit and publish its content, run campaign promotion, and track how each piece performs across the bank’s digital platforms.",
  groups:[
   {h:"AM2026: IMF–World Bank Group Annual Meetings", p:"Filmed and edited every day of the event and published fast, so the bank’s own footage kept pace with the news, built engagement and competed with other media for attention.", files:[]},
   {h:"Khon Thai Chai Ngoen Pen campaign", p:"A short-video contest on TikTok, run with TikTok. I looked after the campaign and its online promotion, and built it from the start: sample content, clip guidelines and the PR plan, with a senior mentor.", files:[]},
   {h:"Homegrown", p:"Shot and edited the video and planned how the person representing the Bank of Thailand is presented on screen.", files:[]},
   {h:"Behind the scenes", p:"On site and on the job.", files:["bot-1","bot-2","bot-3","bot-4","bot-5","bot-6","bot-7"]}
  ],
  links:[{label:"Video work from the internship (Google Drive folder)", url:"https://drive.google.com/drive/folders/1AbOzlWIAn7H0bMDyC0gg4x-9-EqxwtIS?usp=share_link"}]},

 {id:"tuwear", t:"Branding", n:"TU WEAR", r:"Founder", d:"Jun to Dec 2025", dir:"tuwear", cover:"tuwear/TUWEAR-1",
  res:"1,000+ sales, with proceeds going to Thammasat Hospital.",
  what:"Founded a student-led charity merchandise brand and ran it end to end, from design to operations.",
  groups:[{h:"Brand and product", p:"Visuals from the TU WEAR charity merchandise.", files:["TUWEAR-1","TUWEAR-2"]}], links:[]},

 {id:"cot", t:"Branding", n:"Case of Thammasat (COT)", r:"Head of Corporate Communication", d:"Jul 2025 to Jun 2026", dir:"", cover:"",
  res:"Instagram reach grew to 1M+. A forum delivered with 700+ attendees.",
  what:"Led brand communications and produced all media for the club (graphics, video and written content), and mentored the communication team on design quality. The club’s events, such as Thammasat Forum 2026 and Thammasat Startup 2026, bring in nationally known speakers.", groups:[], links:[]},

 {id:"debate", t:"Branding", n:"PPE Debate 1st", r:"Project Manager", d:"Feb to Apr 2025", dir:"creative", cover:"creative/PPE_Debate_1st",
  res:"Prize pool of THB 10,000+, and the event ran again for a second edition.",
  what:"Started the first debate competition for PPE and Thammasat students, managed topics and team coordination, and designed the main graphics and poster for the event.",
  groups:[{h:"Main poster", p:"The poster and graphics I designed for the event.", files:["PPE_Debate_1st"]}], links:[]}
];

const creative = [
 /* video = ชื่อไฟล์ใน assets/works/creative/ (ต้องเป็น .mp4)   h = คำอธิบายใต้คลิป (แก้ให้ตรงกับงานจริง)
    ใช้ img:"ชื่อรูป" แทน video ได้ถ้าเป็นรูป   link:"https://..." ใส่ได้ถ้าอยากให้กดไปดูที่อื่น */
 {h:"Creative video 1", video:"Creative-1.mp4"},
 {h:"Creative video 2", video:"Creative-2.mp4"},
 {h:"Creative video 3", video:"Creative-3.mp4"},
 {h:"Creative video 4", video:"Creative-4.mp4"},
 {h:"Creative video 5", video:"Creative-5.mp4"},
 {h:"Creative video 6", video:"Creative-6.mp4"},
 {h:"Creative video 7", video:"Creative-7.mp4"}
];

/* ======================= โค้ดส่วนนี้ไม่ต้องแก้ ======================= */
const BASE = "assets/works/";
const SHOW_MISSING = false; /* true = แสดงกล่อง "Add ชื่อไฟล์" ตรงที่หาไฟล์ไม่เจอ (ใช้ไล่หาไฟล์ที่หาย) / false = ซ่อนเงียบๆ */
const EXT = ["jpg","JPG","jpeg","JPEG","png","PNG","webp"];
const esc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");
const hasExt = f => /\.[A-Za-z0-9]{2,4}$/.test(f);
const isVideo = f => /\.(mp4|mov|webm)$/i.test(f);

function img(path, alt, cls){
  const x = hasExt(path), name = path.split("/").pop();
  return '<img class="'+cls+'" src="'+esc(BASE+(x?path:path+"."+EXT[0]))+'" data-base="'+(x?"":esc(BASE+path))+
    '" data-i="0" data-name="'+esc(name)+'" alt="'+esc(alt)+'" loading="lazy" onerror="imgFail(this)">';
}
function gone(el, label){
  if(SHOW_MISSING){ const d = document.createElement("div"); d.className = "miss"; d.textContent = "Add " + label; el.replaceWith(d); }
  else { const f = el.closest("figure"); (f || el).remove(); }
}
const ph = t => SHOW_MISSING ? '<div class="miss">'+t+'</div>' : '';
/* ถ้าโหลดรูปไม่ได้ ลองนามสกุลถัดไป (กันปัญหา .JPG/.jpg) ถ้าหมดแล้วซ่อนหรือแสดงกล่องตาม SHOW_MISSING */
function imgFail(el){
  const base = el.dataset.base;
  if(base){ const i = +el.dataset.i + 1; if(i < EXT.length){ el.dataset.i = i; el.src = base+"."+EXT[i]; return; } }
  gone(el, el.dataset.name || "image");
}
function vidFail(el){ gone(el, el.getAttribute("src").split("/").pop().replace("#t=0.1","") + " (mp4)"); }
function media(dir, f, alt){
  const p = dir + "/" + f;
  if(isVideo(f)) return '<figure><video class="vid" controls preload="metadata" playsinline src="'+esc(BASE+p)+'#t=0.1" onerror="vidFail(this)"></video></figure>';
  return '<figure>' + img(p, alt, "thumb") + '</figure>';
}
function caseHtml(w, page){
  const groups = (w.groups||[]).map(g =>
    '<section class="grp"><h3>'+esc(g.h)+'</h3>'+(g.p?'<p>'+esc(g.p)+'</p>':'')+
    (g.files && g.files.length ? '<div class="gal">'+g.files.map(f => media(w.dir, f, g.h)).join("")+'</div>' : '')+'</section>').join("");
  const links = (w.links||[]).map(l => '<p class="lk"><a href="'+esc(l.url)+'" target="_blank" rel="noopener">'+esc(l.label)+'</a></p>').join("");
  return (page ? '<a class="x" href="./#works">Back to works</a>' : '')+
    '<span class="pill">'+esc(w.t)+'</span><h2 class="script cs-title">'+esc(w.n)+'</h2>'+
    '<p class="meta">'+esc(w.r)+', '+esc(w.d)+'</p><p class="res">'+esc(w.res)+'</p><p class="what">'+esc(w.what)+'</p>'+links+groups;
}
function cardHtml(w, k){
  const pic = w.cover ? img(w.cover, w.n, "cover") : ph("Add a cover image");
  return '<article class="card"><div class="cv">'+pic+'</div><span class="pill">'+esc(w.t)+'</span><h3>'+esc(w.n)+'</h3>'+
    '<p class="meta">'+esc(w.r)+', '+esc(w.d)+'</p><p class="res">'+esc(w.res)+'</p>'+
    '<a class="open" href="case#'+esc(w.id)+'">View case study</a></article>';
}
function creativeHtml(c){
  let pic;
  if(c.video) pic = '<video class="vid" controls preload="metadata" playsinline src="'+esc(BASE+"creative/"+c.video)+'#t=0.1" onerror="vidFail(this)"></video>';
  else if(c.img) pic = img("creative/"+c.img, c.h, "cover");
  else pic = ph("Add an image or video");
  const inner = '<div class="cv'+(c.video?' v':'')+'">'+pic+'</div><h3>'+esc(c.h)+'</h3>';
  return '<article class="card">'+(c.link ? '<a href="'+esc(c.link)+'" target="_blank" rel="noopener">'+inner+'</a>' : inner)+'</article>';
}

/* กล่องขยายรูป (สร้างให้เองถ้าไม่มีในหน้า) */
const lb = document.getElementById("lb") || (() => { const d = document.createElement("dialog"); d.id = "lb"; document.body.appendChild(d); return d; })();
if(!lb.querySelector("img")) lb.appendChild(document.createElement("img"));
const lbImg = lb.querySelector("img");
const grid = document.getElementById("grid"), cgrid = document.getElementById("creative-grid");
function render(f){
  if(!grid) return;
  grid.innerHTML = works.map((w,k) => ({w,k})).filter(o => f==="all" || o.w.t===f).map(o => cardHtml(o.w, o.k)).join("");
}
if(cgrid) cgrid.innerHTML = creative.map(creativeHtml).join("");
document.addEventListener("click", e => {
  const t = e.target.closest && e.target.closest("img.thumb"); if(!t) return;
  lbImg.src = t.src; lbImg.alt = t.alt; lb.showModal();
});
lb.addEventListener("click", () => lb.close());
document.querySelectorAll(".filters button").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll(".filters button").forEach(x => x.setAttribute("aria-pressed", x === b));
  render(b.dataset.f);
}));
render("all");
