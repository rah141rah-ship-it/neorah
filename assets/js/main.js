const toggle=document.querySelector(".menu-toggle");const nav=document.querySelector(".main-nav");if(toggle&&nav){toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"بستن منو":"باز کردن منو")});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false")}))}
const year=document.querySelector("#year");if(year)year.textContent=new Date().getFullYear();
const searchButton=document.querySelector(".search-trigger");const searchPanel=document.querySelector(".site-search");const searchInput=document.querySelector("#site-search-input");const searchStatus=document.querySelector(".search-status");const closeSearch=document.querySelector(".search-close");
function closeSearchPanel(){if(searchPanel){searchPanel.hidden=true;searchButton?.setAttribute("aria-expanded","false")}}
if(searchButton&&searchPanel){searchButton.addEventListener("click",()=>{const open=searchPanel.hidden;searchPanel.hidden=!open;searchButton.setAttribute("aria-expanded",String(open));if(open)searchInput?.focus()});closeSearch?.addEventListener("click",closeSearchPanel);searchPanel.addEventListener("submit",event=>{event.preventDefault();const query=searchInput.value.trim().toLocaleLowerCase("fa");if(!query){searchStatus.textContent="ابتدا عبارت جست‌وجو را وارد کنید.";return}const candidates=[...document.querySelectorAll("main h1,main h2,main h3,main p,main .domain-card,main .field-pills a")];const match=candidates.find(el=>el.textContent.toLocaleLowerCase("fa").includes(query));document.querySelectorAll(".search-found").forEach(el=>el.classList.remove("search-found"));if(match){match.scrollIntoView({behavior:"smooth",block:"center"});match.classList.add("search-found");searchStatus.textContent="یک نتیجه پیدا شد: "+match.textContent.trim().slice(0,90)}else{searchStatus.textContent="نتیجه‌ای در محتوای فعلی صفحه پیدا نشد."}})}
document.querySelectorAll(".topic-filter").forEach(button=>button.addEventListener("click",()=>{const category=button.dataset.filter;document.querySelectorAll(".topic-filter").forEach(item=>item.classList.toggle("active",item===button));document.querySelectorAll(".article-card").forEach(card=>{card.hidden=category!=="all"&&card.dataset.category!==category})}));
const sections=[...document.querySelectorAll("main section[id]")];const navLinks=[...document.querySelectorAll(".main-nav a")];if("IntersectionObserver"in window&&sections.length&&navLinks.length){const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){navLinks.forEach(link=>link.classList.toggle("active",link.getAttribute("href")==="#"+entry.target.id))}})},{rootMargin:"-25% 0px -65% 0px"});sections.forEach(section=>observer.observe(section))}


