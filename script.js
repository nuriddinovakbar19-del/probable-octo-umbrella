const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

const translations = {
  uz:{navHome:"Bosh sahifa",navJobs:"Vakansiyalar",navCategories:"Kasblar",navHow:"Qanday ishlaydi?",postJob:"Vakansiya joylash",heroTitle:"O‘zingizga mos <span>ishni toping.</span>",heroText:"O‘zbekiston bo‘ylab turli kasblar, kompaniyalar va imkoniyatlarni bitta qulay platformada toping.",jobsCount:"ta vakansiya",cities:"ta shahar",free:"bepul qidiruv",liveJobs:"Yangi vakansiyalar",searchLabel:"Nimani qidiryapsiz?",searchPlaceholder:"Kasb, lavozim yoki kompaniya...",locationLabel:"Joylashuv",allLocations:"Barcha joylar",typeLabel:"Ish turi",allTypes:"Barchasi",fullTime:"To‘liq stavka",partTime:"Yarim stavka",remote:"Masofaviy",intern:"Stajirovka",search:"Qidirish",popularCategories:"Mashhur yo‘nalishlar",viewAll:"Barchasini ko‘rish →",latestJobs:"So‘nggi vakansiyalar",nothingFound:"Hech narsa topilmadi",tryAgain:"Qidiruv yoki filtrlarni o‘zgartirib ko‘ring.",howTitle:"Ish topish juda oson",step1Title:"Qidiring",step1Text:"Kasbingiz va shaharingizni tanlab mos vakansiyalarni toping.",step2Title:"Ariza yuboring",step2Text:"Rezyume va aloqa ma’lumotlaringiz bilan murojaat qiling.",step3Title:"Ishni boshlang",step3Text:"Ish beruvchi bilan bog‘laning va yangi karyerangizni boshlang.",footerText:"O‘zbekiston uchun zamonaviy ish topish platformasi.",footerFor:"Foydalanuvchilar uchun",footerCompany:"Kompaniya",contact:"Aloqa",postTitle:"Vakansiya joylash",postText:"Demo sifatida vakansiya ma’lumotlarini kiriting. Ma’lumot brauzeringizda saqlanadi.",positionPlaceholder:"Lavozim",companyPlaceholder:"Kompaniya",cityPlaceholder:"Shahar",salaryPlaceholder:"Maosh",descriptionPlaceholder:"Ish haqida qisqacha...",publish:"Joylash"},
  ru:{navHome:"Главная",navJobs:"Вакансии",navCategories:"Профессии",navHow:"Как это работает?",postJob:"Разместить вакансию",heroTitle:"Найдите <span>свою работу.</span>",heroText:"Находите вакансии, компании и возможности по всему Узбекистану на одной удобной платформе.",jobsCount:"вакансий",cities:"городов",free:"бесплатный поиск",liveJobs:"Новые вакансии",searchLabel:"Что вы ищете?",searchPlaceholder:"Профессия, должность или компания...",locationLabel:"Местоположение",allLocations:"Все города",typeLabel:"Тип работы",allTypes:"Все",fullTime:"Полная занятость",partTime:"Частичная занятость",remote:"Удалённая",intern:"Стажировка",search:"Поиск",popularCategories:"Популярные направления",viewAll:"Смотреть все →",latestJobs:"Последние вакансии",nothingFound:"Ничего не найдено",tryAgain:"Измените поиск или фильтры.",howTitle:"Найти работу легко",step1Title:"Ищите",step1Text:"Выберите профессию и город, чтобы найти подходящие вакансии.",step2Title:"Откликнитесь",step2Text:"Отправьте резюме и контактные данные работодателю.",step3Title:"Начните работу",step3Text:"Свяжитесь с работодателем и начните новую карьеру.",footerText:"Современная платформа поиска работы для Узбекистана.",footerFor:"Для пользователей",footerCompany:"Компания",contact:"Контакты",postTitle:"Разместить вакансию",postText:"Введите данные вакансии. В демо-версии они сохраняются в браузере.",positionPlaceholder:"Должность",companyPlaceholder:"Компания",cityPlaceholder:"Город",salaryPlaceholder:"Зарплата",descriptionPlaceholder:"Кратко о работе...",publish:"Опубликовать"},
  en:{navHome:"Home",navJobs:"Jobs",navCategories:"Careers",navHow:"How it works?",postJob:"Post a job",heroTitle:"Find the <span>right job.</span>",heroText:"Discover jobs, companies and career opportunities across Uzbekistan in one modern platform.",jobsCount:"jobs",cities:"cities",free:"free search",liveJobs:"New vacancies",searchLabel:"What are you looking for?",searchPlaceholder:"Profession, position or company...",locationLabel:"Location",allLocations:"All locations",typeLabel:"Job type",allTypes:"All",fullTime:"Full-time",partTime:"Part-time",remote:"Remote",intern:"Internship",search:"Search",popularCategories:"Popular categories",viewAll:"View all →",latestJobs:"Latest vacancies",nothingFound:"Nothing found",tryAgain:"Try changing your search or filters.",howTitle:"Finding a job is easy",step1Title:"Search",step1Text:"Choose your profession and city to find matching jobs.",step2Title:"Apply",step2Text:"Send your CV and contact details to the employer.",step3Title:"Start working",step3Text:"Connect with the employer and start your new career.",footerText:"A modern job platform built for Uzbekistan.",footerFor:"For users",footerCompany:"Company",contact:"Contact",postTitle:"Post a job",postText:"Enter vacancy details. In this demo, data is stored in your browser.",positionPlaceholder:"Position",companyPlaceholder:"Company",cityPlaceholder:"City",salaryPlaceholder:"Salary",descriptionPlaceholder:"Brief job description...",publish:"Publish"}
};

