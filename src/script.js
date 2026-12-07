(() => {
const WA="989122092851";
const IM=window.IM||{}; const R=s=>s&&s.startsWith("im:")?IM[s.slice(3)]:s;
document.querySelectorAll("[data-im]").forEach(el=>{const u=IM[el.dataset.im]; if(el.tagName==="IMG") el.src=u; else el.style.backgroundImage=`url(${u})`;});
{{ARTICLES}}
let lang="fa";
const IMG={in1:"{{57}}",in2:"{{18}}",in3:"{{52}}",on1:"{{60}}",on2:"{{55}}",on3:"{{27}}"};

const EN={
 brand:"YogaChitta", brandSub:"Hatha yoga with Mahdie",
 nAbout:"About Mahdie", nClasses:"Classes", nNature:"Yoga outdoors", nCourses:"Practice at home", nJournal:"Journal",
 cReserve:"Book a session",
 ch1:"Inhale", ch2:"Roots", ch3:"Flow", ch4:"Earth & water", ch5:"Exhale", ch6:"Silence",
 hKicker:"Hatha yoga with Mahdie: group, private and online classes",
 hTitle:"A quiet conversation with a body you haven’t listened to in a while.",
 hSub:"There is no hurry here. Each inhale brings you a little more present, each exhale a little lighter.",
 hCta1:"Book on WhatsApp", hCta2:"Find my class",
 t1:"5,000+ followers on Instagram", t2:"Private and group classes",
 noteN:"Breathe", noteS:"Every session begins with one deep breath and ends in silence.",
 calmHint:"Stay still for a moment and the waves will settle",
 mQuote:"Calm is not the result of practice; it is a state of understanding.", mCite:"Mahdie",
 cap1:"Before we begin", cap1s:"A moment of silence", cap2:"In the mountains",
 aTitle:"Hi, I’m Mahdie.",
 aP1:"I studied electrical engineering, and I teach yoga with the same care: every movement has a reason, every breath a place in the practice.",
 aP2:"My roots are in Gilan, under the wooden talar of my grandmother’s house, among trees and rain. Nature taught me that calm can’t be built; you can only make room for it.",
 aP3:"In class we work toward a more flexible body, but above all, toward hearing the body again.",
 sign:"Mahdie",
 f1b:"Hatha yoga", f1s:"The root of my teaching", f2b:"Private and group", f2s:"In person and online", f3b:"Yoga workshop in Goa", f3s:"India", f4b:"Instructional videos", f4s:"For the Ananda institute",
 cKicker:"Classes", cTitle:"A class in rhythm with your life", cLead:"Each class is a quiet path. Choose one and press book; your WhatsApp message is ready.",
 tabIn:"In person", tabOn:"Online",
 cNote:"Single sessions and monthly plans are available. We set the day and time together on WhatsApp.",
 kTitle:"Before we start, let’s talk a little",
 w1t:"Specialist consultation", w1d:"If your body aches, your sleep is restless, or you want to return after an injury, let’s talk it through.", w1a:"Request a consultation",
 w2t:"Pre-enrolment advice", w2d:"Not sure which class is yours? Before you decide, just ask.", w2a:"Ask on WhatsApp",
 fT:"Where do I begin?", fS:"Three gentle questions, under a minute.",
 q1:"How familiar are you with yoga?", q1a:"I’ve never practised", q1b:"I’ve been to a few classes", q1c:"I practise regularly",
 q2:"What does your body want most today?", q2a:"Release from a tight back and neck", q2b:"Calm, better sleep, a quieter mind", q2c:"Strength, balance, a deeper practice",
 q3:"Where do you breathe most easily?", q3a:"In class, among others", q3b:"At home, in a live online class", q3c:"Whenever I like, with videos",
 fSend:"Send my result on WhatsApp", fAgain:"Start over",
 nKicker:"Yoga outdoors", nTitle:"Earth below, sky above", nLead:"Wherever the mat is unrolled, that is the class. These are moments of practice in the heart of nature.",
 p1:"Under the talar", p1s:"Grandmother’s house, Gilan", p2:"Dancer’s pose", p2s:"Shahsavar", p3:"Group practice", p3s:"Gilan", p4:"Inverted, by the water", p4s:"Saghalaksar Dam", p5:"Crow, on the grass", p5s:"Gilan", p6:"Sunset meditation", p6s:"By the sea", p7:"Balance in the garden", p7s:"Spring", p8:"Evening practice", p8s:"Saghalaksar Dam",
 bStart:"Start", aP0:"To me, yoga means coming home: to a body that walks with us every day, and that we rarely stop to hear.", aP1:"I studied electrical engineering, and perhaps that is why I teach with care and patience: every movement has a reason, every breath a place in the practice. I stand beside you so you understand a pose, not just perform it.", aP2:"My roots are in Gilan, under the wooden talar of my grandmother’s house, in the smell of rain and wet leaves. Nature taught me that calm can’t be built; you can only make room for it.", aP3:"On the mat, without hurry and without comparison, we begin from wherever you are today, and move forward together, one breath at a time.", bsK1:"Teaching style", bsName:"Hatha yoga", bsDesc:"Slow movement, precise alignment and conscious breath, with a corrective, therapeutic eye for today’s bodies.", bsT1:"Pranayama", bsT2:"Corrective yoga", bsT3:"Meditation", bsK2:"Class formats", bf1:"Group", bf1s:"In person", bf2:"Private", bf2s:"One-to-one", bf3:"Online", bf3s:"Live, from home", bf4:"Offline", bf4s:"Video, anytime", bq1:"Some summits we don’t climb to conquer;", bq2:"we climb to remember our own greatness.", enCtaT:"Ready to begin?", enCtaP:"The first step is just a short message; it is ready for you.", enCta:"Sign up on WhatsApp", ySoon:"Soon", footTag:"Hatha yoga with Mahdie, for a body you are learning to hear again.", skip:"Skip to main content", hsHint:"Swipe to see more", bKicker:"Breathwork", bT:"Right now, take a few breaths with me", bP:"Choose a technique, sit tall and let your shoulders drop. The circle guides your rhythm.", phIn:"In", phInS:"4 seconds, through the nose", phHold:"Hold", phHoldS:"4 seconds, softly", phOut:"Out", phOutS:"6 seconds, slowly", enT:"From your first message to your first breath on the mat, in three calm steps", enP:"Nothing complicated; whenever you are ready, the sessions are waiting.", s1t:"WhatsApp or phone", s2t:"Under a minute", s3t:"A journey inward", ySub:"Notify me when it’s out", yFree:"Free", yCh:"Yoga Chitta", cap1:"Mount Damavand, the roof of Iran", cap2:"Sabalan, August 2026",
 oTitle:"Practice at home, whenever you like", oLead:"Recorded sessions with calm, careful guidance on every posture, for days when all you have is a quiet corner.",
 k1l:"Beginner", k1t:"Gentle start", k1a:"Short 30–45 minute sessions", k1b:"Foundations of Hatha movement and breath", k1c:"All you need is a mat and a little silence",
 k2l:"Advanced", k2t:"Between strength and surrender", k2a:"60-minute sessions", k2b:"Backbends, balance and inversions, unhurried", k2c:"For those for whom practice is a habit",
 soon:"Coming soon", notify:"Notify me",
 s1:"A call and a short chat", s1d:"Tell me about your body, how these days feel and what you are looking for.", s2:"Sign up", s2d:"We choose the right class together and you reserve your place.", s3:"Begin class", s3d:"You sit on the mat and step into the world within you.",
 yT:"Free sessions on YouTube", yP:"Free sessions are on their way; soon you can hear the voice of the class before you begin.",
 y1:"Hatha yoga to begin", y2:"Opening shoulders and spine", y3:"Breath and relaxation",
 jKicker:"Journal", jTitle:"A library for slow reading", jLead:"More than forty pieces on seven shelves, from breathing techniques to research, in Persian and English.",
 j1c:"Getting started", j1t:"What is Hatha yoga, and why is it the gentlest way to begin?", j1m:"6 min read",
 j2c:"Self practice", j2t:"How to build a steady, quiet practice at home", j2m:"5 min read",
 j3c:"Breath", j3t:"Three simple breaths for busy days", j3m:"4 min read",
 qTitle:"Before your first session",
 fq1:"I’m not flexible at all. Can I start?", fa1:"Of course. Flexibility is a result of yoga, not a requirement. We begin exactly where your body is today.",
 fq2:"What do I need for class?", fa2:"A mat, comfortable clothes and a little water. Online, a quiet corner the size of a mat is enough.",
 fq3:"How do online classes work?", fa3:"Classes are live, and the link arrives on WhatsApp before each session. We adjust your postures together as we practise.",
 fq4:"When are the outdoor classes?", fa4:"We follow the seasons. Each gathering is announced on the Telegram channel and Instagram.",
 eT:"Your place on the mat is ready.", eP:"Whenever you’re ready, one message is enough. We’ll take the rest together, one breath at a time.",
 eC1:"Message on WhatsApp", eC2:"Telegram channel", eC3:"Instagram",
 allPosts:"Enter the library", latestT:"Latest writing", backHome:"Back to home", backBlog:"All posts", bTitle:"Writing to read slowly", bLead:"On practice, breath, nature and life on the mat, in Persian and English.",
 byline:"By Mahdie, Yoga Chitta", srcT:"Inspired by, and further reading", srcNote:"This piece was written by Yoga Chitta, inspired by the article above; the original text and images belong to their source.",
 pCtaN:"Let’s keep practising together", pCtaP:"If this piece spoke to you, arrange an introductory session on WhatsApp.", share:"Send to a friend", relT:"More to read",
 namaste:"Namaste",
 hTitle:"A quiet conversation with a body you haven’t <em>listened to in a while.</em>",
 m1b:"5,000+", m1s:"followers on Instagram", m2b:"49", m2s:"pieces in the library", m3b:"2", m3s:"languages, Persian and English",
 aKick:"About Mahdie", aTitle:"Hi, I’m Mahdie.", st1b:"Hatha", st1s:"The root of my teaching", st2b:"2 formats", st2s:"Private and group classes",
 bq:"Some summits we don’t climb to conquer; we climb to remember our own greatness.", bqs:"Mahdie, on the summit of Damavand", f2b:"In person and online", f2s:"Tehran, Gilan and anywhere", f3b:"Goa workshop", f5b:"Yoga outdoors", f5s:"Seasonal gatherings",
 kKick:"Consultation", kLead:"Two ways to start the conversation; choose whichever feels easier. Messages are ready, just send.",
 w1tag:"For a body that needs care", w1c1:"Back and neck pain", w1c2:"Sleeplessness and stress", w1c3:"After an injury", w1c4:"Pregnancy", w1a:"Request a consultation", call:"Call",
 w2tag:"For the right choice", w2c1:"Choosing a class", w2c2:"What’s my level?", w2c3:"In person or online", w2a:"Ask on WhatsApp",
 ws1:"Send a message", ws2:"We talk it through", ws3:"Start the right class", qKick:"Questions", p7:"Between mountain and water", p7s:"Mountains", nTitle:"Earth below, sky above", copy:"© 2026 Yoga Chitta", waF:"Book a class"
};

const CLASSES={
 inperson:[
  {img:"in1",fa:["هاتا یوگای گروهی","حرکت آهسته، تنفس آگاهانه و آرام‌سازی پایانی؛ تا بدن دوباره زبان باز کند.","تهران، میرداماد","مبتدی تا متوسط"],en:["Group Hatha yoga","Slow movement, conscious breath and a closing relaxation, so the body can speak again.","Tehran, Mirdamad","Beginner to intermediate"]},
  {img:"in2",fa:["یوگا در طبیعت","تمرین زیر آسمان، کنار آب و زیر تلار؛ جایی که نفس خودش عمیق‌تر می‌شود.","گیلان، فصلی","همه‌ی سطوح"],en:["Yoga outdoors","Practice under open sky, by the water and beneath the talar, where breath deepens on its own.","Gilan, seasonal","All levels"]},
  {img:"in3",fa:["جلسه‌ی خصوصی","یک مسیر شخصی، هم‌قدم با بدن، سن و هدف تو.","با هماهنگی","همه‌ی سطوح"],en:["Private session","A personal path that keeps pace with your body, age and intention.","By arrangement","All levels"]}
 ],
 online:[
  {img:"on1",fa:["کلاس گروهی آنلاین","همان آرامشِ کلاس، در گوشه‌ای از خانه‌ی خودت.","آنلاین، زنده","مبتدی تا متوسط"],en:["Live group class","The same calm of the studio, in a corner of your own home.","Online, live","Beginner to intermediate"]},
  {img:"on2",fa:["جلسه‌ی خصوصی آنلاین","اصلاح دقیق حرکت‌ها، قدم‌به‌قدم و بی‌عجله.","با هماهنگی","همه‌ی سطوح"],en:["Private online session","Precise posture guidance, step by step, without hurry.","By arrangement","All levels"]},
  {img:"on3",fa:["تنفس و مدیتیشن","پرانایاما و آرام‌سازی، برای ذهنی که زیاد فکر می‌کند.","آنلاین، زنده","همه‌ی سطوح"],en:["Breath and meditation","Pranayama and relaxation for a mind that thinks too much.","Online, live","All levels"]}
 ]
};

const MSG={
 fa:{general:"سلام مهدیه جان، از سایت یوگا چیتّا پیام می‌دهم. می‌خواستم برای کلاس یوگا وقت رزرو کنم.",
     pro:"سلام، برای مشاوره‌ی تخصصی یوگا پیام می‌دهم.",
     pre:"سلام، قبل از ثبت‌نام می‌خواستم بپرسم از کدام کلاس شروع کنم.",
     nb:"سلام، لطفاً وقتی دوره‌ی «شروع آرام» منتشر شد خبرم کنید.",
     na:"سلام، لطفاً وقتی دوره‌ی «میان قدرت و تسلیم» منتشر شد خبرم کنید.",
     enroll:"سلام مهدیه جان، می‌خواهم برای کلاس یوگا ثبت‌نام کنم. اول یک گپ کوتاه داشته باشیم؟",
     yt:"سلام، لطفاً وقتی جلسه‌های رایگان یوتیوب منتشر شد خبرم کنید.",
     cls:(n,m)=>`سلام، برای کلاس «${n}» (${m}) می‌خواستم وقت رزرو کنم.`},
 en:{general:"Hi Mahdie, I'm writing from the Yoga Chitta website. I'd like to book a yoga class.",
     pro:"Hi, I'd like a specialist yoga consultation.",
     pre:"Hi, before enrolling I'd like to ask which class to start with.",
     nb:"Hi, please let me know when the 'Gentle start' course is released.",
     na:"Hi, please let me know when the 'Between strength and surrender' course is released.",
     enroll:"Hi Mahdie, I'd like to sign up for a yoga class. Could we have a short chat first?",
     yt:"Hi, please let me know when the free YouTube sessions are released.",
     cls:(n,m)=>`Hi, I'd like to book the "${n}" class (${m}).`}
};
const wa=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const setWa=()=>document.querySelectorAll("[data-wa]").forEach(a=>a.href=wa(MSG[lang][a.dataset.wa]));

function applyLang(){
  const h=document.documentElement; h.lang=lang; h.dir=lang==="fa"?"rtl":"ltr";
  document.querySelectorAll("[data-i]").forEach(el=>{
    if(el.dataset.fa===undefined) el.dataset.fa=el.innerHTML;
    el.innerHTML = lang==="en" ? (EN[el.dataset.i] ?? el.dataset.fa) : el.dataset.fa;
  });
  const lb=document.getElementById("langBtn"); lb.textContent=lang==="fa"?"EN":"فا"; lb.setAttribute("aria-label",lang==="fa"?"Switch to English":"تغییر به فارسی"); if(typeof themeUI==="function"&&window.__themeReady) themeUI();
  document.title=lang==="fa"?"یوگا چیتّا | یوگای هاتا با مهدیه":"Yoga Chitta | Hatha yoga with Mahdie";
  setWa(); renderClasses(false); fxRender(); bBuild();
  renderHomeJournal(); if(!blogEl.hidden){ lastHash=""; route(); }
  afterLang();
}
document.getElementById("langBtn").addEventListener("click",()=>{lang=lang==="fa"?"en":"fa";applyLang();});
/* theme */
const themeBtn=document.getElementById("themeBtn"), metaTheme=document.getElementById("metaTheme");
const isDark=()=>document.documentElement.getAttribute("data-theme")==="dark";
function themeUI(){const d=isDark();themeBtn.setAttribute("aria-pressed",d);
  themeBtn.setAttribute("aria-label",lang==="fa"?(d?"حالت روشن":"حالت تیره"):(d?"Light mode":"Dark mode"));
  themeBtn.title=themeBtn.getAttribute("aria-label"); if(metaTheme) metaTheme.content=d?"#191A14":"#EDE5D7";}
function setTheme(t,save){const h=document.documentElement;h.classList.add("theming");h.setAttribute("data-theme",t);themeUI();
  if(save){try{sessionStorage.setItem("yc-theme",t)}catch(e){}}setTimeout(()=>h.classList.remove("theming"),600);}
themeBtn.addEventListener("click",()=>setTheme(isDark()?"light":"dark",true));
themeUI(); window.__themeReady=true;

/* classes */
let mode="inperson"; const list=document.getElementById("classList");
function renderClasses(anim=true){
  const L=lang, mName=L==="fa"?(mode==="inperson"?"حضوری":"آنلاین"):(mode==="inperson"?"in person":"online");
  list.innerHTML=CLASSES[mode].map(c=>{const [n,d,p,lv]=c[L];return `<li class="class-card">
    <div class="frame"><img src="${R(IMG[c.img])}" alt="" loading="lazy"><h3>${n}</h3></div>
    <div class="body"><p class="desc">${d}</p>
    <dl><div><dt>${L==="fa"?"کجا":"Where"}</dt><dd>${p}</dd></div><div><dt>${L==="fa"?"سطح":"Level"}</dt><dd>${lv}</dd></div></dl>
    <a class="btn btn-wa" href="${wa(MSG[L].cls(n,mName))}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-wa"/></svg>${L==="fa"?"رزرو کلاس":"Book this class"}</a></div></li>`}).join("");
  if(anim){list.classList.remove("swap");void list.offsetWidth;list.classList.add("swap");}
}
document.querySelectorAll(".seg button").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".seg button").forEach(x=>x.setAttribute("aria-selected",x===b));mode=b.dataset.mode;renderClasses();moveThumb();}));

