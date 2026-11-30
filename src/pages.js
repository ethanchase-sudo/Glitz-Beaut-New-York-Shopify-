/* Pages: Home, Collection (PLP), Product (PDP), About, Contact */
(function(){
const {NAV,COLLECTIONS,P,byId,C,fmt,I} = GB;

/* ================= HOME ================= */
function home(){
  const colsData=[
    ['c-a','01','Women’s Collection',I('06'),'c/women'],
    ['c-b','02','Men’s Collection',I('03'),'c/men'],
    ['c-c','03','Footwear',I('15'),'c/women/boots'],
    ['c-d','04','Sunglasses',I('24'),'c/sunglasses'],
    ['c-e','05','Jewelry',I('10'),'c/jewelry'],
    ['c-f','06','Luxury Essentials',I('17'),'c/maison'],
  ];
  const featTabs=[['all','All'],['boots','Leather Boots'],['jackets','Leather Jackets'],['dresses','Dresses'],['shoes','Footwear'],['acc','Accessories']];
  return `
  <section class="hero" aria-label="Campaign">
    <img src="${I('02')}" alt="Glitz Beauté New York campaign — model in a tailored camel blazer" fetchpriority="high">
    <div class="hero-c">
      <div class="eyebrow rise" style="animation-delay:.3s">Autumn / Winter 2026 Campaign</div>
      <h1 class="h-display rise" style="animation-delay:.5s">Crafted for those who <em>expect</em> more.</h1>
      <p class="rise" style="animation-delay:.75s">Discover a world of contemporary luxury, timeless design, and refined craftsmanship.</p>
      <a class="btn light rise" style="animation-delay:.95s" data-go="c/all">Explore the Collection</a>
    </div>
    <div class="hero-meta"><span>Scroll</span><span class="ln"></span></div>
  </section>

  <section class="sec wrap" aria-labelledby="sbc">
    <div class="sec-head reveal"><div><span class="eyebrow">The Collections</span><h2 class="h-sec" id="sbc">Shop by Collection</h2></div><p class="lede">From genuine leather footwear to silk for the home — six houses of considered design.</p></div>
    <div class="cols">${colsData.map(([cl,n,t,im,go],i)=>`<a class="col-card ${cl} reveal" style="transition-delay:${(i%2)*.1}s" data-go="${go}"><img src="${im}" alt="${t}" loading="lazy"><div class="cap"><div><span class="n">${n}</span><h3>${t}</h3></div><span class="go">Explore</span></div></a>`).join('')}</div>
  </section>

  <section class="sec feat" aria-labelledby="ars">
    <div class="wrap">
      <div class="sec-head reveal" style="justify-content:center;text-align:center"><div><span class="eyebrow">Featured Collections</span><h2 class="h-sec" id="ars">The Art of Refined Style</h2></div></div>
      <div class="feat-layout">
        <a class="feat-hero reveal" data-go="c/women/leather"><img src="${I('20')}" alt="The Genuine Leather Collection" loading="lazy" style="object-position:50% 40%"><div class="cap"><span class="eyebrow" style="color:rgba(252,250,246,.85)">The Genuine Leather Collection</span><p>Supple, structured, made to last a lifetime.</p><span class="link-u">Shop the Edit</span></div></a>
        <div>
          <div class="tabs" role="tablist">${featTabs.map(([k,l],i)=>`<button role="tab" class="${i?'':'on'}" data-ft="${k}">${l}</button>`).join('')}</div>
          <div class="pgrid" id="featGrid"></div>
        </div>
      </div>
    </div>
  </section>

  <section class="edit" aria-labelledby="bf">
    <div class="im reveal"><img src="${I('04')}" alt="Glitz Beauté tailoring editorial" loading="lazy"></div>
    <div class="tx reveal">
      <span class="eyebrow">The House Philosophy</span>
      <h2 id="bf">Beyond fashion. <em>A statement of luxury.</em></h2>
      <p>We believe true luxury is more than fashion. It is the quiet certainty of exceptional craftsmanship — genuine leathers, considered proportions and finishing done by hand.</p>
      <p>Every piece is designed with purpose and made to be worn with confidence, season after season.</p>
      <div class="pillars"><div><b>Crafted</b><span>Genuine materials, finished with care</span></div><div><b>Timeless</b><span>Designs that outlast the season</span></div><div><b>Authentic</b><span>Independent & New York born</span></div></div>
      <a class="btn light" data-go="about">Discover Our Story</a>
    </div>
  </section>

  <section class="sec" aria-labelledby="na" style="overflow:hidden">
    <div class="wrap sec-head reveal"><div><span class="eyebrow">Just In</span><h2 class="h-sec" id="na">New Arrivals</h2></div>
      <div class="car-ctrl"><div class="prog"><i id="carProg"></i></div><button data-car="-1" aria-label="Previous">${ic.l}</button><button data-car="1" aria-label="Next">${ic.r}</button><a class="link-u" data-go="c/new" style="margin-left:16px">View All</a></div></div>
    <div class="car" id="car">${P.filter(p=>p.isNew).concat([byId['sovereign-convertible-boot'],byId['monarch-wool-blend-coat'],byId['gold-standard-eyewear']]).map(p=>card(p)).join('')}</div>
  </section>

  ${storyBlock()}
  `;
}
function storyBlock(){
  const houses=[['Fashion','Outerwear & RTW','c/women'],['Footwear','Genuine leather','c/women/shoes'],['Eyewear','Gold Standard','c/sunglasses'],['Accessories','Jewelry & belts','c/jewelry'],['Beauty','Skin & fragrance','c/skin'],['Home','The Maison','c/maison']];
  return `<section class="sec wrap" aria-labelledby="gb" style="padding-bottom:clamp(60px,7vw,100px)">
    <div class="story">
      <div class="ims reveal"><div class="a"><img src="${I('05')}" alt="Noire fur coat portrait" loading="lazy"></div><div class="b"><img src="${I('09')}" alt="Menswear portrait" loading="lazy"></div></div>
      <div class="reveal">
        <span class="eyebrow">About Glitz Beauté</span>
        <h2 class="h-sec" id="gb" style="margin-top:18px">Glitz Beauté New York</h2>
        <blockquote>“Glitz Beauté New York creates timeless luxury for those who appreciate exceptional craftsmanship, refined style, and confidence.”</blockquote>
        <p>Our collections include luxury outerwear, footwear, eyewear, accessories, beauty and home essentials — each designed with purpose and attention to detail. True luxury is quality, authenticity, and a legacy that lasts.</p>
        <div class="mono">Designed with Purpose. Crafted with Excellence. Worn with Confidence.</div>
        <a class="btn ghost" data-go="about">Read More</a>
      </div>
    </div>
    <nav class="houses reveal" aria-label="The houses">${houses.map(([b,s,g])=>`<a data-go="${g}"><b>${b}</b><span>${s}</span></a>`).join('')}</nav>
  </section>`;
}
function featFilter(k){
  const m={all:['sovereign-convertible-boot','vendome-leather-jacket','soiree-lace-dress','sovereign-croc-mule-heel','gold-standard-eyewear','sovereign-heritage-boot'],
    boots:['sovereign-convertible-boot','sovereign-heritage-boot','chelsea-boot'],jackets:['vendome-leather-jacket','atlas-leather-jacket','noire-fox-fur-coat'],
    dresses:['soiree-lace-dress','noir-amour-dress','apres-shearling-wrap'],shoes:['sovereign-croc-mule-heel','sovereign-mule-heel','aurelia-flat','sovereign-sandal','mens-chelsea-boot','sovereign-sandal'].slice(0,6),
    acc:['gold-standard-eyewear','eclat-tennis-bracelet','sovereign-leather-belt','heritage-chain','legacy-navigator','noir-eau-de-parfum']};
  const g=document.getElementById('featGrid');
  g.innerHTML=[...new Set(m[k])].map(id=>card(byId[id])).join('');
  g.querySelectorAll('.pc').forEach((el,i)=>el.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:600,delay:i*60,easing:'cubic-bezier(.22,.61,.36,1)'}));
}