const categories = [
  ["💻","IT & Dasturlash","IT"],["📣","Marketing","Marketing"],["📚","Ta’lim","Education"],["🏥","Tibbiyot","Healthcare"],["🚚","Logistika","Logistics"],["🔧","Texnik kasblar","Technical"],["💼","Moliya","Finance"],["🎨","Dizayn","Design"],["🍽️","Xizmat ko‘rsatish","Service"],["🏗️","Qurilish","Construction"],["🛒","Savdo","Sales"],["🌐","Boshqa","Other"]
];

let jobs = [
 {id:1,title:"Frontend Developer",company:"TechUz",location:"Toshkent",salary:"$800–1,500",type:"full",category:"IT",icon:"IT",color:"blue",desc:"React, JavaScript va zamonaviy frontend texnologiyalari bilan ishlash."},
 {id:2,title:"SMM Manager",company:"MediaPro",location:"Toshkent",salary:"6–10 mln so‘m",type:"full",category:"Marketing",icon:"MP",color:"green",desc:"Instagram, Telegram va TikTok uchun kreativ kontent va strategiya."},
 {id:3,title:"English Teacher",company:"Edu Center",location:"Samarqand",salary:"6–12 mln so‘m",type:"part",category:"Education",icon:"ED",color:"orange",desc:"Ingliz tili darslarini olib borish va o‘quvchilar bilan ishlash."},
 {id:4,title:"Graphic Designer",company:"Creative Lab",location:"Toshkent",salary:"7–14 mln so‘m",type:"remote",category:"Design",icon:"CL",color:"blue",desc:"Banner, social media va brend materiallarini yaratish."},
 {id:5,title:"Sales Manager",company:"MarketPro",location:"Buxoro",salary:"5–15 mln so‘m",type:"full",category:"Sales",icon:"MK",color:"green",desc:"Mijozlar bilan ishlash, savdo rejasini bajarish va yangi mijoz topish."},
 {id:6,title:"Python Developer",company:"Digital Group",location:"Toshkent",salary:"$1,000–2,000",type:"remote",category:"IT",icon:"DG",color:"orange",desc:"Python/Django loyihalarini ishlab chiqish va qo‘llab-quvvatlash."},
 {id:7,title:"Buxgalter",company:"Finance Plus",location:"Andijon",salary:"7–11 mln so‘m",type:"full",category:"Finance",icon:"FP",color:"green",desc:"Hisob-kitob, hujjatlar va moliyaviy hisobotlarni yuritish."},
 {id:8,title:"Elektrik",company:"BuildPro",location:"Namangan",salary:"6–10 mln so‘m",type:"full",category:"Technical",icon:"BP",color:"orange",desc:"Elektr tizimlarini o‘rnatish, tekshirish va ta’mirlash."},
 {id:9,title:"Call Center Operator",company:"SupportUZ",location:"Farg‘ona",salary:"4–7 mln so‘m",type:"part",category:"Service",icon:"SU",color:"blue",desc:"Telefon orqali mijozlarga xizmat ko‘rsatish."},
 {id:10,title:"Logistics Coordinator",company:"TransAsia",location:"Toshkent",salary:"8–13 mln so‘m",type:"full",category:"Logistics",icon:"TA",color:"green",desc:"Yetkazib berish jarayonlarini muvofiqlashtirish va hujjatlar."},
 {id:11,title:"UI/UX Designer",company:"PixelHouse",location:"Toshkent",salary:"$700–1,400",type:"remote",category:"Design",icon:"PH",color:"orange",desc:"Web va mobil mahsulotlar uchun foydalanuvchi tajribasi dizayni."},
 {id:12,title:"Stajyor Developer",company:"StartUp UZ",location:"Jizzax",salary:"3–5 mln so‘m",type:"intern",category:"IT",icon:"SU",color:"blue",desc:"Dasturlash bo‘yicha tajriba orttirish va mentor bilan ishlash."}
];

