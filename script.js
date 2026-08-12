
const menuToggle=document.getElementById("menuToggle"),nav=document.getElementById("nav");
if(menuToggle){menuToggle.addEventListener("click",()=>{nav.classList.toggle("open");menuToggle.innerHTML=nav.classList.contains("open")?'<i class="fa-solid fa-xmark"></i>':'<i class="fa-solid fa-bars"></i>'})}
document.querySelectorAll(".nav a").forEach(a=>a.addEventListener("click",()=>{if(nav){nav.classList.remove("open");if(menuToggle)menuToggle.innerHTML='<i class="fa-solid fa-bars"></i>'}}));

const translations={
en:{home:"Home",about:"About",services:"Services",doctors:"Doctors",gallery:"Gallery",contact:"Contact",appointment:"Book Appointment",location:"Kabul, Afghanistan",hours:"Open Monday – Saturday",heroEyebrow:"Compassionate care. Modern medicine.",heroTitle:"Your Health.",heroTitle2:"Our Priority.",heroText:"Trusted medical care, experienced specialists, and a patient-first approach for you and your family.",book:"Book an Appointment",whatsapp:"WhatsApp Us",aboutLabel:"About Arghawan Clinic",aboutTitle:"Healthcare built around you.",servicesLabel:"What We Do",servicesTitle:"Our medical services.",doctorsLabel:"Our Specialists",doctorsTitle:"Meet our medical team.",galleryLabel:"Our Environment",galleryTitle:"A place for better care.",contactLabel:"Contact Us",contactTitle:"We are here to help.",appointmentTitle:"Book Your Appointment"},
fa:{home:"خانه",about:"درباره ما",services:"خدمات",doctors:"داکتران",gallery:"گالری",contact:"تماس",appointment:"گرفتن نوبت",location:"کابل، افغانستان",hours:"دوشنبه تا شنبه باز است",heroEyebrow:"مراقبت دلسوزانه. طبابت مدرن.",heroTitle:"سلامتی شما.",heroTitle2:"اولویت ماست.",heroText:"خدمات صحی قابل اعتماد، متخصصان باتجربه و مراقبت بر اساس نیازهای شما و خانواده‌تان.",book:"گرفتن نوبت",whatsapp:"واتساپ",aboutLabel:"درباره کلینیک ارغوان",aboutTitle:"مراقبت صحی برای شما.",servicesLabel:"خدمات ما",servicesTitle:"خدمات صحی ما.",doctorsLabel:"متخصصان ما",doctorsTitle:"تیم طبی ما.",galleryLabel:"محیط ما",galleryTitle:"محیطی برای مراقبت بهتر.",contactLabel:"تماس با ما",contactTitle:"ما اینجا هستیم تا کمک کنیم.",appointmentTitle:"گرفتن نوبت"},
ps:{home:"کور",about:"زموږ په اړه",services:"خدمتونه",doctors:"ډاکټران",gallery:"انځورونه",contact:"اړیکه",appointment:"د ملاقات وخت",location:"کابل، افغانستان",hours:"د دوشنبې څخه تر شنبې پورې خلاص",heroEyebrow:"مهربانه پاملرنه. عصري درملنه.",heroTitle:"ستاسو روغتیا.",heroTitle2:"زموږ لومړیتوب دی.",heroText:"باوري روغتیايي خدمتونه، تجربه لرونکي متخصصین او ستاسو او ستاسو د کورنۍ لپاره د ناروغ-محور پاملرنه.",book:"د ملاقات وخت",whatsapp:"واټس‌اپ",aboutLabel:"د ارغوان کلینیک په اړه",aboutTitle:"روغتیايي پاملرنه ستاسو لپاره.",servicesLabel:"زموږ خدمتونه",servicesTitle:"زموږ روغتیايي خدمتونه.",doctorsLabel:"زموږ متخصصین",doctorsTitle:"زموږ طبي ټیم.",galleryLabel:"زموږ چاپېریال",galleryTitle:"د غوره پاملرنې لپاره ځای.",contactLabel:"موږ سره اړیکه",contactTitle:"موږ ستاسو د مرستې لپاره دلته یو.",appointmentTitle:"د ملاقات وخت اخیستل"}
};

function setLanguage(lang){
  localStorage.setItem("arghawanLang",lang);
  const t=translations[lang]||translations.en;
  document.documentElement.lang=lang==="fa"?"fa":lang;
  document.body.classList.toggle("rtl",lang!=="en");
  document.querySelectorAll("[data-i18n]").forEach(el=>{const k=el.dataset.i18n;if(t[k])el.textContent=t[k]});
  document.querySelectorAll(".lang-btn").forEach(b=>b.classList.toggle("active",b.dataset.lang===lang));
}
document.querySelectorAll(".lang-btn").forEach(b=>b.addEventListener("click",()=>setLanguage(b.dataset.lang)));
setLanguage(localStorage.getItem("arghawanLang")||"en");

const form=document.getElementById("contactForm");
if(form)form.addEventListener("submit",e=>{e.preventDefault();alert("Thank you! Please contact us on WhatsApp to complete your request.");form.reset()});
const date=document.querySelector('input[name="Preferred Date"]');if(date)date.min=new Date().toISOString().split("T")[0];