/* ================= COLLECTION ================= */
let F;
const SPECIAL={new:p=>p.isNew,leather:p=>p.leather,'made-to-order':p=>p.mto,all:()=>true,unisex:p=>p.unisex,gifts:()=>true,women:()=>true,men:()=>true};
function plp(cat,sub){
  const base = cat==='all'?P : cat==='new'?P.filter(p=>p.isNew) : P.filter(p=>p.cat===cat);
  const meta = COLLECTIONS[cat]||COLLECTIONS.all;
  const nav = NAV.find(n=>n.id===cat);
  const subs = nav ? nav.groups.flatMap(g=>g.items) : [];
  const subLabel = sub && (subs.find(s=>s[0]===sub)||[])[1];
  F={cat,sub:sub||'',base,sizes:new Set(),colors:new Set(),avail:new Set(),max:Math.max(...base.map(p=>p.price),100),sort:'featured',dens:localStorage.getItem('gb_dens')||'d3'};
  const title = subLabel ? (cat==='women'||cat==='men' ? `${meta.title}’s ${subLabel}` : subLabel) : meta.title;
  return `<div class="plp">
    <div class="wrap plp-hero">
      <div><nav class="crumbs" aria-label="Breadcrumb"><a data-go="">Home</a><span>/</span><a data-go="c/${cat}">${meta.title}</a>${subLabel?`<span>/</span>${subLabel}`:''}</nav><h1>${title}</h1></div>
      <p>${meta.intro}</p>
    </div>
    ${subs.length?`<div class="wrap subcats" role="tablist"><button class="chip ${!sub?'on':''}" data-sub="">All ${meta.title}</button>${subs.map(([s,l])=>`<button class="chip ${sub===s?'on':''}" data-sub="${s}">${l}</button>`).join('')}</div>`:''}
    <div class="toolbar wrap">
      <div class="l"><button class="mfilter" data-open="mfil">${ic.filter} Filter</button><span class="count" id="count"></span></div>
      <div class="r"><label><span style="color:var(--mute);margin-right:8px" class="hide-m">Sort</span><select id="sort" aria-label="Sort products"><option value="featured">Featured</option><option value="new">Newest</option><option value="asc">Price, low to high</option><option value="desc">Price, high to low</option><option value="az">Alphabetically, A–Z</option></select></label>
      <div class="dens" aria-label="Grid density"><button data-dens="d2" title="2 per row"><i></i><i></i></button><button data-dens="d3" title="3 per row"><i></i><i></i><i></i></button><button class="d4b" data-dens="d4" title="4 per row"><i></i><i></i><i></i><i></i></button></div></div>
    </div>
    <div class="wrap plp-body">
      <aside class="filters" id="filters" aria-label="Filters">${filtersHTML()}</aside>
      <div><div class="active-f" id="activeF"></div><div class="pgrid" id="plpGrid"></div></div>
    </div>
  </div>
  <aside class="drawer left" id="mfil" aria-label="Filters"><div class="dr-h"><span class="eyebrow" style="color:var(--ink)">Filter & Sort</span><button class="x" data-close>${ic.x}</button></div><div class="dr-b" style="padding-top:22px">${filtersHTML('m')}</div><div class="dr-f" style="display:grid;grid-template-columns:1fr 1.4fr;gap:10px"><button class="btn ghost" data-clear>Clear</button><button class="btn" data-close id="mfilBtn">Show results</button></div></aside>`;
}
function filtersHTML(px=''){
  const b=F.base;
  const sizes=[...new Set(b.flatMap(p=>p.sizes))];
  const colors=[...new Set(b.flatMap(p=>p.colors))];
  const types=[...new Set(b.map(p=>p.type))];
  const g=(t,inner,closed)=>`<div class="fgroup ${closed?'closed':''}"><button data-fg>${t}<span class="pm">−</span></button><div class="fbody">${inner}</div></div>`;
  return g('Category',types.map(t=>`<label class="fopt"><input type="checkbox" data-ft-type="${t}"><span class="bx"></span>${t}<em>${b.filter(p=>p.type===t).length}</em></label>`).join(''))
   + g('Size',`<div class="fsz">${sizes.map(s=>`<label><input type="checkbox" data-fs="${s}"><span>${s}</span></label>`).join('')}</div>`)
   + g('Colour',`<div class="fcol">${colors.map(c=>`<label><input type="checkbox" data-fc="${c}"><i style="background:${C[c]}"></i>${cap(c)}</label>`).join('')}</div>`)
   + g('Price',`<div class="price-r"><input type="range" min="50" max="${F.max}" step="5" value="${F.max}" data-fp aria-label="Maximum price"><div class="v"><span>$50</span><span data-pv>Up to ${fmt(F.max)}</span></div></div>`)
   + g('Availability',[['instock','In stock'],['new','New arrivals'],['leather','Genuine leather'],['mto','Made-to-order']].map(([k,l])=>`<label class="fopt"><input type="checkbox" data-fa="${k}"><span class="bx"></span>${l}</label>`).join(''),false);
}
function plpApply(){
  let list=F.base.slice();
  if(F.sub){ list = SPECIAL[F.sub] ? list.filter(SPECIAL[F.sub]) : list.filter(p=>p.sub===F.sub); }
  const types=[...document.querySelectorAll('#filters [data-ft-type]:checked')].map(e=>e.dataset.ftType);
  if(types.length) list=list.filter(p=>types.includes(p.type));
  if(F.sizes.size) list=list.filter(p=>p.sizes.some(s=>F.sizes.has(s)&&!(p.oos||[]).includes(s)));
  if(F.colors.size) list=list.filter(p=>p.colors.some(c=>F.colors.has(c)));
  list=list.filter(p=>p.price<=F.priceMax||F.priceMax==null);
  if(F.avail.has('instock')) list=list.filter(p=>!p.mto);
  if(F.avail.has('new')) list=list.filter(p=>p.isNew);
  if(F.avail.has('leather')) list=list.filter(p=>p.leather);
  if(F.avail.has('mto')) list=list.filter(p=>p.mto);
  const s=F.sort;
  if(s==='asc') list.sort((a,b)=>a.price-b.price);
  if(s==='desc') list.sort((a,b)=>b.price-a.price);
  if(s==='az') list.sort((a,b)=>a.name.localeCompare(b.name));
  if(s==='new') list.sort((a,b)=>(b.isNew?1:0)-(a.isNew?1:0));
  const g=document.getElementById('plpGrid');
  g.className='pgrid '+F.dens+(F.dens==='d2'?' m1':'');
  document.querySelectorAll('[data-dens]').forEach(b=>b.classList.toggle('on',b.dataset.dens===F.dens));
  document.getElementById('count').textContent=`${list.length} piece${list.length===1?'':'s'}`;
  const mb=document.getElementById('mfilBtn'); if(mb) mb.textContent=`Show ${list.length} result${list.length===1?'':'s'}`;
  const anyF = types.length||F.sizes.size||F.colors.size||F.avail.size||(F.priceMax&&F.priceMax<F.max);
  let html=list.map(p=>card(p)).join('');
  if(!anyF && !F.sub && (F.cat==='women'||F.cat==='men') && F.dens!=='d2' && list.length>4){
    const ed = F.cat==='women' ? [I('21'),'The Evening Edit','Dresses composed for occasions worth remembering.','c/women/dresses'] : [I('01'),'Tailored Outerwear','Commanding coats for the modern gentleman.','c/men/coats'];
    const cards=list.map(p=>card(p));
    cards.splice(F.dens==='d4'?4:3,0,`<a class="edcard" data-go="${ed[3]}"><img src="${ed[0]}" alt="${ed[1]}" loading="lazy"><div class="cap"><span class="eyebrow" style="color:rgba(252,250,246,.8)">${ed[1]}</span><p>${ed[2]}</p><span class="link-u">Shop Now</span></div></a>`);
    html=cards.join('');
  }
  g.innerHTML = html || `<div class="empty"><p>No pieces match your selection</p><button class="btn ghost" data-clear>Clear all filters</button></div>`;
  // chips
  const chips=[...types.map(t=>[t,'type',t]),...[...F.sizes].map(s=>['Size '+s,'size',s]),...[...F.colors].map(c=>[cap(c),'color',c]),...[...F.avail].map(a=>[{instock:'In stock',new:'New',leather:'Genuine leather',mto:'Made-to-order'}[a],'avail',a])];
  if(F.priceMax&&F.priceMax<F.max) chips.push(['Under '+fmt(F.priceMax),'price','']);
  document.getElementById('activeF').innerHTML = chips.length ? chips.map(([l,k,v])=>`<button data-rmf="${k}" data-v="${v}">${l} <span aria-hidden="true">×</span></button>`).join('')+`<button class="clear" data-clear>Clear all</button>` : '';
}
function syncFilterInputs(src){
  // keep desktop + mobile filter panels in sync
  const key = src.dataset.ftType!==undefined?['data-ft-type',src.dataset.ftType]:src.dataset.fs!==undefined?['data-fs',src.dataset.fs]:src.dataset.fc!==undefined?['data-fc',src.dataset.fc]:src.dataset.fa!==undefined?['data-fa',src.dataset.fa]:null;
  if(key) document.querySelectorAll(`[${key[0]}="${CSS.escape(key[1])}"]`).forEach(e=>e.checked=src.checked);
}
function readFilters(){
  F.sizes=new Set([...document.querySelectorAll('#filters [data-fs]:checked')].map(e=>e.dataset.fs));
  F.colors=new Set([...document.querySelectorAll('#filters [data-fc]:checked')].map(e=>e.dataset.fc));
  F.avail=new Set([...document.querySelectorAll('#filters [data-fa]:checked')].map(e=>e.dataset.fa));
}

