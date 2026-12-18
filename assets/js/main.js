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
  "horizontal-curve":{image:"assets/images/visual-horizontal-curve.svg",title:"قوس افقی و انحنای مسیر",sources:[{label:"آیین‌نامه طرح هندسی راه‌های برون‌شهری، ضابطه ۸۰۰-۱ (بازنگری اول، ۱۴۰۳)",url:"https://haftshahraria.com/wp-content/uploads/2025/01/IR-Code0800-1-r1-14030722.pdf"}],body:["قوس افقی بخشی از مسیر در پلان است که دو امتداد مستقیم یا دو جزء متفاوت از محور راه را به‌صورت پیوسته به هم متصل می‌کند. شکل و پارامترهای آن باید با سرعت طرح، دید، شیب عرضی و شرایط محیطی هماهنگ باشد.","در طراحی مسیر، شعاع قوس به‌تنهایی معیار کافی نیست. طول قوس، گذار مناسب از مسیر مستقیم، تأمین دید، هماهنگی با قوس‌های قائم و یکنواختی هندسی مسیر نیز اهمیت دارند.","در بسیاری از طرح‌ها از قوس انتقالی برای تغییر تدریجی انحنا و فراهم‌کردن امکان تغییر تدریجی شیب عرضی استفاده می‌شود. نوع و ابعاد آن باید مطابق ضابطه معتبر و شرایط پروژه تعیین شود.","تصویر همراه صرفاً نمایش مفهومی پلان مسیر است و برای برداشت ابعاد یا تعیین شعاع اجرایی قابل استفاده نیست."]},
  "intersections":{image:"assets/images/visual-intersection.svg",title:"مبانی شناخت تقاطع‌های همسطح",sources:[{label:"آیین‌نامه طرح هندسی راه‌های برون‌شهری، ضابطه ۸۰۰-۱ (بازنگری اول، ۱۴۰۳)",url:"https://haftshahraria.com/wp-content/uploads/2025/01/IR-Code0800-1-r1-14030722.pdf"},{label:"آیین‌نامه مبانی طرح راه ایمن، نشریه ۲۶۷-۱",url:"https://transportsafety.ir/wp-content/uploads/2016/09/Code267-1_r1-950220final.pdf"}],body:["تقاطع همسطح محل تلاقی یا پیوند دو یا چند مسیر در یک تراز است. در این محل، جریان‌های مستقیم، گردش‌ها و عبور عابران ممکن است با یکدیگر تداخل پیدا کنند.","شناخت حجم و ترکیب ترافیک، سرعت‌های عملیاتی، فاصله دید، الگوی گردش‌ها، دسترسی‌های مجاور، سهم وسایل نقلیه سنگین و نیاز کاربران آسیب‌پذیر از داده‌های پایه بررسی است.","طرح هندسی باید مسیرهای حرکت را خوانا و قابل پیش‌بینی کند و تعداد و شدت نقاط تعارض را تا حد امکان مدیریت کند. انتخاب کنترل تقاطع، کانالیزه‌کردن یا چراغ‌گذاری باید بر پایه مطالعه ترافیکی و ضوابط مصوب باشد.","تصویر همراه شماتیک آموزشی یک تقاطع چهارشاخه است؛ پیکان‌ها تنها برای توضیح جریان حرکت‌اند و نقشه اجرایی یا پیشنهاد کنترل ترافیک محسوب نمی‌شوند."]},

  "cross-section":{image:"assets/images/visual-road-cross-section.svg",title:"آشنایی با اجزای مقطع عرضی راه",sources:[{label:"آیین‌نامه طرح هندسی راه‌های برون‌شهری، ضابطه ۸۰۰-۱ (بازنگری اول، ۱۴۰۳)",url:"https://haftshahraria.com/wp-content/uploads/2025/01/IR-Code0800-1-r1-14030722.pdf"}],body:["مقطع عرضی، نمایی از اجزای راه در صفحه‌ای عمود بر محور مسیر است. شناخت درست این اجزا برای طراحی، نگهداری و ارزیابی ایمنی ضروری است.","اجزای متداول شامل سواره‌رو، خطوط عبور، شانه، میانه (در راه‌های جداشده)، شیب‌های عرضی، آبروهای کناری و اجزای حاشیه‌ای است. همه این اجزا در تمام راه‌ها به یک شکل یا با یک آرایش وجود ندارند.","در بررسی یک مقطع باید نوع راه، سرعت طرح، حجم و ترکیب ترافیک، شرایط اقلیمی، زهکشی، محدودیت‌های توپوگرافی و ضوابط مصوب پروژه هم‌زمان در نظر گرفته شوند."]},
  "geometric-design":{image:"assets/images/visual-horizontal-curve.svg",title:"مبانی طراحی هندسی مسیر",sources:[{label:"آیین‌نامه طرح هندسی راه‌های برون‌شهری، ضابطه ۸۰۰-۱ (بازنگری اول، ۱۴۰۳)",url:"https://haftshahraria.com/wp-content/uploads/2025/01/IR-Code0800-1-r1-14030722.pdf"}],body:["طراحی هندسی، تعیین شکل و ابعاد مسیر در پلان، نیمرخ طولی و مقطع عرضی است؛ به‌گونه‌ای که حرکت کاربران با سطح مناسبی از ایمنی، آسایش و کارایی انجام شود.","سرعت طرح، فاصله دید، شعاع قوس افقی، قوس قائم، شیب طولی، هماهنگی مسیر و مقطع عرضی از موضوعات مرتبط‌اند. تصمیم درباره هر یک باید با توجه به سایر اجزا و شرایط واقعی پروژه انجام شود.","اعداد و حدود طراحی تابع رده راه، شرایط پروژه و نشریات و دستورالعمل‌های معتبر و جاری هستند؛ بنابراین این معرفی جایگزین کنترل محاسبات با ضابطه مصوب نیست."]},
  "blackspots":{image:"assets/images/visual-road-safety.svg",title:"شناخت و ارزیابی نقاط پرخطر",sources:[{label:"آیین‌نامه مبانی طرح راه ایمن، نشریه ۲۶۷-۱",url:"https://transportsafety.ir/wp-content/uploads/2016/09/Code267-1_r1-950220final.pdf"},{label:"بخشنامه معیارهای هفت‌گانه افزایش ایمنی راه‌ها، سازمان راهداری (۱۳۹۰)",url:"https://transportsafety.ir/wp-content/uploads/2015/07/safetymeasureoad.pdf"}],body:["شناسایی نقطه پرخطر تنها با مشاهده یک تصادف یا یک عامل منفرد کامل نمی‌شود. ارزیابی معتبر به داده‌های کافی، بازه زمانی مشخص و شناخت شرایط ترافیکی و محیطی نیاز دارد.","در بررسی اولیه می‌توان الگوی تصادف‌ها، نوع برخورد، شرایط روشنایی و دید، وضعیت روسازی، هندسه مسیر، دسترسی‌های پیرامونی، سرعت و رفتار کاربران را کنار هم تحلیل کرد.","بازدید میدانی و تطبیق داده‌ها با شرایط فعلی محل اهمیت زیادی دارد. انتخاب اقدام اصلاحی باید پس از تشخیص علت‌ها و بررسی اثربخشی، امکان اجرا و پیامدهای جانبی انجام شود."]},
  "road-reserve":{image:"assets/images/visual-road-reserve.svg",title:"چارچوب حقوقی حریم راه و ساخت‌وساز پیرامونی",sources:[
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
  "signs":{image:"assets/images/visual-road-safety.svg",title:"علائم و تجهیزات ایمنی راه",sources:[{label:"آیین‌نامه ایمنی راه‌ها، نشریه ۲۶۷-۴: تجهیزات ایمنی راه",url:"https://transportsafety.ir/wp-content/uploads/2015/06/2674.pdf"},{label:"بخشنامه معیارهای هفت‌گانه افزایش ایمنی راه‌ها، سازمان راهداری (۱۳۹۰)",url:"https://transportsafety.ir/wp-content/uploads/2015/07/safetymeasureoad.pdf"}],body:["علائم و تجهیزات ایمنی به کاربران کمک می‌کنند مسیر را بشناسند، خطرها را زودتر تشخیص دهند و رفتار مناسب‌تری انتخاب کنند.","علائم را می‌توان از نظر کارکرد به گروه‌های انتظامی، هشداردهنده و اخباری تقسیم کرد. خط‌کشی، delineator، بازتابنده‌ها، حفاظ‌ها و تجهیزات آرام‌سازی ترافیک نیز هر کدام کاربرد و الزامات خاص خود را دارند.","جانمایی، ابعاد، فاصله نصب، قابلیت دیده‌شدن و نگهداری باید مطابق ضوابط معتبر و شرایط محل کنترل شود. نصب تجهیزات بدون ارزیابی می‌تواند نتیجه نامطلوب داشته باشد."]},
  "road-data":{image:"assets/images/visual-intersection.svg",title:"فناوری‌های هوشمند، داده و مدیریت شبکه راه",sources:[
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
  libraryDialogBody.replaceChildren();
  if(file.image){
    const figure=document.createElement("figure");
    figure.className="library-visual";
    const image=document.createElement("img");
    image.src=file.image;image.alt="تصویر آموزشی: "+file.title;image.loading="lazy";
    figure.append(image);libraryDialogBody.append(figure);
  }
  file.body.forEach(paragraph=>{const p=document.createElement("p");p.textContent=paragraph;libraryDialogBody.append(p);});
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


// NEORAH engineering calculators
const toNumber=value=>{
  const normalized=String(value??"").replace(/[۰-۹]/g,d=>"۰۱۲۳۴۵۶۷۸۹".indexOf(d)).replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[٬،]/g,",").replace(/,/g,"").trim();
  if(!normalized)return NaN;
  return Number(normalized);
};
const fmt=(value,digits=3)=>new Intl.NumberFormat("fa-IR",{maximumFractionDigits:digits}).format(value);
const showResult=(id,html)=>{const node=document.getElementById(id);if(node)node.innerHTML=html;};
document.querySelector("#slope-form")?.addEventListener("submit",event=>{
  event.preventDefault();
  const rise=toNumber(document.querySelector("#slope-rise").value),run=toNumber(document.querySelector("#slope-run").value);
  if(!Number.isFinite(rise)||!Number.isFinite(run)||run<=0){showResult("slope-result","<strong>ورودی نامعتبر</strong><br>اعداد معتبر وارد کنید و طول افقی باید بیشتر از صفر باشد.");return;}
  const percent=rise/run*100,angle=Math.atan(rise/run)*180/Math.PI;
  showResult("slope-result",`<strong>شیب طولی: ${fmt(percent,3)}٪</strong><br>زاویه شیب: ${fmt(angle,3)} درجه<br>نسبت قائم به افقی: ۱ به ${fmt(run/Math.abs(rise||1),2)} ${rise===0?"(مسیر بدون شیب)":""}`);
});
document.querySelector("#distance-form")?.addEventListener("submit",event=>{
  event.preventDefault();
  const e1=toNumber(document.querySelector("#point1-e").value),n1=toNumber(document.querySelector("#point1-n").value),e2=toNumber(document.querySelector("#point2-e").value),n2=toNumber(document.querySelector("#point2-n").value);
  if(![e1,n1,e2,n2].every(Number.isFinite)){showResult("distance-result","<strong>مختصات نامعتبر است.</strong>");return;}
  const de=e2-e1,dn=n2-n1,distance=Math.hypot(de,dn);
  if(distance===0){showResult("distance-result","دو نقطه یکسان هستند؛ فاصله و آزیموت تعریف نمی‌شود.");return;}
  const azimuth=(Math.atan2(de,dn)*180/Math.PI+360)%360;
  showResult("distance-result",`<strong>فاصله افقی: ${fmt(distance,3)} متر</strong><br>آزیموت از نقطه اول به دوم: ${fmt(azimuth,4)}°<br>ΔE: ${fmt(de,3)} متر | ΔN: ${fmt(dn,3)} متر`);
});
document.querySelector("#area-form")?.addEventListener("submit",event=>{
  event.preventDefault();
  const lines=document.querySelector("#area-points").value.trim().split(/\n+/).map(line=>line.trim()).filter(Boolean);
  const points=lines.map(line=>line.split(/[;\s,]+/).filter(Boolean).map(toNumber));
  if(points.length<3||points.some(pair=>pair.length!==2||!pair.every(Number.isFinite))){showResult("area-result","<strong>داده نامعتبر است.</strong><br>حداقل سه سطر با دو عدد E و N در هر سطر وارد کنید.");return;}
  const origin=points[0],local=points.map(([e,n])=>[e-origin[0],n-origin[1]]);
  let twiceArea=0;
  for(let i=0;i<local.length;i++){const a=local[i],b=local[(i+1)%local.length];twiceArea+=a[0]*b[1]-b[0]*a[1];}
  const area=Math.abs(twiceArea)/2;
  if(area===0){showResult("area-result","<strong>مساحت صفر است.</strong><br>ترتیب یا مختصات رأس‌ها را بررسی کنید.");return;}
  showResult("area-result",`<strong>مساحت: ${fmt(area,3)} مترمربع</strong><br>معادل ${fmt(area/10000,5)} هکتار<br>تعداد رأس‌های محاسبه‌شده: ${fmt(points.length,0)}`);
});
const conversions={
 "m-ft":{factor:3.280839895,unit:"فوت"},"ft-m":{factor:0.3048,unit:"متر"},
 "km-m":{factor:1000,unit:"متر"},"m-km":{factor:0.001,unit:"کیلومتر"},
 "m2-ha":{factor:0.0001,unit:"هکتار"},"ha-m2":{factor:10000,unit:"مترمربع"},
 "pct-deg":{convert:v=>Math.atan(v/100)*180/Math.PI,unit:"درجه"},
 "deg-pct":{convert:v=>Math.tan(v*Math.PI/180)*100,unit:"درصد"}
};
document.querySelector("#unit-form")?.addEventListener("submit",event=>{
  event.preventDefault();
  const value=toNumber(document.querySelector("#unit-value").value),key=document.querySelector("#unit-conversion").value,conversion=conversions[key];
  if(!Number.isFinite(value)||!conversion){showResult("unit-result","<strong>مقدار ورودی معتبر نیست.</strong>");return;}
  const result=conversion.convert?conversion.convert(value):value*conversion.factor;
  if(!Number.isFinite(result)){showResult("unit-result","نتیجه قابل محاسبه نیست؛ ورودی را بررسی کنید.");return;}
  showResult("unit-result",`<strong>نتیجه: ${fmt(result,6)} ${conversion.unit}</strong>`);
});


// WGS 84 / UTM conversions (Transverse Mercator, EPSG method 9807 series)
const WGS84_A=6378137;
const WGS84_F=1/298.257223563;
const WGS84_E2=WGS84_F*(2-WGS84_F);
const UTM_K0=0.9996;
const DEG=Math.PI/180;
function utmZoneFor(lat,lon){
  let zone=Math.min(60,Math.floor((lon+180)/6)+1);
  // Standard UTM special zones for Norway and Svalbard.
  if(lat>=56&&lat<64&&lon>=3&&lon<12)zone=32;
  if(lat>=72&&lat<=84){
    if(lon>=0&&lon<9)zone=31;
    else if(lon>=9&&lon<21)zone=33;
    else if(lon>=21&&lon<33)zone=35;
    else if(lon>=33&&lon<42)zone=37;
  }
  return zone;
}
function geographicToUtm(latitude,longitude){
  if(!Number.isFinite(latitude)||!Number.isFinite(longitude)||latitude< -80||latitude>84||longitude< -180||longitude>180)throw new Error("عرض باید بین ۸۰- تا ۸۴ و طول بین ۱۸۰- تا ۱۸۰ درجه باشد.");
  const lat=latitude*DEG,lon=longitude*DEG,zone=utmZoneFor(latitude,longitude);
  const lon0=((zone-1)*6-180+3)*DEG;
  const ep2=WGS84_E2/(1-WGS84_E2),sinLat=Math.sin(lat),cosLat=Math.cos(lat),tanLat=Math.tan(lat);
  const N=WGS84_A/Math.sqrt(1-WGS84_E2*sinLat*sinLat);
  const T=tanLat*tanLat,C=ep2*cosLat*cosLat,A=cosLat*(lon-lon0);
  const e4=WGS84_E2*WGS84_E2,e6=e4*WGS84_E2;
  const M=WGS84_A*((1-WGS84_E2/4-3*e4/64-5*e6/256)*lat-(3*WGS84_E2/8+3*e4/32+45*e6/1024)*Math.sin(2*lat)+(15*e4/256+45*e6/1024)*Math.sin(4*lat)-(35*e6/3072)*Math.sin(6*lat));
  const easting=500000+UTM_K0*N*(A+(1-T+C)*Math.pow(A,3)/6+(5-18*T+T*T+72*C-58*ep2)*Math.pow(A,5)/120);
  let northing=UTM_K0*(M+N*tanLat*(A*A/2+(5-T+9*C+4*C*C)*Math.pow(A,4)/24+(61-58*T+T*T+600*C-330*ep2)*Math.pow(A,6)/720));
  const hemisphere=latitude>=0?"N":"S";
  if(latitude<0)northing+=10000000;
  return {easting,northing,zone,hemisphere,centralMeridian:(zone-1)*6-180+3};
}
function utmToGeographic(easting,northing,zone,hemisphere){
  if(!Number.isFinite(easting)||!Number.isFinite(northing)||!Number.isInteger(zone)||zone<1||zone>60||!["N","S"].includes(hemisphere))throw new Error("زون باید عدد صحیح ۱ تا ۶۰ و نیم‌کره N یا S باشد.");
  if(easting<100000||easting>900000||northing<0||northing>10000000)throw new Error("مقادیر E یا N خارج از بازه معمول مختصات UTM هستند؛ واحد و ورودی را کنترل کنید.");
  const x=easting-500000,y=northing-(hemisphere==="S"?10000000:0);
  const ep2=WGS84_E2/(1-WGS84_E2),e1=(1-Math.sqrt(1-WGS84_E2))/(1+Math.sqrt(1-WGS84_E2));
  const M=y/UTM_K0,mu=M/(WGS84_A*(1-WGS84_E2/4-3*Math.pow(WGS84_E2,2)/64-5*Math.pow(WGS84_E2,3)/256));
  const phi1=mu+(3*e1/2-27*Math.pow(e1,3)/32)*Math.sin(2*mu)+(21*e1*e1/16-55*Math.pow(e1,4)/32)*Math.sin(4*mu)+(151*Math.pow(e1,3)/96)*Math.sin(6*mu)+(1097*Math.pow(e1,4)/512)*Math.sin(8*mu);
  const sin1=Math.sin(phi1),cos1=Math.cos(phi1),tan1=Math.tan(phi1);
  const N1=WGS84_A/Math.sqrt(1-WGS84_E2*sin1*sin1);
  const R1=WGS84_A*(1-WGS84_E2)/Math.pow(1-WGS84_E2*sin1*sin1,1.5);
  const T1=tan1*tan1,C1=ep2*cos1*cos1,D=x/(N1*UTM_K0);
  const latitude=phi1-(N1*tan1/R1)*(D*D/2-(5+3*T1+10*C1-4*C1*C1-9*ep2)*Math.pow(D,4)/24+(61+90*T1+298*C1+45*T1*T1-252*ep2-3*C1*C1)*Math.pow(D,6)/720);
  const longitude0=((zone-1)*6-180+3)*DEG;
  const longitude=longitude0+(D-(1+2*T1+C1)*Math.pow(D,3)/6+(5-2*C1+28*T1-3*C1*C1+8*ep2+24*T1*T1)*Math.pow(D,5)/120)/cos1;
  const latDeg=latitude/DEG,lonDeg=longitude/DEG;
  if(latDeg< -80.0001||latDeg>84.0001||lonDeg< -180.0001||lonDeg>180.0001)throw new Error("مختصات تبدیل‌شده بیرون از محدوده UTM است؛ زون و نیم‌کره را بررسی کنید.");
  return {latitude:latDeg,longitude:lonDeg};
}
document.querySelector("#geo-utm-form")?.addEventListener("submit",event=>{
  event.preventDefault();
  try{
    const lat=toNumber(document.querySelector("#geo-lat").value),lon=toNumber(document.querySelector("#geo-lon").value);
    const result=geographicToUtm(lat,lon);
    showResult("geo-utm-result",`<strong>زون ${result.zone}${result.hemisphere}</strong><br>E = ${fmt(result.easting,3)} متر<br>N = ${fmt(result.northing,3)} متر<br>نصف‌النهار مرکزی: ${fmt(result.centralMeridian,0)}°<br><button type="button" class="tool-copy" data-copy-text="${result.easting.toFixed(3)}, ${result.northing.toFixed(3)}, ${result.zone}${result.hemisphere}">کپی مختصات UTM</button>`);
  }catch(error){showResult("geo-utm-result",`<strong>خطا:</strong> ${error.message}`);}
});
document.querySelector("#utm-geo-form")?.addEventListener("submit",event=>{
  event.preventDefault();
  try{
    const zone=toNumber(document.querySelector("#utm-zone").value),hemisphere=document.querySelector("#utm-hemisphere").value;
    const e=toNumber(document.querySelector("#utm-easting").value),n=toNumber(document.querySelector("#utm-northing").value);
    const result=utmToGeographic(e,n,zone,hemisphere);
    showResult("utm-geo-result",`<strong>مختصات جغرافیایی</strong><br>عرض: ${fmt(result.latitude,8)}°<br>طول: ${fmt(result.longitude,8)}°<br>سیستم: WGS84 / UTM Zone ${zone}${hemisphere}<br><button type="button" class="tool-copy" data-copy-text="${result.latitude.toFixed(8)}, ${result.longitude.toFixed(8)}">کپی مختصات جغرافیایی</button>`);
  }catch(error){showResult("utm-geo-result",`<strong>خطا:</strong> ${error.message}`);}
});
document.addEventListener("click",event=>{
  const button=event.target.closest("[data-copy-text]");
  if(!button)return;
  const value=button.getAttribute("data-copy-text");
  if(navigator.clipboard?.writeText){navigator.clipboard.writeText(value).then(()=>{button.textContent="کپی شد";}).catch(()=>{button.textContent="کپی خودکار در دسترس نیست";});}
  else{button.textContent="کپی خودکار در دسترس نیست";}
});


// Earthwork quantities: average end-area series and prismoidal interval
function parseEarthworkRows(raw,columns){
  const rows=raw.trim().split(/\n+/).map(line=>line.trim()).filter(Boolean).map(line=>line.split(/[;,\t ]+/).map(toNumber));
  if(rows.length<2||rows.some(row=>row.length!==columns||row.some(v=>!Number.isFinite(v))))throw new Error("حداقل دو سطر کامل با تعداد ستون‌های درست وارد کنید؛ جداکننده ستون‌ها ویرگول باشد.");
  return rows;
}
function averageEndArea(a1,a2,length){return ((a1+a2)/2)*length;}
function prismoidalVolume(a1,am,a2,length){return (length/6)*(a1+4*am+a2);}
document.querySelector("#earthwork-series-form")?.addEventListener("submit",event=>{
  event.preventDefault();
  const resultNode=document.querySelector("#earthwork-series-result");
  const tableNode=document.querySelector("#earthwork-table-wrap");
  try{
    const rows=parseEarthworkRows(document.querySelector("#earthwork-sections").value,3);
    if(rows.some(row=>row[1]<0||row[2]<0))throw new Error("مساحت‌ها نمی‌توانند منفی باشند.");
    for(let i=1;i<rows.length;i++)if(rows[i][0]<=rows[i-1][0])throw new Error("کیلومتراژ مقاطع باید به ترتیب افزایشی و بدون تکرار باشد.");
    let cut=0,fill=0;
    const detail=rows.slice(1).map((row,i)=>{
      const prev=rows[i],length=row[0]-prev[0];
      const cutV=averageEndArea(prev[1],row[1],length),fillV=averageEndArea(prev[2],row[2],length);
      cut+=cutV;fill+=fillV;
      return {from:prev[0],to:row[0],length,cutV,fillV};
    });
    const tableRows=detail.map(item=>`<tr><td>${fmt(item.from,2)} تا ${fmt(item.to,2)}</td><td>${fmt(item.length,2)}</td><td>${fmt(item.cutV,3)}</td><td>${fmt(item.fillV,3)}</td></tr>`).join("");
    tableNode.hidden=false;
    tableNode.innerHTML=`<table class="earthwork-table"><thead><tr><th>بازه کیلومتراژ (متر)</th><th>طول</th><th>خاکبرداری (م³)</th><th>خاکریزی (م³)</th></tr></thead><tbody>${tableRows}</tbody></table>`;
    resultNode.innerHTML=`<strong>خاکبرداری کل: ${fmt(cut,3)} مترمکعب</strong><br><strong>خاکریزی کل: ${fmt(fill,3)} مترمکعب</strong><br>اختلاف حجمی (خاکبرداری منهای خاکریزی): ${fmt(cut-fill,3)} مترمکعب<br>تعداد بازه‌های محاسبه‌شده: ${fmt(detail.length,0)}`;
  }catch(error){tableNode.hidden=true;tableNode.innerHTML="";resultNode.innerHTML=`<strong>خطا:</strong> ${error.message}`;}
});
document.querySelector("#earthwork-prismoid-form")?.addEventListener("submit",event=>{
  event.preventDefault();
  const ids=["prism-length","cut-a1","cut-am","cut-a2","fill-a1","fill-am","fill-a2"];
  const values=ids.map(id=>toNumber(document.getElementById(id).value));
  if(values.some(v=>!Number.isFinite(v))||values[0]<=0||values.slice(1).some(v=>v<0)){
    showResult("earthwork-prismoid-result","<strong>ورودی نامعتبر است.</strong><br>طول باید مثبت و همه مساحت‌ها صفر یا مثبت باشند.");return;
  }
  const [length,ca1,cam,ca2,fa1,fam,fa2]=values;
  const cut=prismoidalVolume(ca1,cam,ca2,length),fill=prismoidalVolume(fa1,fam,fa2,length);
  showResult("earthwork-prismoid-result",`<strong>حجم منشوری خاکبرداری: ${fmt(cut,3)} مترمکعب</strong><br><strong>حجم منشوری خاکریزی: ${fmt(fill,3)} مترمکعب</strong><br>اختلاف حجمی (خاکبرداری منهای خاکریزی): ${fmt(cut-fill,3)} مترمکعب`);
});