/* finder v2 */
const fxFa=n=>String(n).replace(/\d/g,d=>"۰۱۲۳۴۵۶۷۸۹"[d]);
const FX={step:0,dir:1,a:{lv:null,g:null,f:null,days:[],times:[],name:"",note:""}};
const fxI={
 seed:'<path d="M12 20v-7M12 13c0-3.5 2.6-6 6-6 0 3.5-2.6 6-6 6ZM12 15c0-2.8-2.1-4.8-4.8-4.8 0 2.8 2.1 4.8 4.8 4.8Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>',
 leaf:'<path d="M5 19c0-8 5-13 14-13 0 9-5 14-13 14M5 19l8-8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',
 tree:'<path d="M12 21v-5M12 3l6 8h-3l4 5H5l4-5H6Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>',
 spine:'<path d="M12 3v18M9 6h6M8.5 10h7M8.5 14h7M9 18h6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
 moon:'<path d="M18.5 14.5A7.5 7.5 0 0 1 9.5 5.5a7.5 7.5 0 1 0 9 9Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>',
 bal:'<circle cx="12" cy="5" r="2" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12 7v7l-3 6M12 14l3 6M6 10h12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
 care:'<path d="M12 20s-7-4.3-7-9.6A4 4 0 0 1 12 8a4 4 0 0 1 7 2.4C19 15.7 12 20 12 20Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M12 11v4M10 13h4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
 group:'<circle cx="8" cy="8" r="2.6" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="16" cy="8" r="2.6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M3 19a5 5 0 0 1 10 0M11 19a5 5 0 0 1 10 0" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
 live:'<rect x="3" y="4.5" width="18" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 20h8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="12" cy="10.5" r="1.8" fill="currentColor"/>',
 play:'<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M10.2 8.6v6.8l5.6-3.4Z" fill="currentColor"/>',
 sunrise:'<path d="M4 18h16M7 18a5 5 0 0 1 10 0M12 6v3M5.6 10.6l1.6 1.6M18.4 10.6l-1.6 1.6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
 sun:'<circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
 sunset:'<path d="M4 18h16M7 18a5 5 0 0 1 10 0M12 13V8m0 5-2-2m2 2 2-2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',
 night:'<path d="M17 14.5A6.5 6.5 0 0 1 9.5 7a6.5 6.5 0 1 0 7.5 7.5Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M17.5 4.5v2M16.5 5.5h2" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>',
 flex:'<path d="M4 12c3-5 13-5 16 0M4 12c3 5 13 5 16 0" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="2" fill="currentColor"/>'};
