/* Shared UI: icons, product card, header, drawers */
(function(){
const {NAV,P,byId,C,fmt,I} = GB;
const ic = {
  search:'<svg class="ico" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>',
  user:'<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.2-4 4.4-6 8-6s6.8 2 8 6"/></svg>',
  heart:'<svg class="ico" viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-9-9.4C2 7.3 4.2 4.5 7.3 4.5c2 0 3.6 1.1 4.7 2.8 1.1-1.7 2.7-2.8 4.7-2.8 3.1 0 5.3 2.8 4.3 6.1C19.5 15.4 12 20 12 20z"/></svg>',
  bag:'<svg class="ico" viewBox="0 0 24 24"><path d="M5 8h14l-1 13H6L5 8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>',
  menu:'<svg class="ico" viewBox="0 0 24 24"><path d="M3 8h18M3 16h18"/></svg>',
  x:'<svg viewBox="0 0 24 24" fill="none"><path d="M5 5l14 14M19 5 5 19"/></svg>',
  l:'<svg class="ico" viewBox="0 0 24 24" style="width:16px;height:16px"><path d="M15 5l-7 7 7 7"/></svg>',
  r:'<svg class="ico" viewBox="0 0 24 24" style="width:16px;height:16px"><path d="M9 5l7 7-7 7"/></svg>',
  plus:'<svg class="ico" viewBox="0 0 24 24" style="width:16px;height:16px"><path d="M12 5v14M5 12h14"/></svg>',
  filter:'<svg class="ico" viewBox="0 0 24 24" style="width:16px;height:16px"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg>',
  truck:'<svg viewBox="0 0 24 24"><path d="M2 6h12v10H2zM14 10h4l3 3v3h-7"/><circle cx="6" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/></svg>',
  ret:'<svg viewBox="0 0 24 24"><path d="M4 9h11a5 5 0 0 1 0 10H8"/><path d="M8 5 4 9l4 4"/></svg>',
  shield:'<svg viewBox="0 0 24 24"><path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6l-8-3z"/></svg>',
  gift:'<svg viewBox="0 0 24 24"><path d="M3 9h18v4H3zM5 13h14v8H5zM12 9v12"/><path d="M12 9c-2-4-6-4-6-1.5S10 9 12 9c2 0 6-.5 6-1.5S14 5 12 9z"/></svg>',
  pin:'<svg class="ico" viewBox="0 0 24 24" style="width:15px;height:15px"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.4"/></svg>',
  phone:'<svg class="ico" viewBox="0 0 24 24" style="width:16px;height:16px"><rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/></svg>',
};
const heartSm = '<svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-9-9.4C2 7.3 4.2 4.5 7.3 4.5c2 0 3.6 1.1 4.7 2.8 1.1-1.7 2.7-2.8 4.7-2.8 3.1 0 5.3 2.8 4.3 6.1C19.5 15.4 12 20 12 20z"/></svg>';

/* ---------- State ---------- */
const S = {
  cart: JSON.parse(localStorage.getItem('gb_cart')||'[]'),
  wish: JSON.parse(localStorage.getItem('gb_wish')||'[]'),
  save(){localStorage.setItem('gb_cart',JSON.stringify(this.cart));localStorage.setItem('gb_wish',JSON.stringify(this.wish));},
};
function isWished(id){return S.wish.includes(id)}
function toggleWish(id){
  const on = !isWished(id);
  S.wish = on ? [...S.wish,id] : S.wish.filter(x=>x!==id);
  S.save(); refreshBadges(true,'wish');
  document.querySelectorAll(`[data-wish="${id}"]`).forEach(b=>b.classList.toggle('on',on));
  toast(on ? `Saved to wishlist — <a data-open="wish">View</a>` : 'Removed from wishlist');
  if(document.getElementById('drawer').classList.contains('on')) renderDrawer();
}
function addToCart(id,size,color){
  const p = byId[id]; size = size || p.sizes[0]; color = color || p.colors[0];
  const ex = S.cart.find(l=>l.id===id&&l.size===size&&l.color===color);
  ex ? ex.qty++ : S.cart.push({id,size,color,qty:1});
  S.save(); refreshBadges(true,'bag');
  openDrawer('bag');
}
function cartCount(){return S.cart.reduce((a,l)=>a+l.qty,0)}
function cartTotal(){return S.cart.reduce((a,l)=>a+byId[l.id].price*l.qty,0)}
function refreshBadges(pop,which){
  const b = document.getElementById('bBag'), w = document.getElementById('bWish');
  if(!b) return;
  b.textContent = cartCount(); b.classList.toggle('zero',!cartCount());
  w.textContent = S.wish.length; w.classList.toggle('zero',!S.wish.length);
  if(pop){const el = which==='wish'?w:b; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');}
}

/* ---------- Product card ---------- */
function card(p,opts={}){
  const sw = p.colors.map(c=>`<i style="background:${C[c]}"></i>`).join('');
  const oneSize = p.sizes.length===1;
  const sizes = p.sizes.map(s=>`<button data-add="${p.id}" data-size="${s}" class="${(p.oos||[]).includes(s)?'oos':''}">${s}</button>`).join('');
  const lowStock = (p.low||[]).length && !opts.nostock ? `<div class="stock">Only a few left in ${p.low[0]}</div>` : '';
  return `<article class="pc" itemscope itemtype="https://schema.org/Product">
    <div class="media ${p.contain?'contain':''}" data-go="p/${p.id}">
      ${p.tag?`<span class="tag">${p.tag}</span>`:''}
      <img class="main" src="${p.img[0]}" alt="${p.name} — Glitz Beauté New York" loading="lazy" itemprop="image">
      <img class="alt ${p.img[1]?'has':''}" src="${p.img[1]||p.img[0]}" alt="" loading="lazy" style="object-fit:cover;padding:0;mix-blend-mode:normal">
      <button class="wish ${isWished(p.id)?'on':''}" data-wish="${p.id}" aria-label="Add ${p.name} to wishlist">${heartSm}</button>
      <div class="qa" onclick="event.stopPropagation()">
        ${oneSize?`<button class="one" data-add="${p.id}" data-size="${p.sizes[0]}">Add to Bag — ${fmt(p.price)}</button>`
        :`<div class="t"><span>Quick add · Select size</span></div><div class="sz">${sizes}</div>`}
      </div>
      <button class="mq" data-${oneSize?'add':'quick'}="${p.id}" ${oneSize?`data-size="${p.sizes[0]}"`:''} aria-label="Quick add">${ic.plus}</button>
    </div>
    <div class="info">
      <div>
        <div class="cat">${p.type}${p.unisex?' · Unisex':''}</div>
        <h3 data-go="p/${p.id}" itemprop="name">${p.name}</h3>
        <div class="sw">${sw}<span>${p.colors.length>1?p.colors.length+' colours':''}</span></div>
        ${lowStock}
      </div>
      <div class="pr" itemprop="offers" itemscope itemtype="https://schema.org/Offer"><span itemprop="price" content="${p.price}">${fmt(p.price)}</span></div>
    </div>
  </article>`;
}

/* ---------- Header ---------- */
function header(){
  const items = NAV.map(n=>`<li><a data-go="c/${n.id}" data-nav="${n.id}">${n.label}</a>
    <div class="mega"><div class="mega-in">
      ${n.groups.map(g=>`<div><h4>${g.h}</h4><ul>${g.items.map(([s,l])=>`<li><a data-go="c/${n.id}/${s}">${l}</a></li>`).join('')}</ul></div>`).join('')}
      ${n.groups.length<3?'<div></div>'.repeat(3-n.groups.length):''}
      <div class="mega-feat">${n.feat.map(([im,t,go])=>`<a data-go="${go}"><div class="im"><img src="${im}" alt="${t}" loading="lazy"></div><p>${t}</p></a>`).join('')}</div>
    </div></div></li>`).join('');
  return `
  <div class="announce" role="region" aria-label="Announcements">
    <span class="msg on">Shop Exclusives Now — The Genuine Leather Collection<a data-go="c/women/boots">Discover</a></span>
    <span class="msg">Complimentary U.S. shipping on orders over $250</span>
    <span class="msg">Made-to-Order: The Noire Fur Collection<a data-go="p/noire-fox-fur-coat">Enquire</a></span>
  </div>
  <header class="hdr" id="hdr">
    <div class="hdr-top wrap">
      <div class="hdr-left">
        <button class="burger" data-open="menu" aria-label="Open menu">${ic.menu}</button>
        <button class="burger" data-open="search" aria-label="Search" style="margin-left:-4px">${ic.search}</button>
        <span class="loc">${ic.pin}<span class="txt">New York · USD</span></span>
        <a class="txt" data-go="about">About Us</a>
        <a class="txt" data-go="contact">Contact</a>
      </div>
      <a class="logo" data-go="" aria-label="Glitz Beauté New York — Home"><span class="w">GLITZ BEAUTÉ</span><span class="s">NEW YORK</span></a>
      <div class="hdr-icons">
        <button class="hide-m" data-open="search" aria-label="Search">${ic.search}</button>
        <button class="hide-m" data-open="account" aria-label="Account">${ic.user}</button>
        <button data-open="wish" aria-label="Wishlist">${ic.heart}<span class="badge zero" id="bWish">0</span></button>
        <button data-open="bag" aria-label="Shopping bag">${ic.bag}<span class="badge zero" id="bBag">0</span></button>
      </div>
    </div>
    <nav aria-label="Primary"><ul class="nav">${items}<li class="sep"></li><li><a data-go="c/new">New In</a></li></ul></nav>
  </header>`;
}

/* ---------- Footer ---------- */
function footer(){
  const col=(h,arr)=>`<div><h4>${h}</h4><ul>${arr.map(([t,g])=>`<li><a ${g?`data-go="${g}"`:''}>${t}</a></li>`).join('')}</ul></div>`;
  return `
  <section class="svc" aria-label="Client services">
    <div><b>Complimentary Shipping</b><span>On U.S. orders over $250</span></div>
    <div><b>Easy Returns</b><span>Within 14 days of delivery</span></div>
    <div><b>Secure Checkout</b><span>Shop Pay, Apple Pay & Klarna</span></div>
    <div><b>Signature Packaging</b><span>Every order, gift-ready</span></div>
  </section>
  <section class="news" aria-labelledby="nl-h">
    <span class="eyebrow">The Glitz Beauté Circle</span>
    <h2 id="nl-h">Enjoy <em>10% off</em> your first order</h2>
    <p>Be first to discover new collections, private sales and made-to-order releases from the house.</p>
    <form id="nl" novalidate><label for="nle" style="position:absolute;left:-9999px">Email address</label><input id="nle" type="email" placeholder="Your email address" required><button type="submit">Subscribe</button></form>
    <small>By subscribing you agree to our Privacy Policy. Unsubscribe at any time.</small>
  </section>
  <footer class="ftr">
    <div class="ftr-top">
      <div>
        <div class="logo"><span class="w">GLITZ BEAUTÉ</span><span class="s">NEW YORK</span></div>
        <p class="about">An independent contemporary luxury house creating outerwear, footwear, eyewear, accessories, beauty and home essentials — designed with purpose, crafted with excellence.</p>
        <div class="social"><a aria-label="Instagram">IG</a><a aria-label="TikTok">TT</a><a aria-label="Facebook">FB</a><a aria-label="Pinterest">PI</a></div>
      </div>
      ${col('Shop',[['Women','c/women'],['Men','c/men'],['Sunglasses','c/sunglasses'],['Jewelry','c/jewelry'],['Skin & Fragrance','c/skin'],['Maison','c/maison']])}
      ${col('Client Care',[['Contact Us','contact'],['Shipping & Returns'],['FAQs'],['Track Your Order'],['Size Guide']])}
      ${col('The House',[['About Us','about'],['Our Craftsmanship','about'],['Made-to-Order','p/noire-fox-fur-coat'],['Privacy Policy'],['Terms & Conditions']])}
      <div><h4>Contact</h4><ul><li>New York, NY</li><li><a>info@glitzbeaute.com</a></li><li>Mon – Fri · 9am – 6pm EST</li></ul></div>
    </div>
    <div class="ftr-bot"><span>© 2026 Glitz Beauté New York. All rights reserved.</span><div class="pay"><span>Visa</span><span>Mastercard</span><span>Amex</span><span>Apple Pay</span><span>Shop Pay</span><span>Klarna</span></div></div>
  </footer>`;
}

/* ---------- Drawers & overlays ---------- */
let drawerMode='bag';
function openDrawer(mode){drawerMode=mode;renderDrawer();document.getElementById('drawer').classList.add('on');document.getElementById('scrim').classList.add('on');}
function closeAll(){['drawer','mmenu','search','scrim','sg','mfil','quick'].forEach(id=>{const e=document.getElementById(id);e&&e.classList.remove('on')});document.getElementById('hdr')?.classList.remove('menu-open');}
function renderDrawer(){
  const d=document.getElementById('drawer');
  const tabs=`<div class="dr-tabs"><button class="${drawerMode==='bag'?'on':''}" data-open="bag">Bag (${cartCount()})</button><button class="${drawerMode==='wish'?'on':''}" data-open="wish">Wishlist (${S.wish.length})</button></div>`;
  let body='',foot='',ship='';
  if(drawerMode==='bag'){
    const t=cartTotal(), rem=Math.max(0,250-t);
    if(!S.cart.length){body=`<div class="dr-empty"><p>Your bag is empty</p><span>Discover pieces crafted to be kept.</span><button class="btn" data-go="c/new">Shop New Arrivals</button></div>`}
    else{
      ship=`<div class="ship-bar">${rem?`You are <b>${fmt(rem)}</b> away from complimentary shipping`:'Your order qualifies for <b>complimentary shipping</b>'}<div class="tr"><i style="width:${Math.min(100,t/250*100)}%"></i></div></div>`;
      body=S.cart.map((l,i)=>{const p=byId[l.id];return `<div class="li"><div class="im" data-go="p/${p.id}"><img src="${p.img[p.contain?1:0]}" alt="${p.name}"></div><div><h4>${p.name}<span>${fmt(p.price*l.qty)}</span></h4><div class="vr">${cap(l.color)} · ${l.size}</div><div class="row"><div class="qty"><button data-q="${i}" data-d="-1" aria-label="Decrease">−</button><span>${l.qty}</span><button data-q="${i}" data-d="1" aria-label="Increase">+</button></div><button class="rm" data-rm="${i}">Remove</button></div></div></div>`}).join('');
      foot=`<div class="tot"><span>Subtotal</span><b>${fmt(t)}</b></div><small>Taxes and shipping calculated at checkout. Or 4 interest-free payments of ${fmt(t/4)}.</small><button class="btn block">Secure Checkout</button>`;
    }
  } else {
    if(!S.wish.length){body=`<div class="dr-empty"><p>Your wishlist is empty</p><span>Tap the heart on any piece to save it here.</span><button class="btn ghost" data-go="c/women">Explore Women</button></div>`}
    else body=S.wish.map(id=>{const p=byId[id];return `<div class="li"><div class="im" data-go="p/${p.id}"><img src="${p.img[p.contain?1:0]}" alt="${p.name}"></div><div><h4>${p.name}<span>${fmt(p.price)}</span></h4><div class="vr">${p.type}</div><div class="row"><button class="link-u" data-go="p/${p.id}">Select size</button><button class="rm" data-wish="${p.id}">Remove</button></div></div></div>`}).join('');
  }
  d.innerHTML=`<div class="dr-h">${tabs}<button class="x" data-close aria-label="Close">${ic.x}</button></div>${ship}<div class="dr-b">${body}</div>${foot?`<div class="dr-f">${foot}</div>`:''}`;
}
function cap(s){return s.charAt(0).toUpperCase()+s.slice(1)}

function overlays(){
  const mm = NAV.map(n=>`<div class="mm-item"><button data-mm>${n.label}<span class="pm">+</span></button><div class="mm-sub"><div><a data-go="c/${n.id}">Shop all ${n.label}</a>${n.groups.flatMap(g=>g.items).map(([s,l])=>`<a data-go="c/${n.id}/${s}">${l}</a>`).join('')}</div></div></div>`).join('');
  const sugg=['Leather boots','Sovereign','Fur coat','Aviator','Tennis bracelet','Silk bedding'];
  return `
  <div class="scrim" id="scrim" data-close></div>
  <aside class="drawer" id="drawer" aria-label="Shopping bag"></aside>
  <aside class="drawer left" id="mmenu" aria-label="Menu">
    <div class="dr-h"><a class="logo" data-go="" style="align-items:flex-start"><span class="w" style="font-size:18px;padding-left:0">GLITZ BEAUTÉ</span><span class="s" style="padding-left:0">NEW YORK</span></a><button class="x" data-close aria-label="Close">${ic.x}</button></div>
    <div class="mm-b"><div class="mm-item"><a data-go="c/new">New Arrivals<span class="pm">→</span></a></div>${mm}<div class="mm-item"><a data-go="about">About Us<span class="pm">→</span></a></div><div class="mm-item"><a data-go="contact">Contact<span class="pm">→</span></a></div></div>
    <div class="mm-foot"><a data-open="account">${ic.user} My Account</a><a data-open="wish">${ic.heart} Wishlist</a><a>${ic.pin} New York · USD</a></div>
  </aside>
  <div class="search" id="search" role="dialog" aria-label="Search">
    <div style="display:flex;justify-content:space-between;align-items:center;max-width:1100px;margin:0 auto"><span class="eyebrow">Search Glitz Beauté</span><button class="x" data-close aria-label="Close">${ic.x}</button></div>
    <div class="bar">${ic.search}<input id="sq" placeholder="What are you looking for?" autocomplete="off"></div>
    <div class="res"><div class="sugg"><h4>Popular</h4>${sugg.map(s=>`<a data-sugg="${s}">${s}</a>`).join('')}</div><div><h4 class="eyebrow" style="margin-bottom:18px;color:var(--mute)" id="sh">Trending now</h4><div class="sres" id="sres"></div></div></div>
  </div>
  <div class="modal" id="sg" role="dialog" aria-label="Size guide"><button class="x" data-close>${ic.x}</button>
    <span class="eyebrow">Size Guide</span><h3>Finding your fit</h3><p style="color:var(--ink2);font-size:14px">Our footwear follows EU sizing. If you are between sizes, we recommend sizing up for boots.</p>
    <table><tr><th>EU</th><th>US Women</th><th>US Men</th><th>Foot length</th></tr>
    ${[[36,6,'—','23.0 cm'],[37,7,'—','23.7 cm'],[38,8,'—','24.4 cm'],[39,9,'—','25.1 cm'],[40,10,7,'25.7 cm'],[41,11,8,'26.4 cm'],[42,'—',9,'27.0 cm'],[43,'—',10,'27.7 cm'],[44,'—',11,'28.4 cm']].map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>
    <p style="margin-top:22px;font-size:13px;color:var(--mute)">Still unsure? Our client advisors are happy to help — info@glitzbeaute.com</p></div>
  <div class="modal" id="quick" role="dialog" aria-label="Quick add"></div>
  <div class="toast" id="toast"></div>`;
}
let tt;
function toast(html){const t=document.getElementById('toast');t.innerHTML=html;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600);}

function renderSearch(q){
  q=(q||'').trim().toLowerCase();
  const res = q ? P.filter(p=>(p.name+' '+p.type+' '+p.cat+' '+(p.leather?'leather':'')+' '+p.desc).toLowerCase().includes(q)).slice(0,8) : P.filter(p=>p.isNew).slice(0,4);
  document.getElementById('sh').textContent = q ? `${res.length} result${res.length===1?'':'s'} for “${q}”` : 'Trending now';
  document.getElementById('sres').innerHTML = res.length ? res.map(p=>card(p,{nostock:true})).join('') : `<p style="font-family:var(--serif);font-size:22px;grid-column:1/-1">No pieces found. Try “boots” or “leather”.</p>`;
}

function quickModal(id){
  const p=byId[id];const m=document.getElementById('quick');
  m.innerHTML=`<button class="x" data-close>${ic.x}</button><div style="display:grid;grid-template-columns:110px 1fr;gap:20px;align-items:start"><div style="aspect-ratio:3/4;background:var(--champ);overflow:hidden"><img src="${p.img[p.contain?1:0]}" style="width:100%;height:100%;object-fit:cover"></div><div><div class="eyebrow" style="font-size:10px;color:var(--mute)">${p.type}</div><h3 style="font-size:24px;margin:6px 0 4px">${p.name}</h3><div style="font-size:14px">${fmt(p.price)}</div></div></div>
  <div class="opt" style="margin:26px 0 0"><div class="opt-h"><b>Select size</b></div><div class="sizes">${p.sizes.map(s=>`<button data-add="${p.id}" data-size="${s}" class="${(p.oos||[]).includes(s)?'oos':''}" ${(p.oos||[]).includes(s)?'disabled':''}>${s}</button>`).join('')}</div></div>`;
  m.classList.add('on');document.getElementById('scrim').classList.add('on');
}

Object.assign(window,{ic,S,card,header,footer,overlays,openDrawer,closeAll,renderDrawer,toggleWish,addToCart,refreshBadges,toast,renderSearch,quickModal,cap,isWished});
})();
