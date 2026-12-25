/* Past work and clients, shared by index.html and work.html.
   Images: assets/work/<id>/cover.webp, 01.webp, 02.webp… (px = size of each design)
   Logos:  assets/clients/<id>.webp */
(()=>{
const WORK=[
 {"id":"al-nasser","c":"social","ar":"شركة الناصر","en":"Al Nasser","dar":"حملات إضاءة ومنزل ذكي في السعودية. المنتج هو البطل، والتصميم يوضح كيف تغيّر الإضاءة المدروسة مساحات البيت.","den":"Lighting and smart-home campaigns in Saudi Arabia. Product-led compositions show how thoughtful lighting transforms everyday spaces.","px":["591x740","1280x1600","1280x1600","1280x1600","1280x1600","1280x1600","1280x1600","1280x1600","1280x1600","1280x1600","1280x1600","1280x1600","1280x1600"]},
 {"id":"aggarly","c":"brand","ar":"Aggarly","en":"Aggarly","dar":"سوق عقاري يخدم قطر ومصر. هوية بصرية يقودها الأخضر، تشمل نظام الشعار والخطوط وتطبيقات العلامة والواجهات الرقمية.","den":"A real estate marketplace serving Qatar and Egypt. A green-led identity with a logo system, typography, brand applications and digital touchpoints.","px":["1400x716","1264x704","1264x704","1264x704","1264x704","1264x704","1264x704","1264x704","1264x704","1264x704","1264x704","1264x704","1264x704"]},
 {"id":"hissatech","c":"social","ar":"حصتك","en":"HissaTech","dar":"منصة سعودية للاستثمار العقاري. لغة بصرية خضراء مميزة تجمع بين الفرص العقارية والتوعية الاستثمارية وقصة العلامة.","den":"A Saudi real estate investment platform. A distinctive green visual language connects property opportunities, investment education and brand storytelling.","px":["1280x1600","1281x1600","1280x1600","1280x1600","1280x1600","1280x1600","1280x1600","1280x1600","1280x1600","1280x1600","1280x1600"]},
 {"id":"jahez","c":"social","ar":"جاهز","en":"Jahez","dar":"تطبيق توصيل طلبات في السعودية. حملات جريئة وتصاميم عروض مصممة لقنوات السوشيال ميديا.","den":"An online order delivery app in Saudi Arabia. Bold campaign visuals and promotional compositions designed for social channels.","px":["1400x1400","1400x1394","954x1186","956x1186","952x1186"]},
 {"id":"savvy","c":"social","ar":"سافي","en":"Savvy","dar":"شركة ألعاب ورياضات إلكترونية في السعودية. تصاميم غامرة بألوان نابضة من عالم الألعاب.","den":"A games and esports company in Saudi Arabia. Immersive, vibrant social visuals built around gaming.","px":["968x970","970x970","966x970","968x970","970x970","966x970"]},
 {"id":"ninja","c":"social","ar":"نينجا","en":"Ninja","dar":"خدمة طلب طعام وتسوق إلكتروني في السعودية. حملات يقودها المنتج للأكل والبقالة والاحتياجات اليومية.","den":"An online food ordering and e-commerce service in Saudi Arabia. Product-led campaigns for food, groceries and everyday essentials.","px":["968x970","970x970","966x970","968x970","970x970","966x970","968x970","970x970","966x970"]},
 {"id":"flyday","c":"social","ar":"فلاي دي","en":"Flyday","dar":"تطبيق حجز تذاكر سفر وفنادق في السعودية. حملات تقودها الوجهات وتصاميم عروض السفر.","den":"A travel tickets and hotel booking app in Saudi Arabia. Destination-led campaigns and promotional travel visuals.","px":["968x970","970x970","966x970","968x970","970x970","966x970"]},
 {"id":"strichpunkt","c":"brand","ar":"Strichpunkt","en":"Strichpunkt","dar":"مطوّر مواقع وتطبيقات في ألمانيا. هوية بصرية كاملة من بناء الشعار والخطوط إلى المطبوعات والتطبيقات الرقمية.","den":"A web and app developer in Germany. A complete visual identity, from logo construction and typography to stationery and digital applications.","px":["1400x716","1264x704","1264x704","1264x704","1264x704","1264x704","1264x704","1264x704","1264x704","1264x704","1264x704","1264x704","1264x704"]},
 {"id":"hissatech-prime","c":"social","ar":"حصتك برايم","en":"HissaTech Prime","dar":"حملات استثمار عقاري بالكحلي والذهبي، تشرح التملك الكامل والفرص المختارة وإدارة الأصول.","den":"Real estate investment campaigns in navy and gold, covering full property ownership, curated opportunities and asset management.","px":["1280x1600","1280x1600","1280x1600","1280x1600","1280x1600","1280x1600","1280x1600","1280x1600","1280x1600","1280x1600","1280x1600","1280x1600","1280x1600","1280x1600","1280x1600"]},
 {"id":"nami-pay","c":"social","ar":"نامي","en":"Nami Pay","dar":"تطبيق حلول وخدمات مالية في السعودية. تصاميم تحوّل مزايا الدفع لقصص واضحة محورها المنتج.","den":"A financial solutions and services app in Saudi Arabia. Visuals translate payment features into clear, product-focused stories.","px":["1400x1400","1400x1394","1400x1400","1400x1394"]},
 {"id":"kafaa","c":"social","ar":"كفاءة المالية","en":"Kafa’a","dar":"شركة مالية في السعودية. محتوى عن الاستثمار ونمو الأعمال والتعريف بالخدمات.","den":"A financial company in Saudi Arabia. Social content built around finance, business growth and service communication.","px":["954x1186","956x1186","952x1186","954x1186","956x1186","952x1186"]},
 {"id":"rascals","c":"brand","ar":"Rascals","en":"Rascals","dar":"متجر ملابس أطفال في مصر. هوية مرحة تشمل الشعار ودليل العلامة والمطبوعات والتغليف وملصقات الملابس.","den":"A children’s clothing store in Egypt. A playful identity spanning the logo, brand guidelines, stationery, packaging and apparel.","px":["1400x716","1264x704","1264x704","1264x704","1264x704","1264x704","1264x704","1264x704","1264x704"]},
 {"id":"nayifat","c":"social","ar":"النايفات","en":"Al Nayifat","dar":"شركة تمويل في السعودية. حملات واضحة بألوان فاتحة لمنتجات وخدمات التمويل.","den":"A financial company in Saudi Arabia. Clear, light-toned campaign visuals for financing products and services.","px":["954x1186","956x1186","952x1186","954x1186","956x1186","952x1186"]},
 {"id":"salamatak","c":"social","ar":"سلامتك","en":"Salamatak","dar":"برنامج موجّه للأسرة في السعودية. محتوى توعوي ملوّن بشخصيات مرسومة ومعلومات سهلة.","den":"A family-focused program in Saudi Arabia. Colourful educational content with illustrated characters and accessible information.","px":["954x1186","956x1186","952x1186","954x1186","956x1186","952x1186","954x1186","956x1186","952x1186"]},
 {"id":"welayah","c":"social","ar":"الهيئة العامة للولاية","en":"Welayah","dar":"جهة حكومية في السعودية. معلومات للجمهور بلغة بصرية ثابتة من الأخضر والذهبي.","den":"A governmental organization in Saudi Arabia. Public information presented through a consistent green and gold visual language.","px":["968x970","970x970","966x970","968x970","970x970","966x970","968x970","970x970","966x970"]},
 {"id":"pilgrim-experience","c":"layout","ar":"برنامج خدمة ضيوف الرحمن","en":"Pilgrim Experience Program","dar":"تواصل خدمات الحج في السعودية. تصاميم طويلة توازن بين الخط العربي والصورة وترتيب المعلومات.","den":"Hajj services communications in Saudi Arabia. Long-form layouts balance Arabic typography, imagery and information hierarchy.","px":["826x1584","860x1584","824x1584","826x1584","830x1584","824x1584"]},
 {"id":"alinma-pay","c":"social","ar":"الإنماء باي","en":"Alinma Pay","dar":"تطبيق تحويل أموال في السعودية. تصاميم تبرز الخدمات المالية من خلال المنتج نفسه.","den":"A money transfer app in Saudi Arabia. Product-focused compositions that highlight financial services.","px":["968x970","970x970","966x970"]},
 {"id":"selected-logos","c":"brand","ar":"شعارات مختارة","en":"Selected logos","dar":"مجموعة شعارات لأنشطة مختلفة، بين الرموز المميزة والشعارات الكتابية.","den":"A collection of logos across different industries, exploring distinctive symbols and wordmarks.","px":["345x130","385x130","330x130","290x130","345x170","385x170","330x170","290x170","345x185","385x185","330x185","290x185"]},
 {"id":"moc-libraries","c":"social","ar":"مكتبات وزارة الثقافة","en":"MOC Libraries","dar":"جهة ثقافية في السعودية. تصاميم تحتفي بالقراءة والثقافة واللغة العربية.","den":"A cultural institution in Saudi Arabia. Social media communications celebrating reading, culture and the Arabic language.","px":["1400x1400","1400x1394"]},
 {"id":"libraries-commission","c":"layout","ar":"هيئة المكتبات","en":"Libraries Commission","dar":"جهة وطنية للقراءة والثقافة في السعودية. تصاميم تحريرية تجمع الكتب والقصص الثقافية في شكل واحد متماسك.","den":"A national reading and culture organization in Saudi Arabia. Editorial layouts bring books and cultural stories into a cohesive format.","px":["826x1584","860x1584","824x1584"]},
 {"id":"telecom-forum","c":"social","ar":"منتدى شركات الاتصالات","en":"Telecom Forum","dar":"منصة تعاون بين شركات الاتصالات السعودية. تصاميم للحوار والمشاركة في القطاع.","den":"A collaborative platform between Saudi telecom companies. Social communications for industry dialogue and participation.","px":["968x970","970x970","966x970"]},
 {"id":"ntsc","c":"layout","ar":"المركز الوطني لسلامة النقل","en":"National Transport Safety Center","dar":"مشروع سلامة النقل في السعودية. تصاميم معلومات ترتب إرشادات السلامة بالخط والرسم.","den":"A transport safety project in Saudi Arabia. Information-led layouts present safety guidance through structured typography and illustration.","px":["826x1584","860x1584","824x1584"]},
 {"id":"mk-dental","c":"social","ar":"عيادة مصطفى خضر للأسنان","en":"MK Dental Care House","dar":"عيادة أسنان في السعودية. تصاميم تعرّف بالعلاجات وخدمات العناية بالأسنان.","den":"A dental clinic in Saudi Arabia. Healthcare visuals presenting treatments and dental care services.","px":["968x970","970x970","966x970"]}
];
const CLIENTS=["al-nasser","jahez","savvy","ninja","hissatech","nayifat","alinma-pay","flyday","kafaa","nami-pay","aggarly","hissatech-prime","telecom-forum","salamatak","cultural-house","welayah","pilgrim-experience","ntsc","rascals","strichpunkt","mk-dental"];
const LOGO={"moc-libraries":"cultural-house","libraries-commission":"cultural-house","selected-logos":""};
const NAMES={"cultural-house":{ar:"بيت الثقافة",en:"The Cultural House"}};
const BRIEF={social:"graphic",brand:"branding",layout:"graphic"};
const X={
 clients:{ar:"علامات اشتغلنا معها",en:"Brands we have worked with"},
 cats:{ar:{all:"الكل",social:"سوشيال ميديا",brand:"هوية وشعارات",layout:"تصميم معلومات"},en:{all:"All",social:"Social media",brand:"Branding and logos",layout:"Layout"}},
 filter:{ar:"نوع العمل",en:"Type of work"},
 next:{ar:"مشروعك الجاي هنا",en:"Your project goes here"},cta:{ar:"ابدأ مشروعك",en:"Start a project"},
 same:{ar:"ابدأ مشروع مشابه",en:"Start a similar project"},
 close:{ar:"إغلاق",en:"Close"},prevP:{ar:"المشروع السابق",en:"Previous project"},nextP:{ar:"المشروع التالي",en:"Next project"}
};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pad=n=>String(n).padStart(2,"0");

/* o.lang() -> "ar"|"en"; o.limit: projects shown under "All"; o.links: give each project its own #address;
   o.start(serviceId|null): open the brief */
window.OAWork=o=>{
 const $=i=>document.getElementById(i),t=k=>X[k][o.lang()];
 const name=w=>w[o.lang()];
 const count=n=>o.lang()==="en"?`${n} designs`:n===2?"تصميمان":n<=10?`${n} تصاميم`:`${n} تصميم`;
 let f="all",id=null;
 const shown=()=>WORK.filter(w=>f==="all"||w.c===f);
 document.body.insertAdjacentHTML("beforeend",`<dialog class="wd" id="wd" aria-labelledby="wdT"><div class="bf"><div class="bh"><span class="tag" id="wdC"></span><button class="x" type="button" id="wdX">×</button></div><div class="bb" id="wdB"></div><div class="bft"><button class="btn sq" type="button" id="wdP"><span class="arr" aria-hidden="true">←</span></button><button class="btn sq" type="button" id="wdN"><span class="arr" aria-hidden="true">→</span></button><span class="sp"></span><button class="btn go" type="button" id="wdGo"></button></div></div></dialog>`);
 const dlg=$("wd");
 function draw(){
  $("clH").textContent=t("clients");
  $("cl").innerHTML=CLIENTS.map(c=>`<li><img src="assets/clients/${c}.webp" alt="${esc(name(NAMES[c]||WORK.find(w=>w.id===c)))}" decoding="async"></li>`).join("");
  const cats=t("cats"),list=shown(),cut=o.limit&&f==="all";
  $("wf").setAttribute("aria-label",t("filter"));
  $("wf").innerHTML=Object.keys(cats).map(k=>`<button type="button" data-f="${k}" aria-pressed="${f===k}">${cats[k]}${o.limit?"":` <span class="n">${k==="all"?WORK.length:WORK.filter(w=>w.c===k).length}</span>`}</button>`).join("");
  $("wg").innerHTML=(cut?list.slice(0,o.limit):list).map(w=>`<button class="wc${w.c==="brand"?" wide":""}" type="button" data-w="${w.id}"><span class="im"><img src="assets/work/${w.id}/cover.webp" alt="" loading="lazy" decoding="async"></span><span><b>${esc(name(w))}</b><small>${cats[w.c]} · ${count(w.px.length)}</small></span></button>`).join("")+
   (cut?"":`<button class="wc cta" type="button" data-w-start><span class="im">${t("next")}</span><span><b>${t("cta")}</b></span></button>`);
  if(dlg.open)drawProject();
 }
 function drawProject(){
  const w=WORK.find(x=>x.id===id),logo=LOGO[id]??id;
  $("wdC").textContent=`${t("cats")[w.c]} · ${count(w.px.length)}`;
  $("wdX").setAttribute("aria-label",t("close"));$("wdP").setAttribute("aria-label",t("prevP"));$("wdN").setAttribute("aria-label",t("nextP"));
  $("wdGo").textContent=t("same");
  $("wdB").innerHTML=`<div class="wi"><div><h2 id="wdT">${esc(name(w))}</h2><p>${esc(o.lang()==="ar"?w.dar:w.den)}</p></div>${logo?`<img class="wlogo" src="assets/clients/${logo}.webp" alt="">`:""}</div>`+
   `<div class="wp${id==="selected-logos"?" logos":w.c==="brand"?" wide":""}">${w.px.map((p,i)=>{const[a,b]=p.split("x");return`<img src="assets/work/${id}/${pad(i+1)}.webp" width="${a}" height="${b}" alt="${esc(name(w))} ${i+1}" loading="lazy" decoding="async">`}).join("")}</div>`;
 }
 function open(x){
  if(!WORK.some(w=>w.id===x))return;
  id=x;drawProject();if(!dlg.open)dlg.showModal();$("wdB").scrollTop=0;
  if(o.links)history.replaceState(null,"","#"+x);
 }
 const step=d=>{let l=shown();if(!l.some(w=>w.id===id))l=WORK;open(l[(l.findIndex(w=>w.id===id)+d+l.length)%l.length].id)};
 $("wf").addEventListener("click",e=>{const b=e.target.closest("[data-f]");if(!b)return;f=b.dataset.f;draw();$("wf").querySelector(`[data-f="${f}"]`).focus()});
 $("wg").addEventListener("click",e=>{if(e.target.closest("[data-w-start]")){o.start(null);return}const b=e.target.closest("[data-w]");if(b)open(b.dataset.w)});
 $("wdP").addEventListener("click",()=>step(-1));$("wdN").addEventListener("click",()=>step(1));
 $("wdX").addEventListener("click",()=>dlg.close());
 dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
 dlg.addEventListener("close",()=>{if(o.links)history.replaceState(null,"",location.pathname+location.search)});
 $("wdGo").addEventListener("click",()=>{const s=BRIEF[WORK.find(w=>w.id===id).c];dlg.close();o.start(s)});
 if(o.links){const go=()=>{const x=location.hash.slice(1);if(x)open(x)};addEventListener("hashchange",go);setTimeout(go)}
 return{draw};
};
})();