const fxCk='<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const FXT={fa:{t:"از کجا شروع کنم؟",s:"چند سؤال کوتاه، یک پیام آماده.",back:"قبلی",next:"بعدی",see:"دیدن پیام",step:(i,n)=>`${fxFa(i)} از ${fxFa(n)}`,done:"آماده",
  lv:{q:"چقدر با یوگا آشنایی داری؟",h:"راستش را بگو؛ هر سطحی جای خودش را دارد.",o:{new:["تا حالا تمرین نکرده‌ام","از صفر و با حوصله شروع می‌کنیم","seed"],some:["چند جلسه رفته‌ام","پایه‌ها را محکم‌تر می‌کنیم","leaf"],reg:["منظم تمرین می‌کنم","عمیق‌تر و دقیق‌تر پیش می‌رویم","tree"]}},
  g:{q:"بدنت این روزها بیشتر چه می‌خواهد؟",h:"مهم‌ترین را انتخاب کن.",o:{flex:["رهایی از گرفتگی کمر و گردن","برای بدنی که زیاد پشت میز است","spine"],calm:["آرامش و خواب بهتر","برای ذهنی که زیاد فکر می‌کند","moon"],strong:["قدرت، تعادل و تمرین عمیق‌تر","برای بدنی که آماده‌ی چالش است","bal"],care:["مراقبت ویژه","بعد از آسیب، بارداری یا شرایط خاص","care"]}},
  f:{q:"کلاس را چطور دوست داری؟",h:"بعداً هم می‌شود عوضش کرد.",o:{inperson:["حضوری","کنار هم، در تهران یا گیلان","group"],online:["آنلاین زنده","از خانه، با اصلاح دقیق حرکت","live"],offline:["ویدیویی","هر وقت خودت خواستی","play"]}},
  days:{q:"چه روزهایی برایت راحت‌تر است؟",h:"هر چند روز که می‌خواهی انتخاب کن.",d:[["sat","شنبه"],["sun","یکشنبه"],["mon","دوشنبه"],["tue","سه‌شنبه"],["wed","چهارشنبه"],["thu","پنجشنبه"],["fri","جمعه"]],any:"فرقی نمی‌کند",anyS:"هر روزی"},
  times:{q:"چه ساعتی از روز؟",h:"می‌توانی بیش از یکی انتخاب کنی.",o:{morning:["صبح زود","۷ تا ۱۰","sunrise"],noon:["پیش از ظهر","۱۰ تا ۱۳","sun"],after:["عصر","۱۶ تا ۱۹","sunset"],eve:["شب","۱۹ تا ۲۱","night"],flex:["انعطاف دارم","هر ساعتی که بشود","flex"]}},
  me:{q:"کمی از خودت بگو",h:"هر دو اختیاری‌اند، ولی به مهدیه کمک می‌کنند.",name:"اسمت",nameP:"مثلاً سارا",note:"چیزی که بهتر است بدانم",noteP:"مثلاً دیسک کمر دارم، یا ساعت کاری‌ام متغیر است"},
  rec:"پیشنهاد من برای تو",why:"این فقط شروع گفت‌وگوست؛ جزئیات را با هم در واتساپ دقیق می‌کنیم.",prev:"پیش‌نمایش پیام",wa:"مهدیه، یوگا چیتّا",online:"معمولاً در چند ساعت پاسخ می‌دهد",draft:"پیش‌نویس؛ با زدن دکمه در واتساپ باز می‌شود",send:"ارسال در واتساپ",again:"از اول",edit:"ویرایش",
  lbl:{lv:"سطح",g:"هدف",f:"نوع کلاس",days:"روزها",times:"ساعت",rec:"پیشنهاد سایت",note:"توضیح"},
  hi:n=>n?`سلام مهدیه جان، ${n} هستم.`:"سلام مهدیه جان،",intro:"از سایت یوگا چیتّا پیام می‌دهم و می‌خواهم کلاس را شروع کنم.",end:"ممنون می‌شوم راهنمایی‌ام کنید.",sep:"، "},
 en:{t:"Where do I begin?",s:"A few short questions, one ready message.",back:"Back",next:"Next",see:"See my message",step:(i,n)=>`${i} of ${n}`,done:"Ready",
  lv:{q:"How familiar are you with yoga?",h:"Be honest; every level has its place.",o:{new:["I’ve never practised","We start from zero, patiently","seed"],some:["I’ve been to a few classes","We make the foundations stronger","leaf"],reg:["I practise regularly","We go deeper and more precise","tree"]}},
  g:{q:"What does your body want most these days?",h:"Choose the most important one.",o:{flex:["Release a tight back and neck","For a body that sits a lot","spine"],calm:["Calm and better sleep","For a mind that thinks too much","moon"],strong:["Strength, balance, deeper practice","For a body ready for a challenge","bal"],care:["Special care","After injury, in pregnancy or a specific condition","care"]}},
  f:{q:"How would you like to practise?",h:"You can always change it later.",o:{inperson:["In person","Together, in Tehran or Gilan","group"],online:["Live online","From home, with precise guidance","live"],offline:["On video","Whenever you like","play"]}},
  days:{q:"Which days suit you best?",h:"Choose as many as you like.",d:[["sat","Sat"],["sun","Sun"],["mon","Mon"],["tue","Tue"],["wed","Wed"],["thu","Thu"],["fri","Fri"]],any:"Any day",anyS:"I’m flexible"},
  times:{q:"What time of day?",h:"You can choose more than one.",o:{morning:["Early morning","7 to 10","sunrise"],noon:["Late morning","10 to 13","sun"],after:["Afternoon","16 to 19","sunset"],eve:["Evening","19 to 21","night"],flex:["I’m flexible","Any time that works","flex"]}},
  me:{q:"Tell me a little about you",h:"Both are optional, but they help Mahdie.",name:"Your name",nameP:"e.g. Sara",note:"Anything I should know",noteP:"e.g. I have a disc problem, or my work hours vary"},
  rec:"My suggestion for you",why:"This is just the start of the conversation; we’ll fine-tune the details together on WhatsApp.",prev:"Message preview",wa:"Mahdie, Yoga Chitta",online:"Usually replies within a few hours",draft:"Draft; opens in WhatsApp when you tap the button",send:"Send on WhatsApp",again:"Start over",edit:"Edit",
  lbl:{lv:"Level",g:"Goal",f:"Format",days:"Days",times:"Time",rec:"Suggested",note:"Note"},
  hi:n=>n?`Hi Mahdie, I’m ${n}.`:"Hi Mahdie,",intro:"I’m writing from the Yoga Chitta website and I’d like to start classes.",end:"I’d appreciate your guidance.",sep:", "}};
