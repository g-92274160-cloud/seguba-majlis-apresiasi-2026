const pages = Array.from({length:10},(_,i)=>`assets/buku-page-${String(i+1).padStart(2,"0")}.webp`);
let pageIndex = 0;
const bookPage = document.getElementById("bookPage");
const pageShell = document.getElementById("pageShell");
const pageLabel = document.getElementById("pageLabel");
const pageDots = document.getElementById("pageDots");
function renderPage(nextIndex){
  pageIndex = Math.max(0,Math.min(pages.length-1,nextIndex));
  pageShell.classList.add("turning");
  window.setTimeout(()=>{
    bookPage.src = pages[pageIndex];
    bookPage.alt = `Halaman ${pageIndex+1} buku program rasmi`;
    pageLabel.textContent = `HALAMAN ${String(pageIndex+1).padStart(2,"0")} / 10`;
    document.querySelectorAll(".page-dot").forEach((dot,i)=>dot.classList.toggle("active",i===pageIndex));
    document.getElementById("prevPage").disabled = pageIndex===0;
    document.getElementById("bookPrev").disabled = pageIndex===0;
    document.getElementById("nextPage").disabled = pageIndex===pages.length-1;
    document.getElementById("bookNext").disabled = pageIndex===pages.length-1;
    pageShell.classList.remove("turning");
  },140);
}
pages.forEach((_,i)=>{const dot=document.createElement("button");dot.className="page-dot";dot.type="button";dot.setAttribute("aria-label",`Pergi ke halaman ${i+1}`);dot.addEventListener("click",()=>renderPage(i));pageDots.appendChild(dot)});
document.getElementById("prevPage").addEventListener("click",()=>renderPage(pageIndex-1));
document.getElementById("nextPage").addEventListener("click",()=>renderPage(pageIndex+1));
document.getElementById("bookPrev").addEventListener("click",()=>renderPage(pageIndex-1));
document.getElementById("bookNext").addEventListener("click",()=>renderPage(pageIndex+1));
renderPage(0);

const awards = [
 {category:"kurikulum",label:"Kurikulum",title:"Anugerah Pencapaian Akademik Terbaik Prasekolah, Tahun 1 hingga Tahun 6"},
 {category:"kurikulum",label:"Kurikulum",title:"Anugerah Mata Pelajaran Terbaik Prasekolah, Tahun 1 hingga Tahun 6"},
 {category:"kurikulum",label:"Kurikulum",title:"Anugerah Lonjakan Prestasi Kelas Tunas Gemilang"},
 
 {category:"hem",label:"Hal Ehwal Murid",title:"Anugerah Sahsiah Murid Terpuji (Prasekolah, Murid Tahap 1 dan 2)"},
 {category:"hem",label:"Hal Ehwal Murid",title:"Anugerah Kepimpinan Murid (Murid Tahap 1 dan 2)"},
 {category:"hem",label:"Hal Ehwal Murid",title:"Anugerah AINS/Pusat Sumber"},
 {category:"kokurikulum",label:"Kokurikulum",title:"Anugerah Kepimpinan Kokurikulum"},
 {category:"kokurikulum",label:"Kokurikulum",title:"Anugerah Bakat Seni dan Budaya"},
 {category:"kokurikulum",label:"Kokurikulum",title:"Anugerah Kecemerlangan Kokurikulum"},
 {category:"kokurikulum",label:"Kokurikulum",title:"Anugerah Kokurikulum Serba Boleh"},
 {category:"kokurikulum",label:"Kokurikulum",title:"Anugerah Ikon Kokurikulum Harapan"},
 {category:"kokurikulum",label:"Kokurikulum",title:"Anugerah Inspirasi Kokurikulum"},
 {category:"kokurikulum",label:"Kokurikulum",title:"Anugerah Kokurikulum Tahap 1"},
 {category:"kokurikulum",label:"Kokurikulum",title:"Anugerah Program Saya Anak Sihat (PASS) — Kategori obes/berlebihan berat badan; kategori berat badan normal"},
 {category:"kokurikulum",label:"Kokurikulum",title:"Pemenang Hadiah Utama Program Saya Anak Sihat (PASS)"},
 {category:"khas",label:"Anugerah Khas",title:"Anugerah Khas Guru"},
 {category:"khas",label:"Anugerah Khas",title:"Anugerah Tokoh Ibu Bapa"},
 {category:"khas",label:"Anugerah Khas",title:"Anugerah Tokoh Kokurikulum"},
 {category:"khas",label:"Anugerah Khas",title:"Anugerah Tokoh Murid"}
];
const grid=document.getElementById("awardGrid");
const search=document.getElementById("awardSearch");
let filter="semua";
function renderAwards(){
 const q=(search.value||"").trim().toLocaleLowerCase("ms");
 const found=awards.filter(a=>(filter==="semua"||a.category===filter)&&(a.title+" "+a.label).toLocaleLowerCase("ms").includes(q));
 grid.innerHTML=found.length?found.map((a,i)=>`<article class="award-card" style="animation-delay:${Math.min(i*25,250)}ms"><div class="award-card-top"><span class="award-symbol" aria-hidden="true">🏆</span><span class="award-category">${a.label}</span></div><h3>${a.title}</h3>${a.detail?`<p>${a.detail}</p>`:""}</article>`).join(""):`<p>Tiada kategori anugerah ditemui. Sila cuba kata carian lain.</p>`;
}
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));btn.classList.add("active");filter=btn.dataset.filter;renderAwards()}));
search.addEventListener("input",renderAwards);renderAwards();

