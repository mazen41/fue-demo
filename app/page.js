"use client";
import {useMemo,useState,useEffect} from "react";
const WA="201030307781";
const img=id=>`https://images.unsplash.com/photo-${id}?q=80&w=1400&auto=format&fit=crop`;
const PIECES=[
{id:1,room:"living",en:"Arc Modular Sofa",ar:"كنبة أرك موديولر",base:148000,img:"1555041469-a586c61ea9bc",enD:"Curved bouclé modules, made to your wall length.",arD:"وحدات بوكليه منحنية على مقاس حائطك.",tag:"Signature"},
{id:2,room:"living",en:"Knotted Rope Lounge Set",ar:"طقم الحبل المعقود",base:96500,img:"1586023492125-27b2c045efd7",enD:"FUE's braided statement — olive, terracotta or mustard.",arD:"قطعة FUE الأيقونية المضفّرة — زيتوني أو طيني أو خردلي.",tag:"Icon"},
{id:3,room:"living",en:"Marble Wall Sectional",ar:"ركنة حائط الرخام",base:172000,img:"1616486338812-3dadae4b4ace",enD:"Low sectional against a book-matched marble plane.",arD:"ركنة منخفضة أمام حائط رخام متناظر.",tag:""},
{id:4,room:"bedroom",en:"Scallop Tufted Bed",ar:"سرير سكالوب مبطّن",base:118000,img:"1567016432779-094069958ea5",enD:"High tufted headboard, rounded footboard, marble nightstands.",arD:"ظهر عالٍ مبطّن وكومودينو رخام بمقابض ذهبية.",tag:"Signature"},
{id:5,room:"bedroom",en:"Sage Channel Bed",ar:"سرير سيج مخطّط",base:104000,img:"1616594039964-ae9021a400a0",enD:"Continuous sage upholstery, solid slat base.",arD:"تنجيد سيج متصل وقاعدة شرائح خشب طبيعي.",tag:""},
{id:6,room:"bedroom",en:"Ivory Bouclé Bed",ar:"سرير بوكليه عاجي",base:99000,img:"1616137466211-f939a420be84",enD:"Tubular rounded frame — choose from the swatch fan.",arD:"إطار دائري أنبوبي — اختر من مروحة الأقمشة.",tag:""},
{id:7,room:"dining",en:"Oval Gold-Base Dining, 6",ar:"سفرة بيضاوية قاعدة ذهبية، ٦",base:136000,img:"1617806118233-18e1de247200",enD:"Black glass or white marble on a sculptural gold base.",arD:"زجاج أسود أو رخام أبيض على قاعدة ذهبية نحتية.",tag:"Signature"},
{id:8,room:"dining",en:"Quilted Chair Dining, 8",ar:"سفرة كراسي مبطّنة، ٨",base:158000,img:"1600210492486-724fe5c67fb0",enD:"Quilted backs, nailhead trim, gold-textured sideboard.",arD:"ظهور مبطّنة وبوفيه بملمس ذهبي.",tag:""},
{id:9,room:"dining",en:"Burgundy Leather Dining",ar:"سفرة جلد عنّابي",base:129000,img:"1595428774223-ef52624120d2",enD:"Burgundy leather meets off-white bouclé.",arD:"جلد عنّابي يقابل بوكليه أوف وايت.",tag:"New"},
{id:10,room:"wardrobe",en:"Glass Walk-In Wardrobe",ar:"دريسنج زجاجي",base:210000,img:"1600607687939-ce8a6c25118c",enD:"Black-framed glass, warm internal lighting, per linear metre.",arD:"زجاج بإطار أسود وإضاءة داخلية دافئة، بالمتر الطولي.",tag:"Made to measure"},
{id:11,room:"office",en:"L-Desk, Marble Top",ar:"مكتب L بسطح رخام",base:74000,img:"1618221195710-dd6b41faaea6",enD:"Dark wood, veined marble, built-in power.",arD:"خشب داكن ورخام معرّق ومخارج كهرباء مدمجة.",tag:""},
{id:12,room:"living",en:"Cream Chaise Sectional",ar:"ركنة كريمي بشيزلونج",base:121000,img:"1615873968403-89e068629265",enD:"Boxy low profile, deep chaise, navy accents.",arD:"تصميم منخفض عريض وشيزلونج عميق.",tag:""},
];
const ROOMS=[["all","All rooms","كل الغرف"],["living","Living","ليفنج"],["bedroom","Bedroom","نوم"],["dining","Dining","سفرة"],["wardrobe","Wardrobe","دريسنج"],["office","Office","مكتب"]];
const FABRICS=[["Bouclé Ivory","بوكليه عاجي",0,"#e8e0d0"],["Velvet Sage","مخمل سيج",6,"#8a9a85"],["Velvet Noir","مخمل أسود",6,"#222"],["Leather Burgundy","جلد عنّابي",14,"#6e2434"],["Linen Sand","كتان رملي",3,"#cbb894"]];
const FINISHES=[["Brushed Gold","ذهبي مصقول",0],["Matte Black","أسود مطفي",-2],["Walnut","جوزي",4],["White Marble","رخام أبيض",9]];
const T={
en:{dir:"ltr",demo:"DEMO CONCEPT — estimated prices · demo imagery, not FUE photography",nav:["Rooms","Configurator","Factory","Visit"],heroK:"New Cairo showroom · Damietta factory · Egypt → Gulf",hero1:"We customize",hero2:"your dreams.",heroP:"Any design you love, built to the exact size of your room — in our Damietta factory, shown in New Cairo, delivered across Egypt, Saudi Arabia and the UAE. Now with a price before you ask.",cta1:"Configure a piece",cta2:"Walk the rooms",stats:[["190K","Instagram followers"],["2","Showroom + factory"],["EG → SA · AE","Gulf delivery"],["0","Prices on Instagram — fixed here"]],roomsK:"01 — Room by room",roomsH:"Walk the showroom by room.",est:"Estimated demo price",from:"from",add:"Add to quote",conf:"Configure",confK:"02 — Material & finish configurator",confH:"Build it. See the estimate live.",piece:"Piece",fabric:"Fabric",finish:"Metal / top finish",size:"Size scale",qty:"Quantity",quote:"Live estimated quote",deposit:"30% deposit to start production",balance:"Balance on delivery",sar:"≈ indicative SAR for Gulf clients",lead:"Made to order in Damietta · production window confirmed on WhatsApp after deposit.",addQ:"Add configured piece to quote",factoryK:"03 — Damietta → your door",factoryH:"From factory floor to Gulf living room.",steps:[["01 Design","Send a photo or pick a piece. We draw it to your dimensions."],["02 Quote","You see the estimate here first — no 'price on DM'."],["03 Deposit","30% starts production in Damietta. Balance on delivery."],["04 Deliver","Egypt-wide, and export packing for Saudi & UAE."]],visitK:"04 — Visit / talk",visitH:"New Cairo showroom.",visitP:"Showroom in New Cairo (التجمع) · Factory in Damietta. Verified numbers from FUE's own posts:",wa:"WhatsApp FUE",quoteT:"Your quote",empty:"No pieces yet. Configure one — the estimate appears instantly.",checkout:"Deposit checkout",sub:"Estimated total",dep:"Deposit due now (30%)",bal:"Balance on delivery",remove:"Remove",close:"Close",coH:"Complete your deposit order",name:"Full name",email:"Email",phone:"Phone / WhatsApp",country:"Country",city:"City",addr:"Delivery address",loc:"Location pin / maps link (optional)",pay:"Deposit payment method",pays:["Card","InstaPay","Bank transfer","Cash at showroom"],place:"Place order & pay deposit",back:"Back to quote",req:"Please complete name, valid email, phone, city and address.",doneH:"Order received — production slot reserved (demo).",doneP:"This is a demo checkout: no payment was taken and nobody was contacted. In production, FUE confirms dimensions on WhatsApp, then starts cutting in Damietta.",order:"Order",again:"Continue browsing",foot:"FUE Furniture demo concept · @fue_luxury_furniture · Prices are estimates for demonstration; final quote confirmed by FUE. Imagery is demo imagery."},
ar:{dir:"rtl",demo:"نموذج تجريبي — أسعار تقديرية · صور تجريبية ليست صور FUE",nav:["الغرف","المصمّم","المصنع","زورنا"],heroK:"معرض التجمع · مصنع دمياط · مصر ← الخليج",hero1:"بننفّذ",hero2:"أحلامك على مقاسك.",heroP:"أي ديزاين يعجبك يتنفّذ بالمقاس اللي انت عايزه — في مصنعنا بدمياط، ويتعرض في التجمع، ويوصل مصر والسعودية والإمارات. ودلوقتي بالسعر قبل ما تسأل.",cta1:"صمّم قطعتك",cta2:"اتفرّج على الغرف",stats:[["190K","متابع على إنستجرام"],["2","معرض + مصنع"],["مصر ← السعودية · الإمارات","توصيل للخليج"],["0","سعر على إنستجرام — اتصلّح هنا"]],roomsK:"٠١ — غرفة غرفة",roomsH:"اتمشّى في المعرض غرفة غرفة.",est:"سعر تجريبي تقديري",from:"يبدأ من",add:"أضف للعرض",conf:"صمّمها",confK:"٠٢ — مصمّم الخامة والتشطيب",confH:"ابنيها وشوف التقدير مباشرة.",piece:"القطعة",fabric:"القماش",finish:"تشطيب المعدن / السطح",size:"مقياس الحجم",qty:"الكمية",quote:"عرض السعر التقديري المباشر",deposit:"عربون ٣٠٪ لبدء التصنيع",balance:"الباقي عند الاستلام",sar:"≈ بالريال السعودي تقريبًا لعملاء الخليج",lead:"تصنيع حسب الطلب في دمياط · مدة التصنيع تُؤكَّد على واتساب بعد العربون.",addQ:"أضف القطعة المصمّمة للعرض",factoryK:"٠٣ — من دمياط لبابك",factoryH:"من أرض المصنع لليفنج الخليج.",steps:[["٠١ التصميم","ابعت صورة أو اختر قطعة، ونرسمها على مقاساتك."],["٠٢ السعر","تشوف التقدير هنا الأول — من غير «السعر خاص»."],["٠٣ العربون","٣٠٪ يبدأ التصنيع في دمياط، والباقي عند الاستلام."],["٠٤ التوصيل","لكل مصر، وتغليف تصدير للسعودية والإمارات."]],visitK:"٠٤ — زورنا / كلّمنا",visitH:"معرض التجمع، القاهرة الجديدة.",visitP:"المعرض في التجمع · المصنع في دمياط. أرقام موثّقة من منشورات FUE نفسها:",wa:"واتساب FUE",quoteT:"عرضك",empty:"لسه مفيش قطع. صمّم واحدة والتقدير يظهر فورًا.",checkout:"إتمام العربون",sub:"الإجمالي التقديري",dep:"العربون المستحق الآن (٣٠٪)",bal:"الباقي عند الاستلام",remove:"حذف",close:"إغلاق",coH:"أكمل طلب العربون",name:"الاسم بالكامل",email:"البريد الإلكتروني",phone:"الهاتف / واتساب",country:"الدولة",city:"المدينة",addr:"عنوان التوصيل",loc:"رابط الموقع على الخريطة (اختياري)",pay:"طريقة دفع العربون",pays:["بطاقة","إنستاباي","تحويل بنكي","كاش في المعرض"],place:"تأكيد الطلب ودفع العربون",back:"رجوع للعرض",req:"من فضلك أكمل الاسم وبريد صحيح والهاتف والمدينة والعنوان.",doneH:"تم استلام الطلب — حُجز موعد التصنيع (تجريبي).",doneP:"ده دفع تجريبي: لم يتم تحصيل أي مبلغ ولم يتم التواصل مع أحد. في النسخة الحقيقية، FUE تؤكد المقاسات على واتساب ثم يبدأ القص في دمياط.",order:"طلب",again:"كمّل تصفح",foot:"نموذج FUE Furniture التجريبي · @fue_luxury_furniture · الأسعار تقديرية للعرض؛ العرض النهائي من FUE. الصور تجريبية."}};
const fmt=n=>Math.round(n).toLocaleString("en-US");
export default function Page(){
const [lang,setLang]=useState("en");const t=T[lang];const ar=lang==="ar";
const [room,setRoom]=useState("all");
const [sel,setSel]=useState(PIECES[6]);const [fab,setFab]=useState(0);const [fin,setFin]=useState(0);const [size,setSize]=useState(100);const [qty,setQty]=useState(1);
const [cart,setCart]=useState([]);const [view,setView]=useState("home");const [form,setForm]=useState({name:"",email:"",phone:"",country:"Egypt",city:"",addr:"",loc:"",pay:0});const [err,setErr]=useState("");const [order,setOrder]=useState(null);
useEffect(()=>{document.documentElement.lang=lang;document.documentElement.dir=t.dir;},[lang]);
const unit=useMemo(()=>sel.base*(size/100)*(1+(FABRICS[fab][2]+FINISHES[fin][2])/100),[sel,fab,fin,size]);
const total=cart.reduce((s,c)=>s+c.price*c.qty,0);
const add=(p,price,q=1,meta="")=>{setCart(c=>[...c,{key:Date.now()+Math.random(),id:p.id,en:p.en,ar:p.ar,img:p.img,price,qty:q,meta}]);setView("cart");};
const place=()=>{if(!form.name||!/^\S+@\S+\.\S+$/.test(form.email)||form.phone.length<8||!form.city||!form.addr){setErr(t.req);return;}setErr("");setOrder("FUE-"+Math.floor(100000+Math.random()*900000));setView("done");setCart([]);};
const F=(k,label,type="text")=>(<label className="field"><span>{label}</span><input type={type} value={form[k]} onChange={e=>setForm({...form,[k]:e.target.value})}/></label>);
return(<main>
<div className="demoBar">{t.demo}</div>
<header className="nav"><a className="logo" href="#top">FUE<span>.furniture</span></a>
<nav>{t.nav.map((n,i)=><a key={n} href={["#rooms","#configurator","#factory","#visit"][i]}>{n}</a>)}</nav>
<div className="navR"><button className="lang" onClick={()=>setLang(ar?"en":"ar")}>{ar?"EN":"عربي"}</button>
<button className="quoteBtn" onClick={()=>setView("cart")}>{t.quoteT} · {cart.length}</button></div></header>

<section className="hero" id="top">
<div className="heroTxt"><p className="kick">{t.heroK}</p><h1>{t.hero1}<br/><em>{t.hero2}</em></h1><p className="lede">{t.heroP}</p>
<div className="cta"><a className="btn gold" href="#configurator">{t.cta1}</a><a className="btn ghost" href="#rooms">{t.cta2}</a></div>
<div className="stats">{t.stats.map(s=><div key={s[1]}><b>{s[0]}</b><span>{s[1]}</span></div>)}</div></div>
<div className="heroImg"><img src={img("1618221195710-dd6b41faaea6")} alt="Demo imagery — luxury living room"/><span className="planTag">PLAN A — LIVING · demo imagery</span>
<div className="heroCard"><b>{ar?"سفرة بيضاوية قاعدة ذهبية":"Oval Gold-Base Dining"}</b><span>{t.from} EGP {fmt(136000)} · {t.est}</span></div></div>
</section>

<section id="rooms" className="sec"><p className="kick">{t.roomsK}</p><h2>{t.roomsH}</h2>
<div className="tabs">{ROOMS.map(r=><button key={r[0]} className={room===r[0]?"on":""} onClick={()=>setRoom(r[0])}>{ar?r[2]:r[1]}</button>)}</div>
<div className="grid">{PIECES.filter(p=>room==="all"||p.room===room).map(p=>(
<article className="card" key={p.id}><div className="cardImg"><img src={img(p.img)} alt={p.en}/>{p.tag&&<span className="tag">{p.tag}</span>}<span className="roomTag">{(ROOMS.find(r=>r[0]===p.room)||[])[ar?2:1]}</span></div>
<div className="cardB"><h3>{ar?p.ar:p.en}</h3><p>{ar?p.arD:p.enD}</p>
<div className="price"><span>{t.from}</span><b>EGP {fmt(p.base)}</b><small>{t.est}</small></div>
<div className="cardBtns"><button className="btn gold sm" onClick={()=>add(p,p.base)}>{t.add}</button>
<button className="btn ghost sm" onClick={()=>{setSel(p);document.getElementById("configurator").scrollIntoView({behavior:"smooth"});}}>{t.conf}</button></div></div></article>))}
</div></section>

<section id="configurator" className="sec dark"><p className="kick goldK">{t.confK}</p><h2>{t.confH}</h2>
<div className="confGrid"><div className="confImg"><img src={img(sel.img)} alt={sel.en}/><span className="planTag">demo imagery</span>
<div className="swatchRow">{FABRICS.map((f,i)=><i key={f[0]} style={{background:f[3]}} className={fab===i?"on":""}/>)}</div></div>
<div className="confForm">
<label className="field"><span>{t.piece}</span><select value={sel.id} onChange={e=>setSel(PIECES.find(p=>p.id==e.target.value))}>{PIECES.map(p=><option key={p.id} value={p.id}>{ar?p.ar:p.en}</option>)}</select></label>
<p className="lab">{t.fabric}</p><div className="chips">{FABRICS.map((f,i)=><button key={f[0]} className={fab===i?"on":""} onClick={()=>setFab(i)}><i style={{background:f[3]}}/>{ar?f[1]:f[0]}{f[2]?` +${f[2]}%`:""}</button>)}</div>
<p className="lab">{t.finish}</p><div className="chips">{FINISHES.map((f,i)=><button key={f[0]} className={fin===i?"on":""} onClick={()=>setFin(i)}>{ar?f[1]:f[0]}{f[2]?` ${f[2]>0?"+":""}${f[2]}%`:""}</button>)}</div>
<label className="field"><span>{t.size}: {size}%</span><input type="range" min="80" max="140" step="5" value={size} onChange={e=>setSize(+e.target.value)}/></label>
<div className="qty"><span>{t.qty}</span><button onClick={()=>setQty(Math.max(1,qty-1))}>−</button><b>{qty}</b><button onClick={()=>setQty(qty+1)}>+</button></div>
<div className="quoteBox"><span>{t.quote}</span><b>EGP {fmt(unit*qty)}</b>
<small>{t.sar}: SAR {fmt(unit*qty*0.077)}</small>
<div className="qRow"><span>{t.deposit}</span><b>EGP {fmt(unit*qty*0.3)}</b></div>
<div className="qRow"><span>{t.balance}</span><b>EGP {fmt(unit*qty*0.7)}</b></div>
<p>{t.lead}</p></div>
<button className="btn gold big" onClick={()=>add(sel,unit,qty,`${ar?FABRICS[fab][1]:FABRICS[fab][0]} · ${ar?FINISHES[fin][1]:FINISHES[fin][0]} · ${size}%`)}>{t.addQ}</button>
</div></div></section>

<section id="factory" className="sec"><p className="kick">{t.factoryK}</p><h2>{t.factoryH}</h2>
<div className="steps">{t.steps.map(s=><div key={s[0]}><h3>{s[0]}</h3><p>{s[1]}</p></div>)}</div></section>

<section id="visit" className="sec visit"><div><p className="kick">{t.visitK}</p><h2>{t.visitH}</h2><p>{t.visitP}</p>
<p className="phones" dir="ltr">01030307781 · 01289178060</p>
<a className="btn gold" href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer">{t.wa}</a></div>
<img src={img("1600566753086-00f18fb6b3ea")} alt="Demo imagery — showroom interior"/></section>

<footer>{t.foot}</footer>
<a className="waFloat" href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer" aria-label="WhatsApp">WA</a>

{view!=="home"&&(<div className="overlay" onClick={()=>setView("home")}><div className="sheet" onClick={e=>e.stopPropagation()}>
<button className="x" onClick={()=>setView("home")}>×</button>
{view==="cart"&&(<><h2>{t.quoteT}</h2>{cart.length===0?(<p>{t.empty}</p>):(<>
{cart.map(c=><div className="line" key={c.key}><img src={img(c.img)} alt=""/><div><b>{ar?c.ar:c.en}</b>{c.meta&&<small>{c.meta}</small>}<span>EGP {fmt(c.price)} × {c.qty}</span></div>
<button className="rm" onClick={()=>setCart(cart.filter(x=>x.key!==c.key))}>{t.remove}</button></div>)}
<div className="tot"><div><span>{t.sub}</span><b>EGP {fmt(total)}</b></div><div><span>{t.dep}</span><b>EGP {fmt(total*0.3)}</b></div><div><span>{t.bal}</span><b>EGP {fmt(total*0.7)}</b></div></div>
<button className="btn gold big" onClick={()=>setView("checkout")}>{t.checkout}</button></>)}</>)}
{view==="checkout"&&(<><h2>{t.coH}</h2><div className="formGrid">
{F("name",t.name)}{F("email",t.email,"email")}{F("phone",t.phone,"tel")}
<label className="field"><span>{t.country}</span><select value={form.country} onChange={e=>setForm({...form,country:e.target.value})}><option>Egypt</option><option>Saudi Arabia</option><option>UAE</option><option>Other Gulf</option></select></label>
{F("city",t.city)}{F("addr",t.addr)}{F("loc",t.loc)}
<p className="lab">{t.pay}</p><div className="chips">{t.pays.map((p,i)=><button key={p} className={form.pay===i?"on":""} onClick={()=>setForm({...form,pay:i})}>{p}</button>)}</div>
<div className="tot"><div><span>{t.sub}</span><b>EGP {fmt(total)}</b></div><div><span>{t.dep}</span><b>EGP {fmt(total*0.3)}</b></div><div><span>{t.bal}</span><b>EGP {fmt(total*0.7)}</b></div></div>
{err&&<p className="err">{err}</p>}
<button className="btn gold big" onClick={place}>{t.place} · EGP {fmt(total*0.3)}</button>
<button className="btn ghost big" onClick={()=>setView("cart")}>{t.back}</button></div></>)}
{view==="done"&&(<div className="done"><div className="check">✓</div><h2>{t.doneH}</h2><p className="orderNo">{t.order} {order}</p><p>{t.doneP}</p>
<button className="btn gold big" onClick={()=>setView("home")}>{t.again}</button></div>)}
</div></div>)}
</main>);}