const fxSteps=()=>FX.a.f==="offline"?["lv","g","f","me"]:["lv","g","f","days","times","me"];
const fxEl=id=>document.getElementById(id);
function fxPick(){const {lv,g,f}=FX.a,T=lang;
  const P={fa:{private:"جلسه‌ی خصوصی",privOn:"جلسه‌ی خصوصی آنلاین",gentle:"دوره‌ی ویدیویی «شروع آرام»",deep:"دوره‌ی ویدیویی «میان قدرت و تسلیم»",calmIn:"یوگا در طبیعت یا هاتای گروهی",calmOn:"تنفس و مدیتیشن (آنلاین)",hatha:"هاتا یوگای گروهی",grpOn:"کلاس گروهی آنلاین",mixIn:"هاتای گروهی، همراه یک جلسه‌ی خصوصی"},
           en:{private:"Private session",privOn:"Private online session",gentle:"Video course: Gentle start",deep:"Video course: Between strength and surrender",calmIn:"Yoga outdoors or group Hatha",calmOn:"Breath and meditation (online)",hatha:"Group Hatha yoga",grpOn:"Live group class",mixIn:"Group Hatha with one private session"}}[T];
  if(g==="care") return f==="online"?P.privOn:P.private;
  if(f==="offline") return lv==="reg"||g==="strong"?P.deep:P.gentle;
  if(g==="calm") return f==="inperson"?P.calmIn:P.calmOn;
  if(lv==="new") return f==="inperson"?P.hatha:P.grpOn;
  if(g==="strong"&&lv==="reg") return f==="inperson"?P.mixIn:P.privOn;
  return f==="inperson"?P.hatha:P.grpOn;}
function fxVals(){const T=FXT[lang],a=FX.a;
  const days=a.days.includes("any")?T.days.any:T.days.d.filter(d=>a.days.includes(d[0])).map(d=>d[1]).join(T.sep);
  const times=a.times.map(k=>{const o=T.times.o[k];return k==="flex"?o[0]:`${o[0]} (${o[1]})`}).join(T.sep);
  return {lv:a.lv&&T.lv.o[a.lv][0],g:a.g&&T.g.o[a.g][0],f:a.f&&T.f.o[a.f][0],days,times};}
function fxMsg(){const T=FXT[lang],a=FX.a,v=fxVals(),L=T.lbl,rec=fxPick();
  const lines=[T.hi(a.name.trim()),T.intro,"",`${L.lv}: ${v.lv}`,`${L.g}: ${v.g}`,`${L.f}: ${v.f}`];
  if(a.f!=="offline"){if(v.days)lines.push(`${L.days}: ${v.days}`);if(v.times)lines.push(`${L.times}: ${v.times}`);}
  if(a.note.trim())lines.push(`${L.note}: ${a.note.trim()}`);
  lines.push("",T.end); return lines.join("\n");}
const esc=t=>t.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function fxOpt(key,k,o,on,multi){return `<button class="fx-opt" data-k="${key}" data-v="${k}" aria-pressed="${on}"><span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true">${fxI[o[2]]}</svg></span><span><b>${o[0]}</b>${key==="times"&&k!=="flex"?`<small>${o[1]}</small>`:""}</span><span class="ck">${fxCk}</span></button>`;}
function fxRender(){
  const T=FXT[lang],a=FX.a,S=fxSteps(),n=S.length,i=FX.step,res=i>=n;
  fxEl("fxT").textContent=T.t; fxEl("fxS").textContent=T.s;
  fxEl("fxCount").textContent=res?T.done:T.step(i+1,n);
  fxEl("fxBar").innerHTML=S.map((_,k)=>`<i class="${k<i||res?"on":""}"></i>`).join("");
  const back=fxEl("fxBack"),next=fxEl("fxNext"); back.hidden=i===0||res; fxEl("fxBackT").textContent=T.back;
  let h="";const key=res?"res":S[i];
  if(key==="lv"||key==="g"||key==="f"){const Q=T[key];h=`<p class="fx-q">${Q.q}</p><div class="fx-opts">${Object.entries(Q.o).map(([k,o])=>fxOpt(key,k,o,a[key]===k)).join("")}</div>`;next.hidden=true;}
  else if(key==="days"){const Q=T.days;h=`<p class="fx-q">${Q.q}</p><div class="fx-days">${Q.d.map(([k,l])=>`<button class="fx-day" data-k="days" data-v="${k}" aria-pressed="${a.days.includes(k)}">${l}</button>`).join("")}<button class="fx-day any" data-k="days" data-v="any" aria-pressed="${a.days.includes("any")}">${Q.any}</button></div>`;next.hidden=false;next.disabled=!a.days.length;fxEl("fxNextT").textContent=T.next;}
  else if(key==="times"){const Q=T.times;h=`<p class="fx-q">${Q.q}</p><div class="fx-opts fx-multi">${Object.entries(Q.o).map(([k,o])=>fxOpt("times",k,o,a.times.includes(k),true)).join("")}</div>`;next.hidden=false;next.disabled=!a.times.length;fxEl("fxNextT").textContent=T.next;}
  else if(key==="me"){const Q=T.me;h=`<p class="fx-q">${Q.q}</p><label class="fx-field"><span>${Q.name}</span><input id="fxName" type="text" autocomplete="given-name" maxlength="40" placeholder="${Q.nameP}" value="${esc(a.name)}"></label><label class="fx-field"><span>${Q.note}</span><textarea id="fxNote" maxlength="240" placeholder="${Q.noteP}">${esc(a.note)}</textarea></label>`;next.hidden=false;next.disabled=false;fxEl("fxNextT").textContent=T.see;}
  else{const v=fxVals(),L=T.lbl,ed='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';
    const chips=[["lv",v.lv],["g",v.g],["f",v.f]].concat(a.f!=="offline"?[["days",v.days],["times",v.times]]:[]);
    const now=new Date(),tm=`${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`;
    h=`<ul class="fx-sum">${chips.map(([k,t])=>`<li><button data-jump="${k}" title="${T.edit}">${ed}${esc(t)}</button></li>`).join("")}</ul>
     <div class="wa-prev" aria-label="${T.prev}"><div class="wa-bar"><span class="av"><svg aria-hidden="true"><use href="#yc-mark"/></svg></span><span><b>${T.wa}</b></span></div>
     <div class="wa-chat"><div class="wa-bub" dir="${lang==="fa"?"rtl":"ltr"}">${esc(fxMsg())}<div class="wa-meta"><span>${tm}</span><svg viewBox="0 0 16 11" aria-hidden="true"><path d="M1 6l3 3 6-7M6 9l1 1 7-8" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div></div>
     </div>
     <div class="fx-send"><a class="btn btn-wa" href="${wa(fxMsg())}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-wa"/></svg><span>${T.send}</span></a><button class="fx-again" id="fxAgain">${T.again}</button></div>`;
    next.hidden=true;}
  const body=fxEl("fxBody"); body.innerHTML=`<div class="fx-step${FX.dir<0?" fx-rev":""}">${h}</div>`;
}
function fxGo(i,dir){FX.dir=dir;FX.step=i;fxRender();const f=fxEl("fx");const r=f.getBoundingClientRect();if(r.top<0&&typeof scrollToY==="function")scrollToY(scrollY+r.top-100);}
fxEl("fxBody").addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;const a=FX.a;
  if(b.id==="fxAgain"){FX.a={lv:null,g:null,f:null,days:[],times:[],name:"",note:""};fxGo(0,-1);return;}
  if(b.dataset.jump){fxGo(fxSteps().indexOf(b.dataset.jump),-1);return;}
  const k=b.dataset.k,v=b.dataset.v;if(!k)return;
  if(k==="lv"||k==="g"||k==="f"){a[k]=v;b.parentElement.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));setTimeout(()=>fxGo(FX.step+1,1),260);return;}
  if(k==="days"){if(v==="any")a.days=a.days.includes("any")?[]:["any"];else{a.days=a.days.filter(x=>x!=="any");a.days=a.days.includes(v)?a.days.filter(x=>x!==v):[...a.days,v];}}
  if(k==="times"){if(v==="flex")a.times=a.times.includes("flex")?[]:["flex"];else{a.times=a.times.filter(x=>x!=="flex");a.times=a.times.includes(v)?a.times.filter(x=>x!==v):[...a.times,v];}}
  const keep=FX.dir;FX.dir=0;fxRender();FX.dir=keep;fxEl("fxBody").firstElementChild.style.animation="none";
});
fxEl("fxBody").addEventListener("input",e=>{if(e.target.id==="fxName")FX.a.name=e.target.value;if(e.target.id==="fxNote")FX.a.note=e.target.value;});
fxEl("fxBack").addEventListener("click",()=>fxGo(Math.max(0,FX.step-1),-1));
fxEl("fxNext").addEventListener("click",()=>fxGo(FX.step+1,1));
fxRender();