const toggle=document.getElementById("menuToggle");
const nav=document.getElementById("mainNav");
toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"Tutup menu navigasi":"Buka menu navigasi")});
document.querySelectorAll(".nav-link").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false")}));
if("IntersectionObserver" in window){
 const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");revealObserver.unobserve(entry.target)}}),{threshold:.12});
 document.querySelectorAll(".reveal").forEach(el=>revealObserver.observe(el));
 const navObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)document.querySelectorAll(".nav-link").forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+entry.target.id))}),{rootMargin:"-35% 0px -55% 0px"});
 document.querySelectorAll("main section[id]").forEach(section=>navObserver.observe(section));
}else{document.querySelectorAll(".reveal").forEach(el=>el.classList.add("is-visible"))}


// Kiraan detik langsung ke tarikh dan masa majlis (waktu Malaysia, UTC+8).
const eventMoment = new Date('2026-12-02T08:30:00+08:00').getTime();
const countdownParts = {
  days: document.getElementById('countDays'), hours: document.getElementById('countHours'),
  minutes: document.getElementById('countMinutes'), seconds: document.getElementById('countSeconds')
};
const countdownNote = document.getElementById('countdownNote');
function updateCountdown(){
  const remaining = eventMoment - Date.now();
  if(remaining <= 0){
    Object.values(countdownParts).forEach(el=>{if(el)el.textContent='00'});
    if(countdownNote) countdownNote.textContent = remaining > -4*60*60*1000 ? 'Majlis sedang berlangsung. Selamat meraikan kejayaan!' : 'Terima kasih kerana menjadi sebahagian daripada kenangan SeGuBa 2026.';
    return;
  }
  const days=Math.floor(remaining/86400000), hours=Math.floor((remaining%86400000)/3600000), minutes=Math.floor((remaining%3600000)/60000), seconds=Math.floor((remaining%60000)/1000);
  [days,hours,minutes,seconds].forEach((v,i)=>{const el=Object.values(countdownParts)[i];if(el)el.textContent=String(v).padStart(2,'0')});
}
updateCountdown(); window.setInterval(updateCountdown,1000);

// Paparan graduan seperti tirai pentas yang dibuka apabila potret dipilih.
const theatre=document.getElementById('graduateTheatre');
const theatreImage=document.getElementById('theatreGraduateImage');
const theatreName=document.getElementById('theatreGraduateName');
const theatreAward=document.getElementById('theatreGraduateAward');
const theatreClose=document.getElementById('theatreClose');
let lastGraduateTrigger=null;
function openGraduateTheatre(card){
  const image=card.querySelector('img'); const name=card.querySelector('h4'); const detail=card.querySelector('span');
  if(!image||!name)return;
  lastGraduateTrigger=card;
  theatreImage.src=image.currentSrc||image.src; theatreImage.alt=image.alt;
  theatreName.textContent=name.textContent; theatreAward.textContent=detail?detail.textContent:'';
  theatre.classList.add('is-open'); theatre.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden';
  window.setTimeout(()=>theatreClose.focus(),80);
}
function closeGraduateTheatre(){
  theatre.classList.remove('is-open'); theatre.setAttribute('aria-hidden','true'); document.body.style.overflow='';
  if(lastGraduateTrigger)lastGraduateTrigger.focus();
}
document.querySelectorAll('.graduate-card').forEach(card=>{
  card.setAttribute('tabindex','0'); card.setAttribute('role','button');
  card.setAttribute('aria-label',`Buka potret graduan ${card.querySelector('h4')?.textContent||''}`);
  card.addEventListener('click',()=>openGraduateTheatre(card));
  card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openGraduateTheatre(card)}});
});
theatreClose.addEventListener('click',closeGraduateTheatre);
theatre.addEventListener('click',e=>{if(e.target===theatre)closeGraduateTheatre()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&theatre.classList.contains('is-open'))closeGraduateTheatre()});


// Butang terapung "Kembali ke atas": muncul selepas pengguna menatal dan
// membawa paparan semula ke bahagian paling atas dengan lancar.
const backToTopButton = document.getElementById('backToTop');
if (backToTopButton) {
  const syncBackToTop = () => {
    backToTopButton.classList.toggle('is-visible', window.scrollY > 320);
  };
  window.addEventListener('scroll', syncBackToTop, { passive: true });
  syncBackToTop();
  backToTopButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
}
