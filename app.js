const HEART='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5s-8-4.9-8-11A4.6 4.6 0 0 1 12 6.6 4.6 4.6 0 0 1 20 9.5c0 6.1-8 11-8 11z"/></svg>';
const CARTI='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 3.5h3l2.2 11.2a1 1 0 0 0 1 .8h8.6a1 1 0 0 0 1-.8l1.6-8.2H6.2"/><circle cx="9.5" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/></svg>';
const GM={
 heart:HEART,
 fmt:n=>n.toLocaleString("ru-RU")+" ₽",
 price:p=>p.oldPrice?`<s class="old">${GM.fmt(p.oldPrice)}</s> ${GM.fmt(p.price)}`:GM.fmt(p.price),
 stock:n=>n==null?"":n<=0?"Нет в наличии":n<20?"Осталось мало":"В наличии",
 load(){
  return GM._p||(GM._p=fetch("products.json").then(r=>r.json()).then(d=>{
   d.products.forEach(p=>{const l=d.lines[p.line]||{};
    p.group=p.group||l.group;p.price=p.price??l.price;p.lineName=l.name||p.group;
    p.desc=p.desc||l.desc||"";p.spec=p.spec||l.spec||[];p.kit=l.kit||"";p.gallery=p.gallery||l.gallery||[]});
   return d}))},
 card:p=>`<div class="cw" style="position:relative"><a class="card" href="product.html?id=${p.id}"><div class="ph"><img src="${p.photo}" alt="${p.lineName} ${p.name}" loading="lazy"></div><div class="row"><span>${p.name}</span><span>${GM.price(p)}</span></div><p class="muted">${p.line==="acc"?p.lineName:p.lineName+", шахта"}</p></a><button class="fav${GM.fav.has(p.id)?" on":""}" type="button" data-fav="${p.id}" aria-label="В избранное" aria-pressed="${GM.fav.has(p.id)}">${HEART}</button></div>`,
 cart:{
  get(){try{return JSON.parse(localStorage.getItem("gm_cart"))||[]}catch(e){return[]}},
  save(a){localStorage.setItem("gm_cart",JSON.stringify(a));GM.cnt()},
  add(id){const a=GM.cart.get(),i=a.find(x=>x.id===id);if(i)i.q=Math.min(i.q+1,99);else a.push({id:id,q:1});GM.cart.save(a)},
  set(id,q){let a=GM.cart.get();a=q<=0?a.filter(x=>x.id!==id):a.map(x=>x.id===id?{id:id,q:Math.min(q,99)}:x);GM.cart.save(a)},
  clear(){GM.cart.save([])},
  count(){return GM.cart.get().reduce((s,x)=>s+x.q,0)}
 },
 fav:{
  get(){try{return JSON.parse(localStorage.getItem("gm_fav"))||[]}catch(e){return[]}},
  has(id){return GM.fav.get().includes(id)},
  toggle(id){let a=GM.fav.get();const on=!a.includes(id);a=on?[...a,id]:a.filter(x=>x!==id);localStorage.setItem("gm_fav",JSON.stringify(a));return on}
 },
 cnt(){
  const c=document.getElementById("cnt"),f=document.getElementById("fcnt");
  if(c){const n=GM.cart.count();c.textContent=n;c.dataset.n=n}
  if(f){const n=GM.fav.get().length;f.textContent=n;f.dataset.n=n}
  return c},
 toast(msg,href,label){
  document.querySelectorAll(".toast").forEach(t=>t.remove());
  const t=document.createElement("div");t.className="toast";t.setAttribute("role","status");
  t.innerHTML=`<span>${msg}</span>`+(href?`<a href="${href}">${label}</a>`:"");
  document.body.appendChild(t);setTimeout(()=>t.remove(),3500)},
 header(){
  const h=document.querySelector("header.hdr");if(!h)return;
  const pg=location.pathname.split("/").pop()||"index.html";
  const on=f=>(f===pg)?" on":"";
  h.innerHTML=`<div class="wrap hdr-in"><a class="logo" href="index.html"><img src="LOGO%20GM/logo-short-black-transparent.png" alt="Gold Miner — hookah &amp; stories"></a>
<div class="dnav" role="navigation"><ul>
<li class="dd"><a href="catalog.html">Каталог<i class="chev"></i></a><div class="mega"><ul class="ml" id="ml"><li><a href="catalog.html">Все товары</a></li></ul><div class="mps" id="mps"></div></div></li>
<li class="dd rel"><a href="about.html">Информация<i class="chev"></i></a><div class="sub"><a href="wholesale.html">Оптовикам</a><a href="about.html">О нас</a><a href="index.html#faq">Вопросы и ответы</a></div></li>
<li class="${pg==="stories.html"?"cur":""}"><a href="stories.html">Истории</a></li>
</ul></div>
<div class="hdr-r"><a class="ic${on("favorites.html")}" href="favorites.html" aria-label="Избранное">${HEART}<span class="cnt" id="fcnt" data-n="0">0</span></a><a class="ic${on("request.html")}" href="request.html" aria-label="Корзина">${CARTI}<span class="cnt" id="cnt" data-n="0">0</span></a><button class="burger" type="button" aria-label="Меню" aria-expanded="false"></button></div></div>
<div class="mpanel"><a href="catalog.html">Каталог</a><a href="wholesale.html">Оптовикам</a><a href="about.html">О нас</a><a href="index.html#faq">Вопросы и ответы</a><a href="stories.html">Истории</a></div>`;
  const b=h.querySelector(".burger");
  b.onclick=()=>{const o=h.classList.toggle("open");b.setAttribute("aria-expanded",o)};
  h.querySelector(".mpanel").onclick=e=>{if(e.target.closest("a")){h.classList.remove("open");b.setAttribute("aria-expanded","false")}};
  const dd=h.querySelector(".dd"),mg=h.querySelector(".mega");
  const setx=()=>mg.style.setProperty("--x",Math.round(dd.getBoundingClientRect().left)+"px");
  dd.addEventListener("mouseenter",setx);dd.addEventListener("focusin",setx);setx();
  GM.cnt();GM.menu()},
 async menu(){
  const ml=document.getElementById("ml"),mps=document.getElementById("mps");if(!ml)return;
  let d;try{d=await GM.load()}catch(e){return}
  const kick={"Freestyle":"Асимметричная продувка","Saint-P":"Ясень и мифология Петербурга","Lil":"Компактная шахта в поход","Аксессуары":"К шахтам Lil"};
  const feat={"Freestyle":["fsc-speed","fsb-wolf","fsc-skull"],"Saint-P":["sp-lava","sp-angel","sp-black"],"Lil":["lm-yellow","ld-camouflage","lm-black"],"Аксессуары":["sumka-lil","kolba-lil"]};
  const groups=[...new Set(d.products.map(p=>p.group))];
  ml.insertAdjacentHTML("beforeend",groups.map(g=>`<li data-g="${g}"><a href="catalog.html?g=${encodeURIComponent(g)}">${g}<span>›</span></a></li>`).join(""));
  mps.innerHTML=groups.map(g=>{
   const all=d.products.filter(p=>p.group===g);
   const ps=(feat[g]||[]).map(i=>all.find(p=>p.id===i)).filter(Boolean);
   const show=ps.length?ps:all.slice(0,3);
   const ph=(all[0].gallery&&all[0].gallery[0])||all[0].photo;
   return `<div class="mp" data-g="${g}"><div class="mt"><p class="mk">${kick[g]||""}</p><h3>${g}</h3><div class="mcards">${show.map(p=>`<a href="product.html?id=${p.id}"><img src="${p.photo}" alt="" loading="lazy"><b>${p.line==="acc"?p.name:p.lineName+" "+p.name}</b><span>${GM.fmt(p.price)}</span></a>`).join("")}</div></div><div class="mph"><img src="${ph}" alt="" loading="lazy"></div></div>`}).join("");
  const act=g=>{ml.querySelectorAll("li[data-g]").forEach(l=>l.classList.toggle("on",l.dataset.g===g));mps.querySelectorAll(".mp").forEach(p=>p.classList.toggle("on",p.dataset.g===g))};
  ml.addEventListener("mouseover",e=>{const li=e.target.closest("li[data-g]");if(li)act(li.dataset.g)});
  ml.addEventListener("focusin",e=>{const li=e.target.closest("li[data-g]");if(li)act(li.dataset.g)});
  act(groups[0])},
 footer(){
  const f=document.querySelector("footer");if(!f)return;
  f.innerHTML=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="gmblk" color-interpolation-filters="sRGB"><feComponentTransfer><feFuncR type="linear" slope="1.2" intercept="-0.2"/><feFuncG type="linear" slope="1.2" intercept="-0.2"/><feFuncB type="linear" slope="1.2" intercept="-0.2"/></feComponentTransfer></filter></svg>
<div class="wrap fg">
<div><a class="logo" href="index.html"><img style="filter:url(#gmblk)" src="LOGO%20GM/logo-full-color-on-black.png" alt="Gold Miner — hookah &amp; stories"></a></div>
<div><h4>Магазин</h4><a href="catalog.html">Каталог</a><a href="catalog.html">Конструктор</a><a href="request.html">Корзина</a><a href="favorites.html">Избранное</a></div>
<div><h4>Покупателям</h4><a href="index.html#faq">Вопросы и ответы</a><a href="warranty.html">Гарантия</a><a href="wholesale.html">Оптовикам</a><a href="about.html">О нас</a></div>
<div><h4>Связаться</h4><a href="tel:+79045461712">+7 904 546-17-12</a><a href="mailto:gmhookah@yandex.ru">gmhookah@yandex.ru</a><a href="https://taplink.cc/goldminer" target="_blank" rel="noopener">Соцсети</a></div>
</div>
<div class="wrap" style="margin-top:40px;padding-top:24px;border-top:1px solid #333;font-size:12px;line-height:1.6;color:#8a8a8a">ИП Пронин А.В. · ИНН 667804015854 · ОГРНИП 319665800184056<br>623704, Свердловская обл., г. Берёзовский, ул. Декабристов, д. 2а</div>`},
 css(){
  const s=document.createElement("style");
  s.textContent=`[id]{scroll-margin-top:100px}
:focus-visible{outline:3px solid #FFD600;outline-offset:2px}
.hdr-in{gap:24px}
.dnav{display:flex;align-self:stretch;margin-right:auto;margin-left:16px}
.dnav>ul{display:flex;list-style:none;margin:0;padding:0;gap:4px}
.dnav>ul>li{display:flex;align-items:stretch}.dnav>ul>li.rel{position:relative}
.dnav>ul>li>a{display:flex;align-items:center;gap:8px;padding:0 18px;font-weight:700;text-decoration:none;color:#000}
.dnav>ul>li:hover>a,.dnav>ul>li:focus-within>a,.dnav>ul>li.cur>a{background:#e9e9e9}
.chev{width:7px;height:7px;border:solid currentColor;border-width:0 2px 2px 0;transform:rotate(45deg) translateY(-2px);display:inline-block}
.mega,.dnav .sub{display:none}
.dd:hover>.mega,.dd:focus-within>.mega,.dnav .dd:hover>.sub,.dnav .dd:focus-within>.sub{display:block}
.mega{position:absolute;left:0;right:0;top:100%;pointer-events:none}
.mega>*{pointer-events:auto}
.ml{position:absolute;top:0;left:var(--x,0px);width:300px;list-style:none;margin:0;padding:8px;background:#fff;box-shadow:0 20px 40px rgba(0,0,0,.18)}
.ml li{display:block}
.ml a{display:flex;justify-content:space-between;align-items:center;padding:13px 16px;font-size:17px;font-weight:500;text-decoration:none;color:#000}
.ml li.on a,.ml a:hover{background:#e9e9e9}
.ml a span{color:#999;font-size:20px}
.mps{margin-left:calc(var(--x,0px) + 300px);background:#fff;box-shadow:0 20px 40px rgba(0,0,0,.18);min-height:460px}
.mp{display:none;min-height:460px}.mp.on{display:grid;grid-template-columns:1fr 36%}
.mt{padding:28px 32px}
.mk{font-size:13px;text-transform:uppercase;color:#777;margin:0}
.mt h3{font-size:32px;margin:6px 0 24px;text-transform:uppercase;font-weight:800;line-height:1}
.mcards{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.mcards a{display:block;text-decoration:none;text-align:center;color:#000;min-width:0}
.mcards img{height:190px;width:100%;object-fit:contain;background:#f5f5f5;border-radius:16px}
.mcards b{display:block;font-weight:500;margin-top:10px;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mcards span{font-size:14px;color:#555}
.mcards a:hover b{text-decoration:underline}
.mph{background:#FFD600;display:grid;place-items:center;overflow:hidden}
.mph img{width:100%;height:100%;object-fit:contain;padding:20px}
.dnav .sub{position:absolute;left:0;top:100%;min-width:240px;background:#fff;box-shadow:0 16px 30px rgba(0,0,0,.18);padding:8px}
.dnav .sub a{display:block;padding:13px 16px;font-size:17px;font-weight:500;text-decoration:none;color:#000}
.dnav .sub a:hover{background:#e9e9e9}
.hdr-r{display:flex;align-items:center;gap:4px}
.ic{position:relative;display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;color:#000;text-decoration:none}
.ic:hover,.ic.on{background:#FFD600}
.ic .cnt{position:absolute;top:-2px;right:-4px;width:20px;height:20px;font-size:11px;margin:0}
.cnt[data-n="0"]{display:none}
.cw .fav{position:absolute;top:12px;right:12px;width:40px;height:40px;border-radius:50%;border:1.5px solid #000;background:#fff;display:grid;place-items:center;cursor:pointer;padding:0;color:#000}
.fav.on svg,.fav-btn.on svg{fill:#000}
.cw .fav.on{background:#FFD600}
.fav-btn{display:inline-flex;align-items:center;gap:8px;cursor:pointer}
.burger{display:none;width:44px;height:44px;border:1.5px solid #000;border-radius:50%;background:#fff;cursor:pointer;position:relative;padding:0;margin-left:4px}
.burger::before,.burger::after{content:"";position:absolute;left:12px;right:12px;height:2px;background:#000;transition:.2s}
.burger::before{top:16px}.burger::after{top:25px}
.hdr.open .burger::before{top:20px;transform:rotate(45deg)}.hdr.open .burger::after{top:20px;transform:rotate(-45deg)}
.mpanel{display:none}
.toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#000;color:#fff;padding:14px 22px;border-radius:999px;z-index:100;font-weight:600;display:flex;gap:16px;align-items:center;max-width:calc(100% - 32px)}
.toast a{color:#FFD600;font-weight:700}
footer{background:#000!important}
@media(max-width:900px){.burger{display:block}.dnav{display:none}
.hdr-in{justify-content:space-between}
.hdr.open .mpanel{display:flex;flex-direction:column;position:absolute;left:0;right:0;top:100%;background:#fff;border-bottom:1.5px solid #000;padding:8px 20px 20px}
.mpanel a{padding:16px 0;border-bottom:1px solid #eee;font-size:18px;font-weight:600;text-decoration:none;color:#000}}`;
  document.head.appendChild(s)}
};
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-fav]");if(!b)return;
 e.preventDefault();
 const id=b.dataset.fav,on=GM.fav.toggle(id);
 document.querySelectorAll('[data-fav="'+id+'"]').forEach(x=>{x.classList.toggle("on",on);x.setAttribute("aria-pressed",on)});
 GM.cnt();
 GM.toast(on?"Добавлено в избранное":"Убрано из избранного",on?"favorites.html":"","Открыть");
 if(GM.onFavChange)GM.onFavChange()});
GM.css();
GM.header();
GM.footer();