/* breath */
const gid=id=>document.getElementById(id);
const orbWrap=gid("orbWrap"),orbEl=gid("orbEl"),orbLabel=gid("orbLabel"),orbSec=gid("orbSec"),orbCount=gid("orbCount"),orbBtn=gid("orbBtn"),orbBtnT=gid("orbBtnT"),bArc=gid("bArc"),bTechEl=gid("bTech"),bInfo=gid("bInfo"),bPhEl=gid("bPhases"),bDotsEl=gid("bDots"),bReset=gid("bReset"),mRounds=gid("mRounds"),mAuto=gid("mAuto"),bSafe=gid("bSafe");
const bIco=orbBtn.querySelector(".b-ico");
const toFa=n=>String(n).replace(/\d/g,d=>"۰۱۲۳۴۵۶۷۸۹"[d]);
const N=n=>lang==="fa"?toFa(n):String(n);
const TECH=[
 {id:"box",n:{fa:"مربعی",en:"Box"},ph:[["in",4],["hold",4],["out",4],["rest",4]],r:4,slug:"box-breathing",
  d:{fa:"چهار ضلعِ برابر: دم، مکث، بازدم، مکث. برای لحظه‌های پرفشار و تمرکز پیش از کار.",en:"Four equal sides: in, hold, out, hold. For pressured moments and focus before work."}},
 {id:"478",n:{fa:"۴-۷-۸",en:"4-7-8"},ph:[["in",4],["hold",7],["out",8]],r:4,slug:"therapy-sleep",
  d:{fa:"دم کوتاه از بینی، مکث بلند، بازدمِ آرام و طولانی از دهان. برای آماده کردن بدن پیش از خواب.",en:"A short inhale through the nose, a long hold, a slow exhale through the mouth. To prepare the body for sleep."}},
 {id:"coh",n:{fa:"هماهنگ",en:"Coherent"},ph:[["in",5],["out",5]],r:6,slug:"science-slow-breathing",
  d:{fa:"حدود شش نفس در دقیقه؛ ریتمی آهسته که پژوهش‌ها آن را با تعادل سیستم عصبی مرتبط می‌دانند.",en:"About six breaths a minute, a slow pace research links with a balanced nervous system."}},
 {id:"long",n:{fa:"بازدم بلند",en:"Long exhale"},ph:[["in",4],["out",6]],r:6,slug:"long-exhale",
  d:{fa:"بازدم کمی بلندتر از دم؛ ساده‌ترین دعوت از بدن برای استراحت. برای هر جا و هر زمان.",en:"An exhale a little longer than the inhale: the simplest invitation to rest. Anywhere, any time."}},
 {id:"nadi",n:{fa:"نادی شودانا",en:"Nadi shodhana"},ph:[["in",4,"L"],["out",6,"R"],["in",4,"R"],["out",6,"L"]],r:4,slug:"nadi-shodhana",
  d:{fa:"تنفس متناوب: با شست سوراخ راست و با انگشت حلقه سوراخ چپ بینی را ببند. برای ذهنی که آرام نمی‌گیرد.",en:"Alternate nostrils: close the right with your thumb, the left with your ring finger. For an unsettled mind."}}
];
const PL={in:{fa:"دم",en:"Inhale"},hold:{fa:"مکث",en:"Hold"},out:{fa:"بازدم",en:"Exhale"},rest:{fa:"مکث خالی",en:"Hold empty"}};
const SIDE={L:{fa:"چپ",en:"left"},R:{fa:"راست",en:"right"}};
const CLS={in:"inhale",hold:"hold",out:"exhale",rest:"hold"};
const BT={fa:{start:"شروع تمرین",pause:"مکث",resume:"ادامه",again:"دوباره",rounds:"دورها",auto:"خودکار",idle:"آماده‌ای؟",paused:"مکث شد",more:"درباره‌ی این تکنیک بخوان",abt:t=>`حدود ${toFa(t)} ثانیه`,cyc:"یک دور",of:(n,m)=>`دور ${toFa(n)} از ${toFa(m)}`,autoC:(n,t)=>`دور ${toFa(n)}، ${t}`,ready:m=>`${toFa(m)} دور، با ریتم دایره`,readyAuto:"بی‌پایان، تا هر وقت خواستی",done:"تمام شد. چند لحظه همین‌جا بمان.",sec:n=>`${toFa(n)} ثانیه`,
  safe:"سرگیجه گرفتی؟ مکث‌ها را کوتاه کن. در بارداری یا فشار خون بالا، نفس را نگه ندار."},
 en:{start:"Start",pause:"Pause",resume:"Resume",again:"Again",rounds:"Rounds",auto:"Auto",idle:"Ready?",paused:"Paused",more:"Read about this technique",abt:t=>`About ${t} seconds`,cyc:"one round",of:(n,m)=>`Round ${n} of ${m}`,autoC:(n,t)=>`Round ${n}, ${t}`,ready:m=>`${m} rounds, follow the circle`,readyAuto:"Endless, for as long as you like",done:"Done. Stay here for a moment.",sec:n=>`${n} s`,
  safe:"Feeling dizzy? Shorten the holds. In pregnancy or with high blood pressure, skip them."}};
const IC={play:'<path d="M8 5.5v13l10.5-6.5Z" fill="currentColor"/>',pause:'<rect x="6.5" y="5.5" width="3.8" height="13" rx="1.2" fill="currentColor"/><rect x="13.7" y="5.5" width="3.8" height="13" rx="1.2" fill="currentColor"/>',again:'<path d="M5 12a7 7 0 1 0 2.1-5M5 4.5V8h3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'};
const B={t:0,auto:false,state:"idle",i:0,round:0,endAt:0,rem:0,dur:0,tm:null,tick:null,t0:0,acc:0};
const tech=()=>TECH[B.t], C=603.2;
const fmt=ms=>{const t=Math.floor(ms/1000),m=Math.floor(t/60),x=t%60;const v=`${m}:${String(x).padStart(2,"0")}`;return lang==="fa"?toFa(v):v;};
const phName=p=>{const base=PL[p[0]][lang];return p[2]?(lang==="fa"?`${base} از ${SIDE[p[2]].fa}`:`${base}, ${SIDE[p[2]].en}`):base;};
function bBuild(){
  const T=BT[lang],k=tech();
  bTechEl.innerHTML=TECH.map((x,i)=>`<button role="tab" aria-selected="${i===B.t}" data-t="${i}">${x.n[lang]}</button>`).join("");
  const cyc=k.ph.reduce((a,p)=>a+p[1],0);
  bInfo.innerHTML=`<p>${k.d[lang]}</p><div class="b-meta"><span>${k.ph.map(p=>N(p[1])).join(lang==="fa"?" – ":" – ")}</span><span>${T.abt(N(cyc*k.r))}</span><a href="#journal/${k.slug}">${T.more}</a></div>`;
  bPhEl.style.setProperty("--n",k.ph.length);
  bPhEl.innerHTML=k.ph.map(p=>`<li><i></i><b>${phName(p)}</b><span>${T.sec(p[1])}</span></li>`).join("");
  mRounds.textContent=T.rounds; mAuto.textContent=T.auto; mRounds.setAttribute("aria-pressed",!B.auto); mAuto.setAttribute("aria-pressed",B.auto);
  bSafe.textContent=T.safe; bUI();
  if(B.state!=="idle"&&B.state!=="done"){const p=k.ph[B.i];orbLabel.textContent=B.state==="paused"?T.paused:phName(p);markPhase(B.i,false);}
}
function bUI(){
  const T=BT[lang],k=tech(),st=B.state;
  bIco.innerHTML=st==="running"?IC.pause:st==="done"?IC.again:IC.play;
  orbBtnT.textContent=st==="running"?T.pause:st==="paused"?T.resume:st==="done"?T.again:T.start;
  bReset.hidden=!(st==="running"||st==="paused");
  orbWrap.classList.toggle("paused",st==="paused"); bPhEl.classList.toggle("paused",st==="paused");
  if(B.auto){bDotsEl.innerHTML="";}
  else bDotsEl.innerHTML=Array.from({length:k.r},(_,i)=>`<i class="${i<B.round-(st==="done"?0:1)||(st==="done")?"on":""}${i===B.round-1&&st!=="done"&&st!=="idle"?" cur":""}"></i>`).join("");
  if(st==="idle"){orbLabel.textContent=T.idle;orbSec.textContent="";orbCount.textContent=B.auto?T.readyAuto:T.ready(k.r);}
  else if(st==="done"){orbLabel.textContent=T.idle;orbSec.textContent="";orbCount.textContent=T.done;}
  else orbCount.textContent=B.auto?T.autoC(B.round,fmt(B.acc+(st==="running"?Date.now()-B.t0:0))):T.of(B.round,k.r);
}
function markPhase(i,fresh){[...bPhEl.children].forEach((li,k)=>{if(k!==i){li.classList.remove("on");return;}
  if(fresh){li.classList.remove("on");li.style.setProperty("--dur",B.dur+"ms");void li.offsetWidth;}li.classList.add("on");});}