/* ================= PRODUCT ================= */
let PD;
function pdp(id){
  const p=byId[id]; if(!p) return home();
  const extra={women:I('21'),men:I('09'),sunglasses:I('18'),jewelry:I('10'),fragrances:I('23'),skin:I('12'),maison:I('02')}[p.cat];
  const gal=[...p.img.map((s,i)=>({s,c:p.contain&&i===0})),...(extra&&!p.img.includes(extra)?[{s:extra,c:false}]:[])];
  PD={p,gal,i:0,color:p.colors[0],size:p.sizes.length===1?p.sizes[0]:null};
  const catLabel=(COLLECTIONS[p.cat]||{}).title;
  const related=P.filter(x=>x.id!==p.id&&(x.cat===p.cat||x.sub===p.sub)).slice(0,4);
  const ld={"@context":"https://schema.org","@type":"Product",name:p.name,brand:{"@type":"Brand",name:"Glitz Beauté New York"},description:p.desc,offers:{"@type":"Offer",priceCurrency:"USD",price:p.price,availability:"https://schema.org/InStock"}};
  return `<script type="application/ld+json">${JSON.stringify(ld)}<\/script>
  <div class="wrap pdp">
    <div class="gal">
      <div class="thumbs" role="tablist">${gal.map((g,i)=>`<button class="${i?'':'on'}" data-gi="${i}" aria-label="Image ${i+1}"><img src="${g.s}" alt="" style="${g.c?'object-fit:contain;padding:8px;mix-blend-mode:multiply':''}"></button>`).join('')}</div>
      <div class="gmain ${gal[0].c?'contain':''}" id="gmain"><img id="gimg" src="${gal[0].s}" alt="${p.name} by Glitz Beauté New York"><button class="arr l" data-gstep="-1" aria-label="Previous image">${ic.l}</button><button class="arr r" data-gstep="1" aria-label="Next image">${ic.r}</button><span class="ctr" id="gctr">1 / ${gal.length}</span></div>
    </div>
    <div class="buy">
      <nav class="crumbs" aria-label="Breadcrumb"><a data-go="">Home</a><span>/</span><a data-go="c/${p.cat}">${catLabel}</a><span>/</span><a data-go="c/${p.cat}/${p.sub}">${p.type}</a></nav>
      <div class="cat">${p.tag||p.type}${p.leather?' · Genuine Leather':''}</div>
      <h1>${p.name}</h1>
      <div class="price">${fmt(p.price)}</div>
      <div class="afford">Or 4 interest-free payments of ${fmt(p.price/4)} with Shop Pay</div>
      <p class="desc">${p.desc}</p>
      <div class="opt"><div class="opt-h"><b>Colour</b><span id="cName">${cap(PD.color)}</span></div><div class="swatches">${p.colors.map((c,i)=>`<button class="${i?'':'on'}" data-col="${c}" style="background:${C[c]}" aria-label="${cap(c)}"></button>`).join('')}</div></div>
      <div class="opt"><div class="opt-h"><b>Size</b>${p.sizes.length>1?`<a data-open="sg">Size guide</a>`:''}</div><div class="sizes">${p.sizes.map(s=>`<button data-sz="${s}" class="${(p.oos||[]).includes(s)?'oos':''} ${(p.low||[]).includes(s)?'low':''} ${PD.size===s?'on':''}" aria-label="Size ${s}">${s}</button>`).join('')}</div></div>
      <div class="avail" id="avail"></div>
      <div class="buy-ctas"><button class="btn" id="addBtn">Select a size</button><button class="wish ${isWished(p.id)?'on':''}" data-wish="${p.id}" aria-label="Add to wishlist">${'<svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-9-9.4C2 7.3 4.2 4.5 7.3 4.5c2 0 3.6 1.1 4.7 2.8 1.1-1.7 2.7-2.8 4.7-2.8 3.1 0 5.3 2.8 4.3 6.1C19.5 15.4 12 20 12 20z"/></svg>'}</button></div>
      <div class="perks"><div>${ic.truck}<span>Complimentary U.S. shipping over $250 · Delivered in 3–5 days</span></div><div>${ic.ret}<span>Returns within 14 days of delivery</span></div><div>${ic.shield}<span>Secure checkout & authenticity guaranteed</span></div><div>${ic.gift}<span>Arrives in signature Glitz Beauté packaging</span></div></div>
      <div style="margin-top:14px">
        ${acc('Product Details',`<p>${p.desc}</p><ul>${(p.leather?['Genuine leather upper & lining','Hand-finished edges','Stitched, resoleable construction']:p.cat==='sunglasses'?['Fine metal frame','UV400 gradient lenses','Includes case & cloth']:['Premium materials','Finished by hand','Designed in New York']).map(x=>`<li>${x}</li>`).join('')}</ul>`,true)}
        ${acc('Size & Fit',`<p>${p.cat==='women'&&/Boots|Shoes/.test(p.type)?'True to size. If between sizes, we recommend the larger size for boots.':'Fits true to size. Model is 178 cm and wears a size S / 38.'}</p>`)}
        ${acc('Shipping & Returns',`<p>Orders are dispatched within 1–2 business days from New York. Complimentary standard shipping on U.S. orders over $250; express options available at checkout.</p><p>Unworn items in original packaging may be returned within 14 days of delivery.${p.mto?' Made-to-order pieces are final sale.':''}</p>`)}
        ${acc('Care',`<p>${p.leather?'Store in the dust bag provided. Condition leather regularly and keep away from direct heat.':'Professional clean recommended. Store away from direct sunlight.'}</p>`)}
      </div>
    </div>
  </div>
  <section class="sec look" aria-labelledby="ymal"><div class="wrap"><div class="sec-head"><div><span class="eyebrow">Complete the Look</span><h2 class="h-sec" id="ymal">You May Also Like</h2></div><a class="link-u" data-go="c/${p.cat}">View ${catLabel}</a></div><div class="pgrid">${related.map(r=>card(r)).join('')}</div></div></section>
  <div class="sticky-buy" id="stickyBuy"><div><div class="n">${p.name}</div><div class="p">${fmt(p.price)}</div></div><button class="btn" id="addBtn2">Add to Bag</button></div>`;
}
function acc(t,b,open){return `<div class="acc ${open?'open':''}"><button data-acc>${t}<span class="pm">+</span></button><div class="ab"><div>${b}</div></div></div>`}
function pdpUpdate(){
  const {p,size}=PD; const a=document.getElementById('avail'); const btn=document.getElementById('addBtn'); const b2=document.getElementById('addBtn2');
  document.querySelectorAll('[data-sz]').forEach(b=>b.classList.toggle('on',b.dataset.sz===size));
  if(!size){a.className='avail';a.innerHTML=p.mto?'<i></i>Made-to-order · Ships in 4–6 weeks':'<i></i>In stock · Ready to ship';btn.textContent='Select a size';btn.disabled=false;b2.textContent='Select size';return;}
  if((p.oos||[]).includes(size)){a.className='avail out';a.innerHTML=`<i></i>Size ${size} is sold out — <a style="text-decoration:underline;cursor:pointer" onclick="toast('We will email you when it returns')">Notify me</a>`;btn.textContent='Sold Out';btn.disabled=true;b2.textContent='Sold Out';return;}
  if((p.low||[]).includes(size)){a.className='avail low';a.innerHTML=`<i></i>Only 2 left in size ${size}`;}
  else{a.className='avail';a.innerHTML=p.mto?'<i></i>Made-to-order · Ships in 4–6 weeks':'<i></i>In stock · Ready to ship';}
  btn.disabled=false;btn.textContent=`Add to Bag — ${fmt(p.price)}`;b2.textContent='Add to Bag';
}
function galGo(i){
  const n=PD.gal.length; PD.i=(i+n)%n; const g=PD.gal[PD.i];
  const img=document.getElementById('gimg'), m=document.getElementById('gmain');
  img.style.opacity=0;
  setTimeout(()=>{img.src=g.s;m.classList.toggle('contain',g.c);img.style.opacity=1;},220);
  document.getElementById('gctr').textContent=`${PD.i+1} / ${n}`;
  document.querySelectorAll('[data-gi]').forEach(b=>b.classList.toggle('on',+b.dataset.gi===PD.i));
}