const saved = JSON.parse(localStorage.getItem("uzjob_custom_jobs") || "[]");
jobs = saved.concat(jobs);

function t(key){return translations[$("#language").value][key] || translations.uz[key] || key}
function applyLang(){
  const lang=$("#language").value;
  document.documentElement.lang=lang;
  $$("[data-i18n]").forEach(el=>{
    const key=el.dataset.i18n;
    if(translations[lang][key]!==undefined) el.innerHTML=translations[lang][key];
  });
  $$("[data-i18n-placeholder]").forEach(el=>{
    const key=el.dataset.i18nPlaceholder;
    if(translations[lang][key]!==undefined) el.placeholder=translations[lang][key];
  });
  renderCategories();
  renderJobs();
}
function renderCategories(){
  $("#categoriesGrid").innerHTML=categories.map(([emoji,name,key])=>`<div class="category" data-cat="${key}"><div class="emoji">${emoji}</div><b>${name}</b></div>`).join("");
  $$(".category").forEach(c=>c.onclick=()=>{ $("#searchInput").value=""; filterJobs(c.dataset.cat); document.querySelector("#jobs").scrollIntoView();});
}
function getFiltered(){
  const q=$("#searchInput").value.trim().toLowerCase();
  const loc=$("#locationFilter").value;
  const type=$("#typeFilter").value;
  return jobs.filter(j=>(!q || `${j.title} ${j.company} ${j.location} ${j.category} ${j.desc}`.toLowerCase().includes(q)) && (!loc||j.location===loc) && (!type||j.type===type));
}
function filterJobs(cat){
  const arr=jobs.filter(j=>j.category===cat);
  renderJobArray(arr);
}
function renderJobs(){renderJobArray(getFiltered())}
function renderJobArray(arr){
  $("#jobCount").textContent=jobs.length;
  $("#resultInfo").textContent=`${arr.length} ${t("jobsCount")}`;
  $("#emptyState").classList.toggle("hidden",arr.length!==0);
  $("#jobsGrid").innerHTML=arr.map(j=>`
    <article class="job">
      <div class="job-top"><div class="company-icon ${j.color||"blue"}">${escapeHtml(j.icon||"UZ")}</div><div><h3>${escapeHtml(j.title)}</h3><div class="job-company">${escapeHtml(j.company)} • ${escapeHtml(j.location)}</div></div></div>
      <p class="job-desc">${escapeHtml(j.desc)}</p>
      <div class="tags"><span class="tag">${typeName(j.type)}</span><span class="tag">${escapeHtml(j.location)}</span><span class="tag">${escapeHtml(j.category)}</span></div>
      <div class="salary">${escapeHtml(j.salary)}</div>
      <div class="job-footer"><small>UZJOB</small><button class="btn primary apply" onclick="openJob(${j.id})">${t("search")==="Search"?"View":"Ko‘rish"}</button></div>
    </article>`).join("");
}
function typeName(type){
  return ({full:t("fullTime"),part:t("partTime"),remote:t("remote"),intern:t("intern")})[type]||type;
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]))}
function openJob(id){
  const j=jobs.find(x=>x.id===id); if(!j)return;
  $("#modalContent").innerHTML=`<div class="detail-head"><div class="company-icon blue">${escapeHtml(j.icon||"UZ")}</div><div><h2>${escapeHtml(j.title)}</h2><div class="detail-meta">${escapeHtml(j.company)} • ${escapeHtml(j.location)}</div></div></div>
  <div class="tags"><span class="tag">${typeName(j.type)}</span><span class="tag">${escapeHtml(j.category)}</span></div>
  <div class="detail-section"><h4>${t("salaryPlaceholder")}</h4><p>${escapeHtml(j.salary)}</p></div>
  <div class="detail-section"><h4>${t("descriptionPlaceholder")}</h4><p>${escapeHtml(j.desc)}</p></div>
  <div class="detail-section"><button class="btn primary" onclick="alert('Demo: arizangiz ish beruvchiga yuborildi!')">${t("publish")==="Publish"?"Apply":"Ariza yuborish"}</button></div>`;
  $("#jobModal").classList.remove("hidden");
}
function closeModals(){$$(".modal").forEach(m=>m.classList.add("hidden"))}

