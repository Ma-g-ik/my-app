let translations={
ru:{tagline:"Твоя уютная мастерская вязания",welcome:"ДОБРО ПОЖАЛОВАТЬ",heroTitle:"Создавайте красоту петля за петлёй",heroText:"Ищите вдохновение, сохраняйте идеи и создавайте собственные проекты.",browse:"Смотреть модели",previewTitle:"Стартовая версия проекта",previewText:"Это устанавливаемая демо-версия. Регистрация, общая база схем и реальные покупки будут подключены на следующем этапе.",library:"БИБЛИОТЕКА",catalogTitle:"Идеи для вязания",all:"Все",needles:"Спицы",hook:"Крючок",yourStudio:"Ваша мастерская — в одном месте",bottomText:"В следующей версии появятся личные проекты, счётчик рядов, редактор схем и покупки премиум-инструкций.",footer:"Демо-версия",install:"Установить",free:"Бесплатная модель",premium:"Премиум — скоро",sweater:"Свитер базовый",sweaterDesc:"Простой проект для знакомства с вязанием спицами.",hat:"Шапка уютная",hatDesc:"Тёплая модель для начинающих.",bag:"Сумка из мотивов",bagDesc:"Идея для вязания крючком."},
de:{tagline:"Deine gemütliche Strickwerkstatt",welcome:"WILLKOMMEN",heroTitle:"Schaffe Schönes Masche für Masche",heroText:"Finde Inspiration, sammle Ideen und gestalte deine eigenen Projekte.",browse:"Modelle ansehen",previewTitle:"Erste Projektversion",previewText:"Dies ist eine installierbare Demo. Registrierung, gemeinsame Musterdatenbank und echte Käufe folgen im nächsten Schritt.",library:"BIBLIOTHEK",catalogTitle:"Strickideen",all:"Alle",needles:"Stricken",hook:"Häkeln",yourStudio:"Deine Werkstatt an einem Ort",bottomText:"Die nächste Version erhält persönliche Projekte, Reihenzähler, Mustereditor und Premium-Anleitungen.",footer:"Demo-Version",install:"Installieren",free:"Kostenloses Modell",premium:"Premium — demnächst",sweater:"Einfacher Pullover",sweaterDesc:"Ein einfaches Projekt für den Einstieg ins Stricken.",hat:"Gemütliche Mütze",hatDesc:"Ein warmes Modell für Anfänger.",bag:"Motivtasche",bagDesc:"Eine Idee zum Häkeln."},
en:{tagline:"Your cozy knitting studio",welcome:"WELCOME",heroTitle:"Create beauty, one stitch at a time",heroText:"Find inspiration, save ideas, and create your own projects.",browse:"Explore patterns",previewTitle:"Project starter version",previewText:"This is an installable demo. Accounts, a shared pattern library, and real purchases will be added in the next stage.",library:"LIBRARY",catalogTitle:"Knitting inspiration",all:"All",needles:"Knitting",hook:"Crochet",yourStudio:"Your creative studio in one place",bottomText:"The next version will add personal projects, a row counter, a pattern editor, and premium pattern purchases.",footer:"Demo version",install:"Install",free:"Free model",premium:"Premium — coming soon",sweater:"Basic sweater",sweaterDesc:"A simple project to get started with knitting.",hat:"Cozy hat",hatDesc:"A warm beginner-friendly pattern.",bag:"Motif bag",bagDesc:"A crochet project idea."}
};
let patterns=[];
let lang="ru",filter="all",installPrompt=null;
const $=s=>document.querySelector(s);
function render(){

  const t=translations[lang];
  document.documentElement.lang=lang;

  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const k=el.dataset.i18n;
    if(t[k]) el.textContent=t[k];
  });

  $("#cards").innerHTML=patterns
    .filter(p=>filter==="all"||p.kind===filter)
    .map(p=>`
      <article class="card">
        <div class="card-art">
          ${p.image_url
            ? `<img src="${p.image_url}" alt="">`
            : (p.emoji||"🧶")}
        </div>
        <div class="card-body">
          <h3>${p.title}</h3>
          <span class="pill">${p.kind==="knit"?t.needles:t.hook}</span>
          <p>${p.desc||""}</p>
          <span class="pill">${p.paid?t.premium:t.free}</span>
        </div>
      </article>
    `).join("");
}

$("#lang").addEventListener("change",e=>{lang=e.target.value;render()});
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{filter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));render()}));
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;$("#install").hidden=false});
$("#install").addEventListener("click",async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;$("#install").hidden=true});
$("#year").textContent=new Date().getFullYear();
render();
loadPatterns();
async function loadPatterns(){
  if(!window.supabaseClient) return;

  const {data,error}=await window.supabaseClient
    .from("patterns")
    .select("id,title,description,category,image_url,price")
    .eq("is_published",true)
    .order("created_at",{ascending:false});

  if(error){
    console.error("Ошибка загрузки схем:",error);
    return;
  }

  patterns=data.map(p=>({
    id:p.id,
    kind:p.category,
    title:p.title,
    desc:p.description||"",
    emoji:p.category==="crochet"?"🧶":"🧵",
    paid:Number(p.price)>0,
    image_url:p.image_url
  }));

  render();
}

async function loadPatterns(){
  if(!window.supabaseClient) return;

  const {data,error}=await window.supabaseClient
    .from("patterns")
    .select("id,title,description,category,image_url,price")
    .eq("is_published",true)
    .order("created_at",{ascending:false});

  if(error){
    console.error("Ошибка загрузки схем:",error);
    return;
  }

  patterns=data.map(p=>({
    id:p.id,
    kind:p.category,
    title:p.title,
    desc:p.description||"",
    emoji:p.category==="crochet"?"🧶":"🧵",
    paid:Number(p.price)>0,
    image_url:p.image_url
  }));

  render();
}
loadPatterns();
 async function loadPatterns(){
  if(!window.supabaseClient) return;

  const {data,error}=await window.supabaseClient
    .from("patterns")
    .select("id,title,description,category,image_url,price")
    .eq("is_published",true)
    .order("created_at",{ascending:false});

  if(error){
    console.error("Ошибка загрузки схем:",error);
    return;
  }

  patterns=data.map(p=>({
    id:p.id,
    kind:p.category,
    title:p.title,
    desc:p.description||"",
    emoji:p.category==="crochet"?"🧶":"🧵",
    paid:Number(p.price)>0,
    image_url:p.image_url
  }));

  render();
}

loadPatterns();
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));}