/* ================= ABOUT / CONTACT ================= */
function about(){
  return `<div class="wrap plp-hero" style="padding-bottom:60px"><div><nav class="crumbs"><a data-go="">Home</a><span>/</span>About Us</nav><h1>The House of<br><em style="font-weight:300">Glitz Beauté</em></h1></div><p>An independent contemporary luxury fashion house, born in New York.</p></div>
  <section class="edit" style="min-height:80vh"><div class="im"><img src="${I('01')}" alt="Glitz Beauté outerwear" style="object-position:50% 20%"></div><div class="tx"><span class="eyebrow">Our Philosophy</span><h2>Designed with purpose. <em>Crafted with excellence.</em></h2><p>Glitz Beauté New York creates timeless luxury for those who appreciate exceptional craftsmanship, refined style, and confidence.</p><p>Our collections include luxury outerwear, footwear, eyewear, accessories, beauty and home essentials — each designed with purpose and attention to detail.</p><a class="btn light" data-go="c/all" style="margin-top:20px">Explore the Collections</a></div></section>
  ${storyBlock()}`;
}
function contact(){
  return `<div class="wrap plp-hero"><div><nav class="crumbs"><a data-go="">Home</a><span>/</span>Contact</nav><h1>Client Services</h1></div><p>Our advisors are available Monday to Friday, 9am – 6pm EST, for styling, sizing and made-to-order enquiries.</p></div>
  <section class="wrap" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:60px;padding-bottom:120px;padding-top:30px;border-top:1px solid var(--line)">
    <div style="padding-top:40px"><h2 class="serif" style="font-weight:400;font-size:30px;margin-bottom:20px">Write to us</h2>
      <form onsubmit="event.preventDefault();toast('Thank you — an advisor will reply within one business day');this.reset()" style="display:grid;gap:16px">
        ${['Full name','Email address','Order number (optional)'].map(l=>`<input placeholder="${l}" style="height:52px;border:0;border-bottom:1px solid var(--line);background:none;outline:none;font-size:15px">`).join('')}
        <textarea placeholder="How may we help?" rows="4" style="border:0;border-bottom:1px solid var(--line);background:none;outline:none;font:inherit;font-size:15px;padding:14px 0;resize:vertical"></textarea>
        <button class="btn" style="justify-self:start;margin-top:10px">Send Message</button></form></div>
    <div style="padding-top:40px;display:grid;gap:30px;align-content:start">${[['Email','info@glitzbeaute.com'],['Studio','New York, NY'],['Hours','Monday – Friday · 9am – 6pm EST'],['Orders','Track your order, shipping & returns, FAQs']].map(([h,t])=>`<div><div class="eyebrow" style="color:var(--mute);margin-bottom:8px">${h}</div><div class="serif" style="font-size:22px">${t}</div></div>`).join('')}</div>
  </section>`;
}

Object.assign(window,{home,featFilter,plp,plpApply,readFilters,syncFilterInputs,pdp,pdpUpdate,galGo,about,contact,getF:()=>F,getPD:()=>PD});
})();
