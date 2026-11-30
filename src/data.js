/* Glitz Beauté New York — catalog model mirroring the existing Shopify collection tree */
window.GB = (function(){
  const I = n => 'img/' + n + '.jpg';
  const C = {black:'#151311',noir:'#151311',cognac:'#8A5530',camel:'#B88B5E',ivory:'#EFE7D8',cream:'#EADCC6',gold:'#C2A36B',taupe:'#9C8B78',chocolate:'#4B3326',grey:'#8D8A86',champagne:'#E3D2B0',croc:'#3A2D22'};

  // Navigation — preserves the live store's taxonomy (Women / Men / Sunglasses / Jewelry / Skin / Fragrances / Maison)
  const NAV = [
    {id:'women',label:'Women',groups:[
      {h:'Ready-to-Wear',items:[['coats','Coats'],['leather-jackets','Leather Jackets'],['dresses','Dresses'],['apres-warmers','Aprés Warmers'],['sets','Sets']]},
      {h:'Shoes & Accessories',items:[['shoes','Shoes'],['boots','Boots'],['belts','Belts']]},
      {h:'Discover',items:[['new','New Arrivals'],['leather','Genuine Leather Edit'],['made-to-order','Made-to-Order']]}],
      feat:[[I('05'),'The Noire Fur Edit','p/noire-fox-fur-coat'],[I('15'),'Boots for Women','c/women/boots']]},
    {id:'men',label:'Men',groups:[
      {h:'Ready-to-Wear',items:[['coats','Coats'],['leather-jackets','Leather Jackets'],['sets','Sets']]},
      {h:'Shoes & Accessories',items:[['shoes','Shoes'],['boots','Boots'],['belts','Belts']]},
      {h:'Discover',items:[['new','New Arrivals'],['leather','Genuine Leather Edit']]}],
      feat:[[I('08'),'The Monarch Coat','p/monarch-wool-blend-coat'],[I('03'),'Men’s Outerwear','c/men/coats']]},
    {id:'sunglasses',label:'Sunglasses',groups:[
      {h:'Shop',items:[['all','All Sunglasses'],['aviator','Aviator'],['gold-standard','The Gold Standard']]},
      {h:'For',items:[['women','Women'],['men','Men'],['unisex','Unisex']]}],
      feat:[[I('24'),'The Gold Standard Eyewear','c/sunglasses'],[I('13'),'Legacy Navigator','p/legacy-navigator']]},
    {id:'jewelry',label:'Jewelry',groups:[
      {h:'Shop',items:[['chains','Chains'],['earrings','Earrings'],['tennis-bracelets','Tennis Bracelets']]},
      {h:'Discover',items:[['gifts','Gifts'],['new','New Arrivals']]}],
      feat:[[I('10'),'Statement Jewelry','c/jewelry'],[I('11'),'Tennis Bracelets','c/jewelry/tennis-bracelets']]},
    {id:'skin',label:'Skin',groups:[{h:'Body Rituals',items:[['body-scrub','Luxury Body Scrub'],['body-oil','Luxury Body Oil']]}],
      feat:[[I('23'),'The Body Ritual','c/skin'],[I('12'),'Fragrances','c/fragrances']]},
    {id:'fragrances',label:'Fragrances',groups:[{h:'Shop',items:[['for-her','For Her'],['for-him','For Him']]}],
      feat:[[I('12'),'Eau de Parfum','c/fragrances'],[I('23'),'Skin','c/skin']]},
    {id:'maison',label:'Maison',groups:[{h:'Home',items:[['silk-bedding','Luxury Silk Bedding'],['dinnerware','Luxury Dinnerware']]}],
      feat:[[I('17'),'Luxury Silk Bedding','c/maison/silk-bedding'],[I('02'),'The Maison','c/maison']]},
  ];

  const COLLECTIONS = {
    women:{title:'Women',intro:'Outerwear, leather and evening pieces cut with intention — designed to be worn with confidence and kept for years.'},
    men:{title:'Men',intro:'Commanding tailoring, genuine leather and refined essentials for the modern gentleman.'},
    sunglasses:{title:'Sunglasses',intro:'The Gold Standard Eyewear Collection — precision metalwork and timeless silhouettes.'},
    jewelry:{title:'Jewelry',intro:'Chains, earrings and tennis bracelets finished to catch the light, never to overwhelm it.'},
    skin:{title:'Skin',intro:'Body rituals formulated as a quiet daily luxury.'},
    fragrances:{title:'Fragrances',intro:'Signature scents for her and for him.'},
    maison:{title:'Maison',intro:'Silk bedding and dinnerware — the house of Glitz Beauté, brought home.'},
    all:{title:'All Collections',intro:'The complete Glitz Beauté New York offering, from genuine leather footwear to home essentials.'},
    new:{title:'New Arrivals',intro:'The latest additions to the house.'},
  };

  // Products — names & prices taken from the live store where available
  const P = [
    {id:'sovereign-convertible-boot',name:'Sovereign Convertible Boot',cat:'women',sub:'boots',type:'Boots',price:295,img:[I('14'),I('15')],contain:true,colors:['black','cognac'],sizes:['36','37','38','39','40','41'],oos:['41'],low:['36'],tag:'Founder’s Signature',leather:true,
      desc:'A signature design from the Glitz Beauté founder. Crafted in genuine leather with a convertible shaft that wears tall or folded — two silhouettes, one considered boot.'},
    {id:'sovereign-heritage-boot',name:'Sovereign Heritage Boot',cat:'women',sub:'boots',type:'Boots',price:350,img:[I('15c'),I('15')],colors:['black'],sizes:['36','37','38','39','40'],low:['40'],tag:'New',isNew:true,leather:true,
      desc:'A timeless expression of modern luxury. Hand-finished genuine leather, a stacked heel and a silhouette made to soften with every wear.'},
    {id:'chelsea-boot',name:'The Chelsea Boot',cat:'women',sub:'boots',type:'Boots',price:295,img:[I('14b'),I('01')],contain:true,colors:['black','chocolate'],sizes:['36','37','38','39','40','41','42','43','44'],oos:['37'],unisex:true,leather:true,
      desc:'A timeless everyday essential designed for both men and women. Crafted in genuine leather with elasticated gussets and a durable stitched sole.'},
    {id:'sovereign-croc-mule-heel',name:'Sovereign Croc Mule Heel',cat:'women',sub:'shoes',type:'Shoes',price:260,img:[I('19'),I('21')],contain:true,colors:['cream','croc'],sizes:['36','37','38','39','40'],leather:true,
      desc:'Crafted from genuine crocodile-embossed leather, the Sovereign Croc Mule embodies understated power — a sculpted heel and a clean, pointed line.'},
    {id:'sovereign-mule-heel',name:'Sovereign Mule Heel',cat:'women',sub:'shoes',type:'Shoes',price:240,img:[I('19b'),I('07')],contain:true,colors:['cream','black'],sizes:['36','37','38','39','40','41'],low:['39'],leather:true,
      desc:'Designed for the woman who appreciates understated luxury. Smooth genuine leather, a slender heel and an effortless slip-on silhouette.'},
    {id:'aurelia-flat',name:'Aurelia Metallic Flat',cat:'women',sub:'shoes',type:'Shoes',price:225,img:[I('19c'),I('06')],contain:true,colors:['gold','ivory'],sizes:['36','37','38','39','40'],isNew:true,tag:'New',leather:true,
      desc:'An elegant statement flat crafted from genuine leather with a luminous metallic-gold finish.'},
    {id:'sovereign-sandal',name:'Sovereign Sandal',cat:'women',sub:'shoes',type:'Shoes',price:120,img:[I('19'),I('21')],contain:true,colors:['cream','cognac'],sizes:['36','37','38','39','40','41'],leather:true,
      desc:'Effortless luxury begins with simplicity. Handcrafted from genuine leather with a cushioned footbed.'},
    {id:'noire-fox-fur-coat',name:'Noire Fox Fur Coat',cat:'women',sub:'coats',type:'Coats',price:3500,img:[I('05'),I('22')],colors:['noir'],sizes:['XS','S','M','L','XL'],tag:'Made-to-Order',mto:true,
      desc:'Bold. Timeless. Unapologetically refined. Part of the Luxury Made-to-Order Collection, each coat is cut to your measurements and finished by hand.'},
    {id:'noir-amour-dress',name:'Noir Amour Satin Lace Mini Dress',cat:'women',sub:'dresses',type:'Dresses',price:105,img:[I('07'),I('06')],colors:['black'],sizes:['XS','S','M','L'],low:['S'],
      desc:'Seductive, feminine and effortlessly elegant. Fluid satin with delicate lace detailing and a flattering mini length.'},
    {id:'soiree-lace-dress',name:'Soirée Lace Dress',cat:'women',sub:'dresses',type:'Dresses',price:285,img:[I('06'),I('21')],colors:['black'],sizes:['XS','S','M','L','XL'],isNew:true,tag:'New',
      desc:'An evening dress in sculpted lace with a fitted bodice — composed for occasions that deserve to be remembered.'},
    {id:'vendome-leather-jacket',name:'Vendôme Leather Jacket',cat:'women',sub:'leather-jackets',type:'Leather Jackets',price:595,img:[I('20'),I('05')],colors:['black','cognac'],sizes:['XS','S','M','L','XL'],oos:['XL'],leather:true,isNew:true,
      desc:'Supple genuine lambskin cut in a close, modern silhouette with tonal hardware. A jacket built to become part of your story.'},
    {id:'apres-shearling-wrap',name:'Aprés Shearling Wrap',cat:'women',sub:'apres-warmers',type:'Aprés Warmers',price:420,img:[I('22'),I('05')],colors:['grey','black'],sizes:['One Size'],
      desc:'An indulgent après-ski warmer that drapes over tailoring or knitwear with ease.'},
    {id:'monarch-wool-blend-coat',name:'Monarch Wool-Blend Coat',cat:'men',sub:'coats',type:'Coats',price:295,img:[I('08'),I('01')],colors:['camel','black'],sizes:['S','M','L','XL','XXL'],low:['M'],
      desc:'Commanding, refined and timeless — designed for the man who appreciates tailoring. A substantial wool blend with a clean notch lapel and full lining.'},
    {id:'regent-overcoat',name:'Regent Long Overcoat',cat:'men',sub:'coats',type:'Coats',price:465,img:[I('03'),I('09')],colors:['black','chocolate'],sizes:['S','M','L','XL'],isNew:true,tag:'New',
      desc:'A long, fluid overcoat with dramatic proportions and a softly structured shoulder.'},
    {id:'atlas-leather-jacket',name:'Atlas Leather Jacket',cat:'men',sub:'leather-jackets',type:'Leather Jackets',price:650,img:[I('04'),I('09')],colors:['black'],sizes:['S','M','L','XL','XXL'],leather:true,
      desc:'An oversized leather jacket in heavyweight genuine leather. Strong lines, quiet hardware.'},
    {id:'mens-chelsea-boot',name:'The Chelsea Boot — Men',cat:'men',sub:'boots',type:'Boots',price:295,img:[I('14b'),I('08')],contain:true,colors:['black','chocolate'],sizes:['40','41','42','43','44','45'],leather:true,
      desc:'A timeless everyday essential designed for both men and women, crafted in genuine leather.'},
    {id:'sovereign-leather-belt',name:'Sovereign Leather Belt',cat:'men',sub:'belts',type:'Belts',price:95,img:[I('16'),I('08')],contain:false,colors:['cognac','black'],sizes:['30','32','34','36','38'],leather:true,
      desc:'Full-grain genuine leather with a polished roller buckle. Made to age beautifully.'},
    {id:'gold-standard-eyewear',name:'The Gold Standard Aviator',cat:'sunglasses',sub:'gold-standard',type:'Sunglasses',price:180,img:[I('13'),I('24')],contain:true,colors:['gold','champagne'],sizes:['One Size'],tag:'Signature',unisex:true,
      desc:'Introducing The Gold Standard Eyewear Collection by Glitz Beauté New York — a fine metal frame with gradient lenses and full UV400 protection.'},
    {id:'legacy-navigator',name:'Legacy Navigator',cat:'sunglasses',sub:'aviator',type:'Sunglasses',price:120,img:[I('13'),I('18')],contain:true,colors:['gold','black'],sizes:['One Size'],unisex:true,
      desc:'Crafted for those who appreciate timeless design with a modern edge.'},
    {id:'eclat-tennis-bracelet',name:'Éclat Tennis Bracelet',cat:'jewelry',sub:'tennis-bracelets',type:'Tennis Bracelets',price:185,img:[I('11'),I('10')],contain:true,colors:['gold'],sizes:['6.5"','7"','7.5"'],
      desc:'A fine bracelet finished in gold with a single celestial accent.'},
    {id:'heritage-chain',name:'Heritage Statement Collar',cat:'jewelry',sub:'chains',type:'Chains',price:340,img:[I('10'),I('11')],colors:['gold'],sizes:['One Size'],isNew:true,tag:'New',
      desc:'A sculptural collar of crystal and gold-tone links. Pure evening.'},
    {id:'noir-eau-de-parfum',name:'Glitz Noir Eau de Parfum',cat:'fragrances',sub:'for-her',type:'Fragrance',price:165,img:[I('12'),I('23')],contain:false,colors:['champagne'],sizes:['50 ml','100 ml'],
      desc:'Warm amber, white florals and a soft musk trail. A signature for evening and everything after.'},
    {id:'luxury-body-oil',name:'Luxury Body Oil',cat:'skin',sub:'body-oil',type:'Skin',price:68,img:[I('23'),I('12')],colors:['champagne'],sizes:['100 ml'],
      desc:'A dry-touch body oil that leaves skin luminous and delicately scented.'},
    {id:'silk-bedding-set',name:'Mulberry Silk Bedding Set',cat:'maison',sub:'silk-bedding',type:'Maison',price:890,img:[I('17'),I('02')],colors:['ivory','champagne'],sizes:['Queen','King'],
      desc:'22-momme mulberry silk — duvet cover, fitted sheet and pillowcases in a quiet ivory.'},
  ];

  const byId = Object.fromEntries(P.map(p=>[p.id,p]));
  const fmt = n => '$' + n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
  return {NAV,COLLECTIONS,P,byId,C,fmt,I};
})();