function setOrb(p,R){const big=p[0]==="in"||p[0]==="hold";orbEl.style.transition=`width ${R}ms cubic-bezier(.45,0,.55,1)`;orbEl.style.width=big?"82%":"38%";}
function setArc(R,D){bArc.style.transition="none";bArc.style.strokeDashoffset=C*(R/D);void bArc.getBoundingClientRect();bArc.style.transition=`stroke-dashoffset ${R}ms linear`;bArc.style.strokeDashoffset=0;}
function runPhase(i,R,fresh){
  const k=tech(),p=k.ph[i];B.i=i;
  if(fresh){B.dur=p[1]*1000;R=B.dur;if(i===0){B.round++;}try{navigator.vibrate&&navigator.vibrate(18)}catch(e){}}
  B.rem=R;B.endAt=Date.now()+R;B.state="running";
  orbWrap.classList.remove("inhale","hold","exhale");orbWrap.classList.add(CLS[p[0]],"live");
  orbLabel.textContent=phName(p);setOrb(p,R);setArc(R,B.dur);markPhase(i,fresh);
  const tickF=()=>{const left=Math.max(0,Math.ceil((B.endAt-Date.now())/1000));orbSec.textContent=BT[lang].sec(left||1);bUI();};
  clearInterval(B.tick);tickF();B.tick=setInterval(tickF,250);
  clearTimeout(B.tm);B.tm=setTimeout(()=>{
    const last=i===k.ph.length-1;
    if(last&&!B.auto&&B.round>=k.r){bFinish();return;}
    runPhase((i+1)%k.ph.length,0,true);},R);
  bUI();
}
function freeze(){const w=getComputedStyle(orbEl).width;orbEl.style.transition="none";orbEl.style.width=w;
  const o=getComputedStyle(bArc).strokeDashoffset;bArc.style.transition="none";bArc.style.strokeDashoffset=o;}
function bPause(){clearTimeout(B.tm);clearInterval(B.tick);B.rem=Math.max(0,B.endAt-Date.now());B.acc+=Date.now()-B.t0;B.state="paused";freeze();orbLabel.textContent=BT[lang].paused;bUI();}
function bResume(){B.t0=Date.now();runPhase(B.i,B.rem,false);}
function bStart(){B.round=0;B.acc=0;B.t0=Date.now();runPhase(0,0,true);}
function bClear(){clearTimeout(B.tm);clearInterval(B.tick);orbWrap.classList.remove("inhale","hold","exhale","live","paused");
  orbEl.style.transition="width 1.2s cubic-bezier(.45,0,.55,1)";orbEl.style.width="";[...bPhEl.children].forEach(li=>li.classList.remove("on"));}
function bFinish(){bClear();B.state="done";B.acc+=Date.now()-B.t0;bArc.style.transition="stroke-dashoffset .8s";bArc.style.strokeDashoffset=0;bUI();}
function bStop(){bClear();B.state="idle";B.round=0;bArc.style.transition="stroke-dashoffset .8s";bArc.style.strokeDashoffset=C;bUI();}
orbBtn.addEventListener("click",()=>{if(B.state==="running")bPause();else if(B.state==="paused")bResume();else bStart();});
bReset.addEventListener("click",bStop);
bTechEl.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;bStop();B.t=+b.dataset.t;bBuild();});
mRounds.addEventListener("click",()=>{B.auto=false;bBuild();});
mAuto.addEventListener("click",()=>{B.auto=true;bBuild();});
document.addEventListener("visibilitychange",()=>{if(document.hidden&&B.state==="running")bPause();});
bBuild();


/* ---------- journal ---------- */
const TINT={breath:"#6E7A5E",corrective:"#7A6E5C",yoga:"#5C6142",therapy:"#9A6E4E",notes:"#B0874E",science:"#5F6B66",trends:"#806A70"};
const CAT_IMG={breath:"{{68}}",corrective:"{{66}}",yoga:"{{58}}",therapy:"{{67}}",notes:"{{81}}",science:"{{63}}",trends:"{{64}}"};
const ORDER=["breath","corrective","yoga","therapy","notes","science","trends"];
const ttxt=(n)=>lang==="fa"?`${toFa(n)} دقیقه مطالعه`:`${n} min read`;
const cnt=(n)=>lang==="fa"?`${toFa(n)} نوشته`:`${n} pieces`;
const cover=(a,cls="")=>a.img?`<div class="frame ${cls}"><img src="${R(a.img)}" alt="" loading="lazy"></div>`:`<div class="note-cover ${cls}"><span>${a[lang].q}</span><small>${lang==="fa"?"دست‌نوشته":"Handwritten"}</small></div>`;
const card=(a,feat)=>{const L=a[lang];return `<li class="${feat?'feat':''}"><a href="#journal/${a.slug}">${cover(a)}<div class="txt"><span class="j-cat" style="color:${TINT[a.cat]}">${CATS[a.cat][lang]}</span><h3>${L.t}</h3><p>${L.ex}</p><span class="meta">${ttxt(a.mins)}</span></div></a></li>`;};
const rcard=a=>{const L=a[lang];return `<li><a href="#journal/${a.slug}">${cover(a)}<h3>${L.t}</h3><span class="meta">${ttxt(a.mins)}</span></a></li>`;};
function renderHomeJournal(){ setTimeout(()=>window.__jUpd&&window.__jUpd(),50);
  document.getElementById("catTiles").innerHTML=ORDER.map(k=>{const c=CATS[k];const n=ARTICLES.filter(a=>a.cat===k).length;
    return `<li><a class="cat-tile" style="--tc:${TINT[k]}" href="#journal/c/${k}"><img src="${R(CAT_IMG[k])}" alt="" loading="lazy"><span class="cnt">${cnt(n)}</span><span class="nast">${lang==="fa"?c.n:c.en}</span><b>${lang==="fa"?c.fa:c.d.en}</b><small>${c.d[lang]}</small></a></li>`}).join("");
  const latest=["trend-nervous-system","note-mountain","science-slow-breathing","therapy-low-back","sun-salutation","diaphragmatic-breathing","note-journey","forward-head","trend-short-form"].map(s=>ARTICLES.find(a=>a.slug===s)).filter(Boolean);
  document.getElementById("homeJournal").innerHTML=latest.map(a=>{const L=a[lang];return `<li class="j-item"><a href="#journal/${a.slug}">${cover(a)}<span class="j-cat" style="color:${TINT[a.cat]}">${CATS[a.cat][lang]}</span><h3>${L.t}</h3><p>${ttxt(a.mins)}</p></a></li>`}).join("");
}

/* latest slider */
(()=>{const L=document.getElementById("homeJournal"),P=document.getElementById("jPrev"),X=document.getElementById("jNext");if(!L||!P)return;
 const step=()=>{const it=L.querySelector(".j-item");return it?it.getBoundingClientRect().width+18:300;};
 const sgn=()=>document.documentElement.dir==="rtl"?-1:1;
 const upd=()=>{const max=L.scrollWidth-L.clientWidth-2,x=Math.abs(L.scrollLeft);P.disabled=x<=2;X.disabled=x>=max;};
 X.addEventListener("click",()=>L.scrollBy({left:sgn()*step()}));
 P.addEventListener("click",()=>L.scrollBy({left:-sgn()*step()}));
 L.addEventListener("scroll",upd,{passive:true});addEventListener("resize",upd);setTimeout(upd,300);window.__jUpd=upd;})();