$("#searchBtn").onclick=renderJobs;
$("#searchInput").addEventListener("input",renderJobs);
$("#locationFilter").onchange=renderJobs;
$("#typeFilter").onchange=renderJobs;
$("#language").onchange=applyLang;
$("#themeToggle").onclick=()=>{document.documentElement.classList.toggle("dark");localStorage.setItem("uzjob_theme",document.documentElement.classList.contains("dark")?"dark":"light");$("#themeToggle").textContent=document.documentElement.classList.contains("dark")?"☀":"☾"};
if(localStorage.getItem("uzjob_theme")==="dark"){document.documentElement.classList.add("dark");$("#themeToggle").textContent="☀"}

$("#postJobBtn").onclick=()=>$("#postModal").classList.remove("hidden");
$$("[data-close]").forEach(x=>x.onclick=closeModals);
$$(".modal").forEach(m=>m.addEventListener("click",e=>{if(e.target===m)closeModals()}));
$("#contactBtn").onclick=e=>{e.preventDefault();alert("Demo aloqa: info@uzjob.local")};

$("#postForm").onsubmit=e=>{
  e.preventDefault();
  const f=new FormData(e.target);
  const j={id:Date.now(),title:f.get("title"),company:f.get("company"),location:f.get("location"),salary:f.get("salary"),type:f.get("type"),category:"Other",icon:"UZ",color:"blue",desc:f.get("description")};
  const custom=JSON.parse(localStorage.getItem("uzjob_custom_jobs")||"[]"); custom.unshift(j); localStorage.setItem("uzjob_custom_jobs",JSON.stringify(custom));
  jobs.unshift(j); e.target.reset(); closeModals(); renderJobs(); alert("Vakansiya muvaffaqiyatli joylandi!");
};
applyLang();
