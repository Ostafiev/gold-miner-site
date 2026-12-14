const GM={
 fmt:n=>n.toLocaleString("ru-RU")+" ₽",
 price:p=>p.oldPrice?`<s class="old">${GM.fmt(p.oldPrice)}</s> ${GM.fmt(p.price)}`:GM.fmt(p.price),
 stock:n=>n==null?"":n<=0?"Нет в наличии":n<20?"Осталось мало":"В наличии",
 async load(){
  const r=await fetch("products.json");const d=await r.json();
  d.products.forEach(p=>{const l=d.lines[p.line]||{};
   p.group=p.group||l.group;p.price=p.price??l.price;p.lineName=l.name||p.group;
   p.desc=p.desc||l.desc||"";p.spec=p.spec||l.spec||[];p.kit=l.kit||"";p.gallery=p.gallery||l.gallery||[]});
  return d},
 card:p=>`<a class="card" href="product.html?id=${p.id}"><div class="ph"><img src="${p.photo}" alt="${p.lineName} ${p.name}" loading="lazy"></div><div class="row"><span>${p.name}</span><span>${GM.price(p)}</span></div><p class="muted">${p.line==="acc"?p.lineName:p.lineName+", шахта"}</p></a>`,
 cart:{
  get(){try{return JSON.parse(localStorage.getItem("gm_cart"))||[]}catch(e){return[]}},
  save(a){localStorage.setItem("gm_cart",JSON.stringify(a));GM.cnt()},
  add(id){const a=GM.cart.get(),i=a.find(x=>x.id===id);if(i)i.q=Math.min(i.q+1,99);else a.push({id:id,q:1});GM.cart.save(a)},
  set(id,q){let a=GM.cart.get();a=q<=0?a.filter(x=>x.id!==id):a.map(x=>x.id===id?{id:id,q:Math.min(q,99)}:x);GM.cart.save(a)},
  clear(){GM.cart.save([])},
  count(){return GM.cart.get().reduce((s,x)=>s+x.q,0)}
 },
 cnt(){const c=document.getElementById("cnt");if(c)c.textContent=GM.cart.count();return c},
 toast(msg,href,label){
  document.querySelectorAll(".toast").forEach(t=>t.remove());
  const t=document.createElement("div");t.className="toast";t.setAttribute("role","status");
  t.innerHTML=`<span>${msg}</span>`+(href?`<a href="${href}">${label}</a>`:"");
  document.body.appendChild(t);setTimeout(()=>t.remove(),3500)},
 header(){
  const h=document.querySelector("header.hdr");if(!h)return;
  const pg=location.pathname.split("/").pop()||"index.html";
  const on=f=>(f===pg||(f==="catalog.html"&&pg==="product.html"))?' class="on"':"";
  h.innerHTML=`<div class="wrap hdr-in"><a class="logo" href="index.html"><img src="LOGO%20GM/logo-short-black-transparent.png" alt="Gold Miner — hookah &amp; stories"></a><nav id="nav"><a href="catalog.html"${on("catalog.html")}>Каталог</a><a href="index.html#about">О нас</a><a href="index.html#faq">Вопросы</a><a href="wholesale.html"${on("wholesale.html")}>Оптовикам</a></nav><div class="hdr-r"><a class="cart" href="request.html"${on("request.html")}>Заявка<span class="cnt" id="cnt">0</span></a><button class="burger" type="button" aria-label="Меню" aria-expanded="false"></button></div></div>`;
  const b=h.querySelector(".burger");
  b.onclick=()=>{const o=h.classList.toggle("open");b.setAttribute("aria-expanded",o)};
  h.querySelector("nav").onclick=e=>{if(e.target.closest("a")){h.classList.remove("open");b.setAttribute("aria-expanded","false")}}
 },
 footer(){
  const f=document.querySelector("footer");if(!f)return;
  f.innerHTML=`<div class="wrap fg">
<div><a class="logo" href="index.html"><img src="LOGO%20GM/logo-full-color-on-black.png" alt="Gold Miner — hookah &amp; stories"></a></div>
<div><h4>Магазин</h4><a href="catalog.html">Каталог</a><a href="catalog.html">Конструктор</a><a href="request.html">Заявка</a><a href="index.html#about">О нас</a></div>
<div><h4>Покупателям</h4><a href="index.html#faq">Вопросы и ответы</a><a href="warranty.html">Гарантия</a><a href="wholesale.html">Оптовикам</a></div>
<div><h4>Связаться</h4><a href="tel:+79045461712">+7 904 546-17-12</a><a href="mailto:gmhookah@yandex.ru">gmhookah@yandex.ru</a><a href="https://taplink.cc/goldminer" target="_blank" rel="noopener">Соцсети</a></div>
</div>
<div class="wrap" style="margin-top:40px;padding-top:24px;border-top:1px solid #333;font-size:12px;line-height:1.6;color:#8a8a8a">ИП Пронин А.В. · ИНН 667804015854 · ОГРНИП 319665800184056<br>623704, Свердловская обл., г. Берёзовский, ул. Декабристов, д. 2а</div>`},
 css(){
  const s=document.createElement("style");
  s.textContent=`[id]{scroll-margin-top:100px}
:focus-visible{outline:3px solid #FFD600;outline-offset:2px}
.hdr-r{display:flex;align-items:center;gap:12px}
.hdr-r .cart{display:inline-flex;align-items:center;text-decoration:none;font-weight:600;color:inherit}
.hdr nav a.on,.hdr-r .cart.on{text-decoration:underline}
.burger{display:none;width:44px;height:44px;border:1.5px solid #000;border-radius:50%;background:#fff;cursor:pointer;position:relative;padding:0}
.burger::before,.burger::after{content:"";position:absolute;left:12px;right:12px;height:2px;background:#000;transition:.2s}
.burger::before{top:16px}.burger::after{top:25px}
.hdr.open .burger::before{top:20px;transform:rotate(45deg)}.hdr.open .burger::after{top:20px;transform:rotate(-45deg)}
.toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#000;color:#fff;padding:14px 22px;border-radius:999px;z-index:100;font-weight:600;display:flex;gap:16px;align-items:center;max-width:calc(100% - 32px)}
.toast a{color:#FFD600;font-weight:700}
@media(max-width:900px){.burger{display:block}
.hdr nav{display:none;position:absolute;left:0;right:0;top:100%;flex-direction:column;align-items:stretch;gap:0;background:#fff;border-bottom:1.5px solid #000;padding:8px 20px 20px}
.hdr.open nav{display:flex}
.hdr nav a{display:flex!important;padding:16px 0;border-bottom:1px solid #eee;font-size:18px}}`;
  document.head.appendChild(s)}
};
GM.css();
GM.header();
GM.footer();