let cat="all", query="";
const norm=t=>t.toLowerCase().replace(/<[^>]+>/g," ");
function renderIndex(){
  const c=CATS[cat];
  bHeroN.textContent=cat==="all"?(lang==="fa"?"کتابخانه":"Library"):(lang==="fa"?c.n:c.en);
  bHeroK.textContent=lang==="fa"?"نوشته‌ها":"Journal";
  bHeroT.textContent=cat==="all"?(lang==="fa"?"نوشته‌هایی برای آرام خواندن":"Writing to read slowly"):c[lang];
  bHeroP.textContent=cat==="all"?(lang==="fa"?"هفت قفسه، چهل‌ونه نوشته؛ درباره‌ی تمرین، نفس، بدن و زندگی روی مت.":"Seven shelves, forty-nine pieces on practice, breath, the body and life on the mat."):c.d[lang];
  bSearch.placeholder=lang==="fa"?"جست‌وجو در نوشته‌ها":"Search the journal";
  document.getElementById("chips").innerHTML=["all",...ORDER].map(k=>`<button data-c="${k}" aria-pressed="${k===cat}" style="--tc:${TINT[k]||'#1A2B22'}">${k==="all"?"":'<i class="c-dot"></i>'}${CATS[k][lang]}</button>`).join("");
  document.querySelectorAll("#chips button").forEach(b=>b.addEventListener("click",()=>{location.hash=b.dataset.c==="all"?"#journal":"#journal/c/"+b.dataset.c;}));
  const body=document.getElementById("bBody");
  if(query.trim()){
    const q=query.trim().toLowerCase();
    const res=ARTICLES.filter(a=>(cat==="all"||a.cat===cat)&&[a.fa.t,a.fa.ex,a.en.t,a.en.ex,norm(a[lang].body)].some(t=>t.toLowerCase().includes(q)));
    body.innerHTML=res.length?`<ul class="b-grid">${res.map(a=>card(a,false)).join("")}</ul>`:`<p class="empty">${lang==="fa"?"نوشته‌ای پیدا نشد. واژه‌ی دیگری را امتحان کن؛ مثلاً «نفس» یا «کمر».":"Nothing found. Try another word, like “breath” or “back”."}</p>`;
  } else if(cat==="all"){
    const feat=ARTICLES.find(a=>a.slug==="sun-salutation");
    body.innerHTML=`<ul class="b-grid" id="bGrid">${card(feat,true)}</ul>`+ORDER.map(k=>{const list=ARTICLES.filter(a=>a.cat===k);const C=CATS[k];
      return `<section class="cat-row" style="--tc:${TINT[k]}"><div class="cat-row-h"><div><span class="nast">${lang==="fa"?C.n:C.en}</span><h2>${C[lang]}</h2><p>${C.d[lang]}</p></div><a href="#journal/c/${k}">${lang==="fa"?`همه‌ی ${toFa(list.length)} نوشته`:`All ${list.length} pieces`}</a></div><ul class="row-rail">${list.map(rcard).join("")}</ul></section>`}).join("");
  } else {
    const list=ARTICLES.filter(a=>a.cat===cat);
    body.innerHTML=`<ul class="b-grid" id="bGrid">${list.map((a,i)=>card(a,i===0)).join("")}</ul>`;
  }
  body.classList.remove("swap");void body.offsetWidth;body.classList.add("swap");
}
const srcList=a=>!a.src?[]:(Array.isArray(a.src)?a.src:[a.src]);
function renderPost(slug){
  const a=ARTICLES.find(x=>x.slug===slug); if(!a){location.hash="#journal";return;}
  const L=a[lang];
  pCat.textContent=CATS[a.cat][lang]; pCat.href="#journal/c/"+a.cat; pCat.style.color=TINT[a.cat];
  pTitle.textContent=L.t; pEx.textContent=L.ex; pMins.textContent=ttxt(a.mins);
  if(a.img){pFig.className="frame p-img";pFig.innerHTML=`<img src="${R(a.img)}" alt="">`;} else {pFig.className="note-cover p-note";pFig.innerHTML=`<span>${L.q}</span><small>${lang==="fa"?"دست‌نوشته":"Handwritten"}</small>`;}
  pBody.innerHTML=L.body;
  const refs=srcList(a);
  pSrcBox.hidden=!refs.length;
  if(refs.length){
    const sci=a.cat==="science";
    pSrcT.textContent=sci?(lang==="fa"?"منابع پژوهش":"Research sources"):(lang==="fa"?"منبع الهام و مطالعه‌ی بیشتر":"Inspired by, and further reading");
    pSrcList.innerHTML=refs.map(r=>`<li><a href="${r.u}" target="_blank" rel="noopener">${r.t}</a> <span style="color:var(--muted)">(${r.s})</span></li>`).join("");
    pSrcNote.textContent=sci?(lang==="fa"?"این خلاصه به زبان ساده نوشته شده و جایگزین مشاوره‌ی پزشکی نیست. برای جزئیات، مقاله‌ی اصلی را بخوان.":"This plain-language summary is not a substitute for medical advice. See the original paper for details."):(lang==="fa"?"این نوشته به قلم یوگا چیتّا و با الهام از منبع بالا نوشته شده است؛ متن و تصاویر اصلی متعلق به منبع است.":"Written by Yoga Chitta, inspired by the source above; the original text and images belong to their source.");
  }
  const url=location.href.split("#")[0]+"#journal/"+a.slug;
  pShare.href=`https://wa.me/?text=${encodeURIComponent(L.t+"\n"+url)}`;
  const same=ARTICLES.filter(x=>x.cat===a.cat&&x!==a);
  pRel.innerHTML=same.slice(0,3).map(r=>card(r,false)).join("");
  document.title=L.t+(lang==="fa"?" | یوگا چیتّا":" | Yoga Chitta");
}
const mainEl=document.querySelector("main"), blogEl=document.getElementById("blog");
const bIndex=document.getElementById("bIndex"), bPost=document.getElementById("bPost");
const $=id=>document.getElementById(id);
const [pCat,pTitle,pEx,pMins,pFig,pBody,pSrcBox,pSrcT,pSrcList,pSrcNote,pShare,pRel,bHeroN,bHeroK,bHeroT,bHeroP,bSearch]=["pCat","pTitle","pEx","pMins","pFig","pBody","pSrcBox","pSrcT","pSrcList","pSrcNote","pShare","pRel","bHeroN","bHeroK","bHeroT","bHeroP","bSearch"].map($);
bSearch.addEventListener("input",()=>{query=bSearch.value;renderIndex();});
let lastHash="";
function route(){
  const h=location.hash;
  if(h.startsWith("#journal")){
    const parts=h.split("/");
    mainEl.hidden=true; blogEl.hidden=false; document.body.classList.add("in-blog");
    if(parts[1]==="c"||!parts[1]){cat=parts[1]==="c"&&CATS[parts[2]]?parts[2]:"all";bPost.hidden=true;bIndex.hidden=false;renderIndex();document.title=(cat==="all"?(lang==="fa"?"نوشته‌ها":"Journal"):CATS[cat][lang])+(lang==="fa"?" | یوگا چیتّا":" | Yoga Chitta");}
    else {bIndex.hidden=true;bPost.hidden=false;renderPost(parts[1]);}
    if(h!==lastHash){ jumpTo(0); const v=parts[1]&&parts[1]!=="c"?bPost:bIndex; v.classList.remove("view-fade"); void v.offsetWidth; v.classList.add("view-fade"); }
  } else if(!blogEl.hidden || lastHash.startsWith("#journal")){
    blogEl.hidden=true; mainEl.hidden=false; document.body.classList.remove("in-blog");
    document.title=lang==="fa"?"یوگا چیتّا | یوگای هاتا با مهدیه":"Yoga Chitta | Hatha yoga with Mahdie";
    const t=h&&document.querySelector(h); requestAnimationFrame(()=>{ jumpTo(t?t.getBoundingClientRect().top+scrollY:0); refreshHS(); });
  }
  lastHash=h; onScroll();
}
addEventListener("hashchange",route);
const readBar=document.getElementById("readBar");
addEventListener("scroll",()=>{if(blogEl.hidden||bPost.hidden){readBar.style.width=0;return;}const r=bPost.getBoundingClientRect();const p=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)));readBar.style.width=(p*100)+"%";},{passive:true});


/* ================= MOTION & UI SYSTEM ================= */
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
const root=document.documentElement;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

/* store original Persian before any splitting */
document.querySelectorAll("[data-i]").forEach(el=>{ if(el.dataset.fa===undefined) el.dataset.fa=el.innerHTML; });

/* ---- word splitting ---- */
function splitWords(el){
  let i=0;
  const walk=n=>{[...n.childNodes].forEach(c=>{
    if(c.nodeType===3){
      const frag=document.createDocumentFragment();
      c.textContent.split(/(\s+)/).forEach(p=>{ if(!p) return;
        if(/^\s+$/.test(p)){frag.appendChild(document.createTextNode(p));return;}
        const w=document.createElement("span"); w.className="w"; const s=document.createElement("span"); s.textContent=p; s.style.setProperty("--i",i++); w.appendChild(s); frag.appendChild(w);});
      c.replaceWith(frag);
    } else if(c.nodeType===1 && !c.classList.contains("w")) walk(c);
  });};
  walk(el); return i;
}
const doSplits=()=>{ document.querySelectorAll(".split").forEach(splitWords); mqWords=splitWords(manifestoQ); };
const manifestoQ=document.getElementById("manifestoQ"); let mqWords=0;

/* ---- marquee ---- */
const MQ={fa:["هاتا یوگا","تنفس آگاهانه","یوگا در طبیعت","کلاس خصوصی","تمرین در خانه","سکوت","حضور"],en:["Hatha yoga","Conscious breath","Yoga outdoors","Private classes","Practice at home","Silence","Presence"]};
function buildMarquee(){const leaf='<svg viewBox="0 0 24 24"><use href="#i-leaf"/></svg>';const one=MQ[lang].map(w=>`<span>${w}${leaf}</span>`).join("");document.getElementById("mq").innerHTML=one+one+one+one;}

/* ---- badge text ---- */
function badge(){document.getElementById("badgeTxt").textContent="BREATHE • SOFTEN • BE HERE • BREATHE • SOFTEN • BE HERE • ";}

/* ---- reveal observer ---- */
let io=null;
function observe(){
  if(reduce){document.querySelectorAll("[data-reveal],[data-clip],.split").forEach(e=>e.classList.add("in"));return;}
  io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}}),{threshold:.14,rootMargin:"0px 0px -6% 0px"});
  document.querySelectorAll("main [data-reveal],main [data-clip],main .split").forEach(e=>io.observe(e));
}