// NEORAH knowledge library: live search, category filters and accessible reading dialog
const libraryCards=[...document.querySelectorAll(".library-card")];
const librarySearch=document.querySelector("#library-search");
const libraryCount=document.querySelector("#library-count");
const libraryEmpty=document.querySelector("#library-empty");
let libraryCategory="all";
function filterLibrary(){
  const query=(librarySearch?.value||"").trim().toLocaleLowerCase("fa");
  let visible=0;
  libraryCards.forEach(card=>{
    const haystack=(card.textContent+" "+(card.dataset.librarySearch||"")).toLocaleLowerCase("fa");
    const show=(libraryCategory==="all"||card.dataset.libraryCategory===libraryCategory)&&(!query||haystack.includes(query));
    card.hidden=!show;
    if(show)visible++;
  });
  if(libraryCount)libraryCount.textContent=String(visible);
  if(libraryEmpty)libraryEmpty.hidden=visible!==0;
}
document.querySelectorAll(".library-filter").forEach(button=>button.addEventListener("click",()=>{
  libraryCategory=button.dataset.libraryFilter;
  document.querySelectorAll(".library-filter").forEach(item=>item.classList.toggle("active",item===button));
  filterLibrary();
}));
librarySearch?.addEventListener("input",filterLibrary);
const libraryFiles={
  "cross-section":{title:"آشنایی با اجزای مقطع عرضی راه",sources:[{label:"آیین‌نامه طرح هندسی راه‌های برون‌شهری، ضابطه ۸۰۰-۱ (بازنگری اول، ۱۴۰۳)",url:"https://haftshahraria.com/wp-content/uploads/2025/01/IR-Code0800-1-r1-14030722.pdf"}],body:["مقطع عرضی، نمایی از اجزای راه در صفحه‌ای عمود بر محور مسیر است. شناخت درست این اجزا برای طراحی، نگهداری و ارزیابی ایمنی ضروری است.","اجزای متداول شامل سواره‌رو، خطوط عبور، شانه، میانه (در راه‌های جداشده)، شیب‌های عرضی، آبروهای کناری و اجزای حاشیه‌ای است. همه این اجزا در تمام راه‌ها به یک شکل یا با یک آرایش وجود ندارند.","در بررسی یک مقطع باید نوع راه، سرعت طرح، حجم و ترکیب ترافیک، شرایط اقلیمی، زهکشی، محدودیت‌های توپوگرافی و ضوابط مصوب پروژه هم‌زمان در نظر گرفته شوند."]},
  "geometric-design":{title:"مبانی طراحی هندسی مسیر",sources:[{label:"آیین‌نامه طرح هندسی راه‌های برون‌شهری، ضابطه ۸۰۰-۱ (بازنگری اول، ۱۴۰۳)",url:"https://haftshahraria.com/wp-content/uploads/2025/01/IR-Code0800-1-r1-14030722.pdf"}],body:["طراحی هندسی، تعیین شکل و ابعاد مسیر در پلان، نیمرخ طولی و مقطع عرضی است؛ به‌گونه‌ای که حرکت کاربران با سطح مناسبی از ایمنی، آسایش و کارایی انجام شود.","سرعت طرح، فاصله دید، شعاع قوس افقی، قوس قائم، شیب طولی، هماهنگی مسیر و مقطع عرضی از موضوعات مرتبط‌اند. تصمیم درباره هر یک باید با توجه به سایر اجزا و شرایط واقعی پروژه انجام شود.","اعداد و حدود طراحی تابع رده راه، شرایط پروژه و نشریات و دستورالعمل‌های معتبر و جاری هستند؛ بنابراین این معرفی جایگزین کنترل محاسبات با ضابطه مصوب نیست."]},
  "blackspots":{title:"شناخت و ارزیابی نقاط پرخطر",sources:[{label:"آیین‌نامه مبانی طرح راه ایمن، نشریه ۲۶۷-۱",url:"https://transportsafety.ir/wp-content/uploads/2016/09/Code267-1_r1-950220final.pdf"},{label:"بخشنامه معیارهای هفت‌گانه افزایش ایمنی راه‌ها، سازمان راهداری (۱۳۹۰)",url:"https://transportsafety.ir/wp-content/uploads/2015/07/safetymeasureoad.pdf"}],body:["شناسایی نقطه پرخطر تنها با مشاهده یک تصادف یا یک عامل منفرد کامل نمی‌شود. ارزیابی معتبر به داده‌های کافی، بازه زمانی مشخص و شناخت شرایط ترافیکی و محیطی نیاز دارد.","در بررسی اولیه می‌توان الگوی تصادف‌ها، نوع برخورد، شرایط روشنایی و دید، وضعیت روسازی، هندسه مسیر، دسترسی‌های پیرامونی، سرعت و رفتار کاربران را کنار هم تحلیل کرد.","بازدید میدانی و تطبیق داده‌ها با شرایط فعلی محل اهمیت زیادی دارد. انتخاب اقدام اصلاحی باید پس از تشخیص علت‌ها و بررسی اثربخشی، امکان اجرا و پیامدهای جانبی انجام شود."]},
  "road-reserve":{title:"چارچوب حقوقی حریم راه و ساخت‌وساز پیرامونی",sources:[
    {label:"سامانه ملی قوانین و مقررات کشور؛ مرجع کنترل متن تنقیح‌شده و وضعیت اعتبار مقررات",url:"https://qavanin.ir/"},
    {label:"پایگاه ملی اطلاع‌رسانی قوانین و مقررات کشور",url:"https://dotic.ir/"},
    {label:"قانون ایمنی راه‌ها و راه‌آهن مصوب ۱۳۴۹ با اصلاحات و الحاقات بعدی؛ متن بازنشرشده غیررسمی",url:"https://law-ir.ir/law/cat/867/"},
    {label:"آیین‌نامه اجرایی تبصره (۱) ماده (۱۷) اصلاحی قانون ایمنی راه‌ها و راه‌آهن، مصوب ۱۳۸۱؛ متن بازنشرشده غیررسمی",url:"https://law-ir.ir/law/cat/1886/"}
  ],body:[
    "حریم قانونی راه، محدوده‌ای است که باید بر پایه مصوبات و نقشه‌های مراجع صلاحیت‌دار شناسایی شود. تشخیص آن صرفاً با اندازه‌گیری از لبه آسفالت، مشاهده وضع موجود یا استناد به محدوده طرح شهری ممکن نیست؛ نقشه مصوب، نوع راه و سوابق تعیین یا اصلاح حریم باید بررسی شوند.",
    "در قانون ایمنی راه‌ها و راه‌آهن، ماده ۶ درباره عملیات، مستحدثات، درختکاری، زراعت و حفاری در حریم قانونی و لزوم اخذ مجوز حکم دارد. ماده ۷ نیز مواردی مانند ریختن نخاله و مصالح، استقرار اشیا و تابلو، اخلال در تردد و ایجاد راه دسترسی را در محدوده مقرر منع کرده و برای برخی اقدامات، اخذ اجازه را پیش‌بینی می‌کند.",
    "ماده ۱۷ اصلاحی قانون، موضوع ایجاد مستحدثات در فاصله یکصد متر از انتهای حریم را مطرح می‌کند. جزئیات این محدوده در آیین‌نامه اجرایی مصوب ۱۳۸۱ آمده است؛ از جمله محدودیت‌های وابسته به نوع کاربری، موقعیت ابنیه فنی، نوار تأسیسات زیربنایی، وضعیت شهر یا روستا و شرایط دید. بنابراین تعبیر «ممنوعیت مطلق هر نوع ساخت‌وساز در تمام نوار ۱۰۰ متری» دقیق نیست.",
    "برای بررسی یک پرونده، این مدارک را کنار هم قرار دهید: نوع و طبقه راه؛ آخرین نقشه و مصوبه تعیین حریم؛ مختصات ملک و مستحدثات؛ تاریخ ایجاد بنا یا عملیات؛ مجوزهای صادرشده؛ طرح جامع، تفصیلی یا هادی مرتبط؛ سوابق تملک و تحویل؛ و مکاتبات دستگاه‌های مسئول. سپس انطباق مورد با متن معتبر و جاری قانون و آیین‌نامه بررسی شود.",
    "این مطلب راهنمای آموزشی است، نه نظر حقوقی درباره یک ملک یا پرونده مشخص. متن‌های بازنشرشده برای مطالعه‌اند؛ پیش از هر اقدام اداری یا قضایی، نسخه تنقیح‌شده و آخرین اصلاحات را در سامانه‌های رسمی قوانین کنترل کنید و صلاحیت دستگاه مربوط را با اسناد تحویل و تحول و مقررات خاص همان راه احراز نمایید."
  ]},
  "signs":{title:"علائم و تجهیزات ایمنی راه",sources:[{label:"آیین‌نامه ایمنی راه‌ها، نشریه ۲۶۷-۴: تجهیزات ایمنی راه",url:"https://transportsafety.ir/wp-content/uploads/2015/06/2674.pdf"},{label:"بخشنامه معیارهای هفت‌گانه افزایش ایمنی راه‌ها، سازمان راهداری (۱۳۹۰)",url:"https://transportsafety.ir/wp-content/uploads/2015/07/safetymeasureoad.pdf"}],body:["علائم و تجهیزات ایمنی به کاربران کمک می‌کنند مسیر را بشناسند، خطرها را زودتر تشخیص دهند و رفتار مناسب‌تری انتخاب کنند.","علائم را می‌توان از نظر کارکرد به گروه‌های انتظامی، هشداردهنده و اخباری تقسیم کرد. خط‌کشی، delineator، بازتابنده‌ها، حفاظ‌ها و تجهیزات آرام‌سازی ترافیک نیز هر کدام کاربرد و الزامات خاص خود را دارند.","جانمایی، ابعاد، فاصله نصب، قابلیت دیده‌شدن و نگهداری باید مطابق ضوابط معتبر و شرایط محل کنترل شود. نصب تجهیزات بدون ارزیابی می‌تواند نتیجه نامطلوب داشته باشد."]},
  "road-data":{title:"فناوری‌های هوشمند، داده و مدیریت شبکه راه",sources:[
    {label:"ISO 14813-1:2024؛ حوزه‌ها و گروه‌های خدمات سامانه‌های حمل‌ونقل هوشمند",url:"https://www.iso.org/standard/85840.html"},
    {label:"ISO 14813-5:2020؛ الزامات توصیف معماری سامانه‌های حمل‌ونقل هوشمند",url:"https://www.iso.org/standard/73746.html"},
    {label:"سامانه جامع اطلاع‌رسانی راه‌های کشور (۱۴۱)",url:"https://www.141.ir/"},
    {label:"سازمان راهداری و حمل‌ونقل جاده‌ای",url:"https://www.rmto.ir/"}
  ],body:[
    "سامانه هوشمند حمل‌ونقل (ITS) صرفاً نصب دوربین یا ترددشمار نیست؛ مجموعه‌ای از حسگرها، ارتباطات، داده‌ها، نرم‌افزارها، مراکز مدیریت و خدمات اطلاع‌رسانی است که باید با معماری روشن و رابط‌های قابل تبادل طراحی شوند. استاندارد ISO 14813-1:2024 خدمات ITS را در حوزه‌ها و گروه‌های خدمات سازمان‌دهی می‌کند و ISO 14813-5:2020 به چگونگی توصیف معماری می‌پردازد.",
    "در مدیریت راه، نمونه‌های کاربردی شامل پایش ترافیک و شرایط جوی، دوربین‌های نظارت تصویری، ترددشمارها، ثبت رخدادها، مدیریت حوادث، اطلاع‌رسانی سفر، سامانه‌های اطلاعات مکانی و مدیریت دارایی‌های راه است. سامانه ۱۴۱ نمونه‌ای از خدمات اطلاع‌رسانی وضعیت راه و سفر برای کاربران است.",
    "برای ساخت یک پایگاه داده مکانی قابل اعتماد، هر عارضه باید شناسه یکتا، مختصات با دستگاه مرجع مشخص، نوع عارضه، تاریخ برداشت، روش گردآوری، دقت مکانی، منبع و تاریخ آخرین بازبینی داشته باشد. داده‌های راه، پل، آبرو، تابلو، حفاظ، دسترسی و نقاط حادثه‌خیز باید قابل ردیابی و به‌روزرسانی باشند.",
    "پیش از اتصال سامانه‌ها، قالب داده، واحدها، دستگاه مختصات، واژگان طبقه‌بندی، زمان‌مهر، سطح دسترسی و روش تبادل اطلاعات تعریف شود. داشبورد زیبا بدون کیفیت داده و کنترل خطا، ابزار قابل اتکایی برای تصمیم مدیریتی نیست.",
    "هوش مصنوعی می‌تواند در دسته‌بندی تصاویر، تشخیص اولیه خرابی، استخراج اطلاعات و شناسایی الگوهای ترافیکی کمک کند؛ اما خروجی آن باید با داده میدانی و نظر کارشناس راستی‌آزمایی شود. خطای مدل، سوگیری داده، تغییر شرایط محیطی و نبود داده آموزشی مناسب باید ثبت و مدیریت شوند.",
    "در سامانه‌هایی که تصویر پلاک، اطلاعات مکانی کاربران یا داده‌های سفر را پردازش می‌کنند، حداقل‌سازی داده، محدودکردن دسترسی، تعیین هدف استفاده، نگهداری امن و حذف داده غیرضروری اهمیت دارد. اطلاعات حساس نباید بدون مبنای قانونی و کنترل دسترسی در داشبوردهای عمومی نمایش داده شوند.",
    "برای شروع یک پروژه فناوری راه، مسئله عملیاتی را دقیق تعریف کنید؛ شاخص موفقیت و مالک داده را مشخص کنید؛ وضعیت موجود و کیفیت داده را بسنجید؛ نمونه محدود اجرا کنید؛ خروجی را با واقعیت میدانی مقایسه کنید؛ سپس درباره توسعه سراسری تصمیم بگیرید."
  ]}
};
const libraryDialog=document.querySelector("#library-dialog");
const libraryDialogTitle=document.querySelector("#library-dialog-title");
const libraryDialogBody=document.querySelector("#library-dialog-body");
document.querySelectorAll("[data-library-open]").forEach(button=>button.addEventListener("click",()=>{
  const file=libraryFiles[button.dataset.libraryOpen];
  if(!file||!libraryDialog)return;
  libraryDialogTitle.textContent=file.title;
  libraryDialogBody.replaceChildren(...file.body.map(paragraph=>{const p=document.createElement("p");p.textContent=paragraph;return p;}));
  const sourcesHeading=document.createElement("h3");
  sourcesHeading.className="library-sources-title";
  sourcesHeading.textContent="منابع و مراجع مطالعه";
  const sourcesList=document.createElement("ul");
  sourcesList.className="library-sources";
  if(file.sources?.length){
    file.sources.forEach(source=>{
      const item=document.createElement("li");
      const link=document.createElement("a");
      link.href=source.url;link.target="_blank";link.rel="noopener noreferrer";
      link.textContent=source.label;
      item.append(link);sourcesList.append(item);
    });
  }else{
    const item=document.createElement("li");
    item.textContent="برای این موضوع، پیش از استناد اجرایی یا حقوقی باید آخرین متن رسمی و نسخه لازم‌الاجرا از مرجع صادرکننده بررسی و به این پرونده افزوده شود.";
    sourcesList.append(item);
  }
  libraryDialogBody.append(sourcesHeading,sourcesList);
  libraryDialog.showModal();
}));
document.querySelector(".library-dialog-close")?.addEventListener("click",()=>libraryDialog?.close());
libraryDialog?.addEventListener("click",event=>{if(event.target===libraryDialog)libraryDialog.close();});
filterLibrary();
