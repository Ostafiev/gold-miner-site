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
 cnt(){const c=document.getElementById("cnt");if(c)c.textContent=+(localStorage.getItem("gm_cnt")||0);return c},
 footer(){
  const f=document.querySelector("footer");if(!f)return;
  f.innerHTML=`<div class="wrap fg">
<div><a class="logo" href="index.html"><img src="LOGO%20GM/logo-full-color-on-black.png" alt="Gold Miner — hookah &amp; stories"></a></div>
<div><h4>Магазин</h4><a href="catalog.html">Каталог</a><a href="index.html#builder">Конструктор</a><a href="index.html#info">Информация</a></div>
<div><h4>Покупателям</h4><a href="index.html#faq">Вопросы и ответы</a><a href="warranty.html">Гарантия</a><a href="wholesale.html">Оптовикам</a></div>
<div><h4>Связаться</h4><a href="tel:+79045461712">+7 904 546-17-12</a><a href="mailto:gmhookah@yandex.ru">gmhookah@yandex.ru</a><a href="https://taplink.cc/goldminer" target="_blank" rel="noopener">Соцсети</a></div>
</div>
<div class="wrap" style="margin-top:40px;padding-top:24px;border-top:1px solid #333;font-size:12px;line-height:1.6;color:#8a8a8a">ИП Пронин А.В. · ИНН 667804015854 · ОГРНИП 319665800184056<br>623704, Свердловская обл., г. Берёзовский, ул. Декабристов, д. 2а</div>`}
};
GM.footer();