/* ---- smooth scroll (desktop wheel) ---- */
let cur=scrollY,tgt=scrollY,anim=false;
const smooth=fine&&!reduce;
const maxY=()=>root.scrollHeight-innerHeight;
function step(){cur+=(tgt-cur)*.085;if(Math.abs(tgt-cur)<.4){cur=tgt;anim=false;}window.scrollTo(0,cur);if(anim)requestAnimationFrame(step);}
function scrollToY(y){y=clamp(y,0,maxY());if(smooth){tgt=y;if(!anim){anim=true;cur=scrollY;requestAnimationFrame(step);}}else window.scrollTo({top:y,behavior:reduce?"auto":"smooth"});}
function jumpTo(y){anim=false;cur=tgt=y;window.scrollTo(0,y);}
if(smooth){
  root.classList.add("no-smooth");
  addEventListener("wheel",e=>{
    if(e.ctrlKey||lb.classList.contains("open")||root.classList.contains("menu-open"))return;
    if(Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
    e.preventDefault();
    tgt=clamp((anim?tgt:scrollY)+e.deltaY*(e.deltaMode===1?40:1),0,maxY());
    if(!anim){anim=true;cur=scrollY;requestAnimationFrame(step);}
  },{passive:false});
  addEventListener("scroll",()=>{if(!anim){cur=tgt=scrollY;}},{passive:true});
}
/* in-page anchors */
document.addEventListener("click",e=>{
  const a=e.target.closest('a[href^="#"]'); if(!a)return;
  const h=a.getAttribute("href"); root.classList.remove("menu-open"); menuBtn.setAttribute("aria-expanded",false);
  if(h.startsWith("#journal")||h==="#")return;
  if(!blogEl.hidden){return;}
  const t=document.querySelector(h); if(!t)return;
  e.preventDefault(); scrollToY(t.getBoundingClientRect().top+scrollY-(h==="#inhale"?0:20));
});

/* ---- header / progress / floating ---- */
const top=document.getElementById("top"), waF=document.getElementById("waFloat"), prog=document.getElementById("prog");
let lastY=scrollY;
function onScroll(){
  const y=scrollY;
  top.classList.toggle("scrolled",y>40);
  lastY=y;
  prog.style.transform=`scaleX(${maxY()>0?y/maxY():0})`;
  waF.classList.toggle("show",y>innerHeight*.7);
}
const menuBtn=document.getElementById("menuBtn");
menuBtn.addEventListener("click",()=>{const o=root.classList.toggle("menu-open");menuBtn.setAttribute("aria-expanded",o);});

/* ---- parallax + manifesto + pinned gallery, one rAF loop ---- */
const pars=[...document.querySelectorAll("[data-speed]")];
const hs=document.getElementById("earth"), track=document.getElementById("hsTrack"), hsBar=document.getElementById("hsBar"), hsCount=document.getElementById("hsCount");
const places=[...track.querySelectorAll(".place")];
const wide=()=>innerWidth>700;
let hsDist=0;
function refreshHS(){
  if(!wide()||reduce){hs.style.height="";track.style.transform="";return;}
  hsDist=Math.max(0,track.scrollWidth-innerWidth);
  hs.style.height=(hsDist+innerHeight*1.15)+"px";
}
const pad2=n=>lang==="fa"?toFa(String(n).padStart(2,"0")):String(n).padStart(2,"0");

/* gallery: mobile snap slider */
(()=>{const dots=document.getElementById("hsDots");if(!dots)return;
 dots.innerHTML=places.map((_,i)=>`<button aria-label="${i+1}"></button>`).join("");
 const db=[...dots.children];
 const cur=()=>{const c=track.getBoundingClientRect();const mid=c.left+c.width/2;let bi=0,bd=1e9;places.forEach((p,i)=>{const r=p.getBoundingClientRect();const d=Math.abs(r.left+r.width/2-mid);if(d<bd){bd=d;bi=i}});return bi;};
 const upd=()=>{if(wide())return;const i=cur();places.forEach((p,k)=>p.classList.toggle("cur",k===i));db.forEach((d,k)=>d.classList.toggle("on",k===i));hsCount.textContent=`${pad2(i+1)} / ${pad2(places.length)}`;};
 track.addEventListener("scroll",()=>requestAnimationFrame(upd),{passive:true});
 db.forEach((d,i)=>d.addEventListener("click",()=>places[i].scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})));
 addEventListener("resize",upd);setTimeout(upd,400);})();
function frame(){
  if(!mainEl.hidden){
    const vh=innerHeight;
    pars.forEach(el=>{const r=el.getBoundingClientRect(); if(r.bottom<-200||r.top>vh+200)return; const c=r.top+r.height/2-vh/2; el.style.translate=`0 ${(-c*parseFloat(el.dataset.speed)).toFixed(1)}px`;});
    if(mqWords){const r=manifestoQ.getBoundingClientRect();const p=clamp((vh*.85-r.top)/(r.height+vh*.35),0,1);const n=Math.round(p*mqWords);manifestoQ.querySelectorAll(".w").forEach((w,i)=>w.classList.toggle("lit",i<n||reduce));}
    if(wide()&&!reduce&&hsDist){const r=hs.getBoundingClientRect();const p=clamp(-r.top/(hs.offsetHeight-vh),0,1);const dir=root.dir==="rtl"?1:-1;track.style.transform=`translate3d(${(dir*p*hsDist).toFixed(1)}px,0,0)`;hsBar.style.transform=`scaleX(${p})`;hsCount.textContent=`${pad2(1+Math.round(p*(places.length-1)))} / ${pad2(places.length)}`;}
  }
  requestAnimationFrame(frame);
}

/* ---- hero depth on mouse ---- */
const stage=document.getElementById("stage");
if(fine&&!reduce){
  let tx=0,ty=0,cx=0,cy=0;
  document.getElementById("inhale").addEventListener("mousemove",e=>{tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5;});
  (function d(){cx+=(tx-cx)*.06;cy+=(ty-cy)*.06;stage.querySelectorAll("[data-depth]").forEach(el=>{const k=+el.dataset.depth;el.style.translate=`${(cx*k).toFixed(2)}px ${(cy*k).toFixed(2)}px`;});requestAnimationFrame(d);})();
}

/* ---- magnetic buttons + cursor ---- */
if(fine&&!reduce){
  document.querySelectorAll(".magnetic").forEach(b=>{
    b.style.transition+=",translate .6s cubic-bezier(.16,1,.3,1)";
    b.addEventListener("mousemove",e=>{const r=b.getBoundingClientRect();b.style.translate=`${((e.clientX-r.left-r.width/2)*.22).toFixed(1)}px ${((e.clientY-r.top-r.height/2)*.3).toFixed(1)}px`;});
    b.addEventListener("mouseleave",()=>b.style.translate="0 0");
  });
  const cu=document.getElementById("cursor"); let mx=0,my=0,x=0,y=0;
  addEventListener("mousemove",e=>{mx=e.clientX;my=e.clientY;cu.classList.add("on");},{passive:true});
  document.addEventListener("mouseover",e=>{cu.classList.toggle("big",!!e.target.closest("a,button,.media,summary,.cat-tile"));});
  document.addEventListener("mouseleave",()=>cu.classList.remove("on"));
  (function c(){x+=(mx-x)*.2;y+=(my-y)*.2;cu.style.transform=`translate3d(${x}px,${y}px,0)`;requestAnimationFrame(c);})();
}

/* ---- segmented control thumb ---- */
function moveThumb(){const b=document.querySelector('.seg button[aria-selected="true"]');const th=document.getElementById("segThumb");th.style.left=b.offsetLeft+"px";th.style.width=b.offsetWidth+"px";}

/* ---- lightbox for gallery ---- */
const lb=document.getElementById("lb"), lbImg=document.getElementById("lbImg"), lbCap=document.getElementById("lbCap");
places.forEach(p=>p.querySelector(".media").addEventListener("click",()=>{lbImg.src=p.querySelector("img").src;lbCap.textContent=[...p.querySelectorAll("figcaption > *")].map(x=>x.textContent).join("، ");lb.classList.add("open");document.getElementById("lbX").focus();}));
const closeLb=()=>lb.classList.remove("open");
document.getElementById("lbX").addEventListener("click",closeLb); lb.addEventListener("click",e=>{if(e.target===lb)closeLb()}); addEventListener("keydown",e=>{if(e.key==="Escape"){closeLb();root.classList.remove("menu-open");}});

/* ---- after language switch ---- */
function nums(){document.querySelectorAll(".num").forEach(n=>{if(!n.dataset.v)n.dataset.v=n.textContent.replace(/[۰-۹]/g,d=>"۰۱۲۳۴۵۶۷۸۹".indexOf(d));n.textContent=lang==="fa"?toFa(n.dataset.v):n.dataset.v;});}
function afterLang(){ nums(); doSplits(); document.querySelectorAll(".split").forEach(s=>s.classList.add("in")); buildMarquee(); badge(); moveThumb(); refreshHS(); }

/* ================= INIT ================= */
setWa(); renderClasses(false); renderHomeJournal(); buildMarquee(); badge(); doSplits();
addEventListener("scroll",onScroll,{passive:true}); onScroll();
addEventListener("resize",()=>{refreshHS();moveThumb();});
route();
requestAnimationFrame(()=>{moveThumb();refreshHS();});
requestAnimationFrame(frame);
const loader=document.getElementById("loader");
const start=()=>{loader.classList.add("out");setTimeout(()=>loader.remove(),1200);setTimeout(observe,250);refreshHS();};
const LOGO_MS=2700; const wait=()=>Math.max(250,LOGO_MS-(performance.now()-(window.__lg0||0)));
if(reduce){loader.remove();observe();} else if(document.readyState==="complete") setTimeout(start,wait()); else addEventListener("load",()=>setTimeout(start,wait()));
})();
