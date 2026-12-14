const GM={
 fmt:n=>n.toLocaleString("ru-RU")+" ₽",
 async load(){
  const r=await fetch("products.json");const d=await r.json();
  d.products.forEach(p=>{const l=d.lines[p.line]||{};
   p.group=p.group||l.group;p.price=p.price??l.price;p.lineName=l.name||p.group;
   p.desc=p.desc||l.desc||"";p.spec=p.spec||l.spec||[];p.kit=l.kit||"";p.gallery=p.gallery||l.gallery||[]});
  return d},
 card:p=>`<a class="card" href="product.html?id=${p.id}"><div class="ph"><img src="${p.photo}" alt="${p.lineName} ${p.name}" loading="lazy"></div><div class="row"><span>${p.name}</span><span>${GM.fmt(p.price)}</span></div><p class="muted">${p.line==="acc"?p.lineName:p.lineName+", шахта"}</p></a>`,
 cnt(){const c=document.getElementById("cnt");if(c)c.textContent=+(localStorage.getItem("gm_cnt")||0);return c}
};
