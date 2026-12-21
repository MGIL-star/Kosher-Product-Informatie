(() => {
  'use strict';
  const root = new URL('../', location.href);
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const normalize = s => String(s ?? '').toLocaleLowerCase('nl').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const icons = {all:'Alles',drinks:'Dranken',pantry:'Voorraadkast',tea:'Koffie & thee',treats:'Koek & chocolade',snacks:'Snacks',bread:'Brood & brioche',home:'Verzorging & huishouden',refrigerated:'Koeling',frozen:'Diepvries'};
  const sources = Array.from({length:17}, (_, i) => ({n:i+1, folder:i===3?'meter-4-tafelzuur':`meter-${i+1}`, data:i===2?'assets/js/products-meter-3.js?v=20261217-goldstar-percentage':i===3?'assets/js/products-meter-4.js?v=20261104-nutrition':i===4?'meter-5/products.js?v=20261106-salt-clean':i===8?'meter-9/products.js?v=20261104-babka':i===9?'meter-10/products.js?v=20261022-kopernik-name-fix':i===11?'meter-12/products.js?v=20261015-para-crunch-white-biscuit':i===13?'meter-14/products.js?v=20261104-bamba-placement':i===14?'meter-15/products.js?v=20261104-bamba-placement':i===15?'meter-16/products.js?v=20261022-pretzel-name':`meter-${i+1}/products.js`}));
  for(let n=1;n<=3;n++) sources.push({n:17+n,folder:`diepvries-schap-${n}`,data:`diepvries-schap-${n}/products.js?v=20261031-tilapiafilets-voedingswaarden`});
  for (const source of sources) {
    if (['meter-1', 'meter-2', 'diepvries-schap-2', 'koeling-schap-2'].includes(source.folder)) source.data = source.data.split('?')[0] + '?v=' + (source.folder === 'meter-2' ? '20261102-advocaat-voedingswaarden' : '20261102-etiket-voedingswaarden');
  }
  for (const source of sources) {
    if (['meter-2', 'meter-6'].includes(source.folder)) source.data = source.data.split('?')[0] + '?v=20261102-pinot-fitness';
  }
  const sectionTitles = [
    'Water · Vruchtensappen', 'Wijn · Druivensap', 'Olie · Azijn · Dranken',
    'Groenten · Olijven · Augurken', 'Sauzen · Soepen · Visconserven',
    'Koffie · Thee · Crackers', 'Pasta · Soep · Maaltijdmixen', 'Honing · Beleg · Kruiden',
    'Cake · Wafels · Repen', 'Koekjes · Biscuits', 'Snoep · Kauwgom',
    'Chocolade · Granola · Bakproducten', 'Chips · Pretzels · Wraps',
    'Bamba · Bissli · Noten', 'Brood · Brioche · Snacks', 'Snacks · Snoep · Sauzen',
    'Verzorging · Huishouden · Kaarsen', 'Diepvries: Vlees · Kip · Vis',
    'Diepvries: Bagels · Pizza · Deegwaren', 'Diepvries: Snacks · Vegetarisch · IJs'
  ];
  sources.forEach(source => source.title = sectionTitles[source.n - 1]);
  sources.push({n:21,title:'Vleeswaren · Salades · Dips',folder:'koeling-schap-1',data:'koeling-schap-1/products.js?v=20261101-tasty-food-ingredienten'});
  sources.push({n:22,title:'Kaas · Zuivel · Verse Pasta',folder:'koeling-schap-2',data:'koeling-schap-2/products.js?v=20261102-etiket-voedingswaarden'});
  for (const source of sources) {
    if (['meter-1', 'meter-2', 'diepvries-schap-1', 'diepvries-schap-2', 'koeling-schap-2'].includes(source.folder)) {
      source.data = source.data.split('?')[0] + '?v=20261103-energie';
    }
  }
  for (const source of sources) source.data = source.data.split('?')[0] + (source.folder === 'meter-12' ? '?v=20261111-laatste-voedingswaarden' : source.folder === 'meter-8' ? '?v=20261210-kruiden-marmelade' : source.folder === 'meter-9' ? '?v=20261217-meter9-gebak' : source.folder === 'meter-5' ? '?v=20261109-labels-5-9' : source.folder === 'meter-10' ? '?v=20261110-meter10-hadar' : '?v=20261106-salt-clean');
  for (const source of sources) if (['diepvries-schap-2','meter-10'].includes(source.folder)) source.data = source.data.split('?')[0] + '?v=20261112-aanvulling';
  for (const source of sources) if (['meter-10','meter-12'].includes(source.folder)) source.data = source.data.split('?')[0] + '?v=20261112-packshots-snap';
  for (const source of sources) if (source.folder === 'meter-13') source.data = 'meter-13/products.js?v=20261112-meter13-batch4';
  for (const source of sources) if (source.folder === 'meter-14') source.data = 'meter-14/products.js?v=20261112-meter14-batch3';
  for (const source of sources) if (['meter-15','diepvries-schap-1'].includes(source.folder)) source.data = source.data.split('?')[0] + '?v=20261112-doritos-formaat';
  for (const source of sources) if (source.folder === 'meter-12') source.data = 'meter-12/products.js?v=20261112-schmerlings-liggend';
  for (const source of sources) if (['meter-15','diepvries-schap-2'].includes(source.folder)) source.data = source.data.split('?')[0] + '?v=20261112-fotocorrecties';
  for (const source of sources) if (source.folder === 'meter-15') source.data = 'meter-15/products.js?v=20261112-liel-formaat';
  for (const source of sources) if (source.folder === 'meter-16') source.data = 'meter-16/products.js?v=20261117-rio-krembo';
  for (const source of sources) if (source.folder === 'meter-17') source.data = 'meter-17/products.js?v=20261117-nederlandse-producttekst';
  for (const source of sources) if (source.folder === 'meter-12') source.data = 'meter-12/products.js?v=20261117-osem-vanille-1kg';
  for (const source of sources) if (source.folder === 'meter-13') source.data = 'meter-13/products.js?v=20261117-telma-kariot';
  for (const source of sources) if (source.folder === 'meter-11') source.data = 'meter-11/products.js?v=20261117-zakjes-formaat';
  for (const source of sources) if (['meter-5', 'koeling-schap-1', 'koeling-schap-2'].includes(source.folder)) source.data = source.data.split('?')[0] + '?v=20261118-producten';
  for (const source of sources) if (['meter-13', 'meter-16'].includes(source.folder)) source.data = source.data.split('?')[0] + '?v=20261118-schapvolgorde';
  for (const source of sources) if (source.folder === 'koeling-schap-1') source.data = 'koeling-schap-1/products.js?v=20261118-hotdogs-correctie';
  for (const source of sources) if (source.folder === 'meter-11') source.data = 'meter-11/products.js?v=20261118-schapvolgorde';
  for (const source of sources) if (['meter-5', 'meter-11', 'meter-13', 'meter-16'].includes(source.folder)) source.data = source.data.split('?')[0] + '?v=20261118-per100g';
  for (const source of sources) if (source.folder === 'meter-11') source.data = 'meter-11/products.js?v=20261118-productfamilies';
  for (const source of sources) if (source.folder === 'meter-5') source.data = 'meter-5/products.js?v=20261118-meter5-vis-mayonaise';
  for (const source of sources) if (['meter-15', 'meter-16'].includes(source.folder)) source.data = source.data.split('?')[0] + '?v=20261118-meter15-correctie';
  for (const source of sources) if (source.folder === 'meter-15') source.data = 'meter-15/products.js?v=20261118-meter15-zonder-doritos';
  for (const source of sources) if (['meter-7', 'meter-15', 'meter-16'].includes(source.folder)) source.data = source.data.split('?')[0] + '?v=20261124-melk-barcode';
  for (const source of sources) if (['meter-5', 'meter-14'].includes(source.folder)) source.data = source.data.split('?')[0] + '?v=20261120-nieuwe-producten';
  for (const source of sources) if (['koeling-schap-1', 'koeling-schap-2'].includes(source.folder)) source.data = source.data.split('?')[0] + '?v=20261120-verpakkingen-schuin';
  for (const source of sources) if (source.folder === 'koeling-schap-1') source.data = source.data.split('?')[0] + '?v=20261121-salades-gelijke-layout';
  for (const source of sources) if (source.folder === "meter-17") source.data = source.data.split("?")[0] + "?v=20261121-hawaii-flesvorm";
  for (const source of sources) if (['meter-4-tafelzuur','meter-14'].includes(source.folder)) source.data = source.data.split('?')[0] + '?v=20261125-bissli-wit';
  for (const source of sources) if (source.folder === 'meter-7') source.data = source.data.split('?')[0] + '?v=20261126-klassieke-noedels';
  for (const source of sources) if (source.folder === 'meter-5') source.data = source.data.split('?')[0] + '?v=20261125-osem-sauzen';
  for (const source of sources) if (source.folder === 'meter-15') source.data = source.data.split('?')[0] + '?v=20261125-liel-hotdogbroodjes';
  for (const source of sources) if (['meter-13','meter-15'].includes(source.folder)) source.data = source.data.split('?')[0] + '?v=20261125-doritos-plaatsing';
  // Catalogus-only groep: altijd als laatste, ook wanneer later producten worden toegevoegd.
  sources.push({n:23,title:'Bulkproducten · Grootverpakkingen',folder:'catalogus/bulk',data:'catalogus/bulk/products.js?v=20261201-bulk-strak',alwaysInMenu:true,catalogOnly:true});
  for (const source of sources) if (['meter-5','meter-13'].includes(source.folder)) source.data = source.data.split('?')[0] + '?v=20261203-nieuwe-producten';
  for (const source of sources) if (source.folder === 'meter-4-tafelzuur') source.data = source.data.split('?')[0] + '?v=pekel-netto650';
  for (const source of sources) if (['meter-5','meter-6'].includes(source.folder)) source.data = source.data.split('?')[0] + '?v=20261203-packshots-5-6';
  for (const source of sources) if (source.folder === 'meter-5') source.data = source.data.split('?')[0] + '?v=20261203-riga-origineel';
  for (const source of sources) if (['meter-13', 'meter-15'].includes(source.folder)) source.data = source.data.split('?')[0] + '?v=20261209-doritos-foto';
  for (const source of sources) if (source.folder === 'meter-6') source.data = source.data.split('?')[0] + '?v=20261214-fitness';
  for (const source of sources) if (source.folder === 'meter-13') source.data = source.data.split('?')[0] + '?v=20261215-poco-loco';
  for (const source of sources) if (source.folder === 'meter-12') source.data = source.data.split('?')[0] + '?v=20261218-fotoreeks';
  for (const source of sources) if (['meter-1', 'meter-5', 'meter-7', 'meter-13', 'meter-16'].includes(source.folder)) source.data = source.data.split('?')[0] + '?v=20261216-schapplaatsingen';
  for (const source of sources) if (source.folder === 'meter-5') source.data = 'meter-5/products.js?v=20261217-al-arz-formaat';
  for (const source of sources) if (source.folder === 'meter-7') source.data = 'meter-7/products.js?v=davidovich-800';
  for (const source of sources) if (['meter-12','meter-13','meter-14','meter-15','meter-16','diepvries-schap-1'].includes(source.folder)) source.data = source.folder + "/products.js?v=krembo-liebers";
  for (const source of sources) if ([12,13,15,16].includes(source.n)) source.data = source.folder + "/products.js?v=osem-400";
  for (const source of sources) if (source.folder === 'meter-10') source.data = 'meter-10/products.js?v=20261217-ringkoekjes';
  let products=[], active='all', activeMeter='all', failures=[];
  const translatedSearch = new Map();
  let cart={};
  try {const saved=JSON.parse(localStorage.getItem('kosher-catalog-cart') || '{}');for(const [k,v] of Object.entries(saved))if(Number.isInteger(v)&&v>0)cart[k]=Math.min(v,999);}catch{}
  const classify = (p,n,folder) => folder==='catalogus/bulk'?'pantry':folder?.startsWith('koeling-')?'refrigerated':n>17?'frozen':n===17?'home':n<=2||n===16&&p.category==='Dranken'?'drinks':n===6?'tea':[9,10,11,12].includes(n)?'treats':[13,14,16].includes(n)?'snacks':n===15?(p.category==='Brood & brioche'?'bread':'snacks'):'pantry';
  async function sharedScript(path){await new Promise((resolve,reject)=>{const script=document.createElement('script');script.src=path;script.onload=resolve;script.onerror=reject;document.head.append(script);});}
  function image(p,cls=''){return p.image?`<img class="${cls}" src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" decoding="async">`:'';}
  function syncCartIcons() {
    for (const button of document.querySelectorAll('#products .cart-icon-add')) {
      const quantity = cart[button.dataset.add] || 0;
      if (Number(button.dataset.quantity || 0) === quantity) continue;
      const inCart = quantity > 0;
      if (inCart) button.dataset.quantity = quantity;
      else { delete button.dataset.quantity; button.querySelector('.cart-drop')?.remove(); }
      button.classList.toggle('in-cart', inCart);
      button.title = inCart ? `Op uw boodschappenlijst: ${quantity} ${quantity === 1 ? 'stuk' : 'stuks'}. Nog één toevoegen` : 'Toevoegen aan boodschappenlijst';
      if (inCart) button.setAttribute('aria-description', button.title);
      else button.removeAttribute('aria-description');
    }
  }
  function save(){syncCartIcons();try{localStorage.setItem('kosher-catalog-cart',JSON.stringify(cart));}catch{}updateCount();}
  function updateCount(){window.CatalogTranslation?.beforeUpdate();const count=Object.values(cart).reduce((a,b)=>a+b,0);const basket=$('#cart-open');basket.dataset.count=count;
    $('#cart-count').textContent=`${count} ${count===1?'artikel':'artikelen'}`;window.CatalogTranslation?.refresh();}
  function toast(message){window.CatalogTranslation?.beforeUpdate();$('#toast').textContent=message;$('#toast').classList.add('visible');clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('#toast').classList.remove('visible'),2200);window.CatalogTranslation?.refresh();}
  function add(key,quantity=1){if(!products.some(p=>p.key===key))return;const amount=Number.isInteger(quantity)?Math.max(1,Math.min(999,quantity)):1;cart[key]=Math.min((cart[key]||0)+amount,999);save();toast('Toegevoegd aan uw boodschappenlijst');if($('#cart-dialog').open)renderCart();}
  function showAddedQuantity(button, quantity) {
    button.querySelector('.cart-drop')?.remove();
    const number = document.createElement('span');
    number.className = 'cart-drop notranslate';
    number.setAttribute('aria-hidden', 'true');
    number.textContent = quantity;
    button.append(number);
    number.addEventListener('animationend', () => number.remove(), { once:true });
    setTimeout(() => number.remove(), 1200);
  }
  function selectCategory(key){active=key;renderCategories();render();}
  function renderCategories(){const counts={};for(const p of products)counts[p.group]=(counts[p.group]||0)+1;$('#categories').innerHTML=Object.entries(icons).filter(([k])=>k==='all'||counts[k]).map(([k,label])=>`<button data-group="${k}" aria-pressed="${active===k}">${label}<span>${k==='all'?products.length:counts[k]}</span></button>`).join('');}
  // Menu labels stay local so opening or filtering the list never waits for translation.
  const menuText = {
    nl: ['Menu','Menu openen','Menu sluiten','Productcategorieën','Zoek een categorie','Bijvoorbeeld water of chocolade','Geen categorie gevonden.','Route naar de winkel','Open in'],
    en: ['Menu','Open menu','Close menu','Product categories','Search categories','For example, water or chocolate','No category found.','Directions to the store','Open in'],
    fr: ['Menu','Ouvrir le menu','Fermer le menu','Catégories de produits','Rechercher une catégorie','Par exemple, eau ou chocolat','Aucune catégorie trouvée.','Itinéraire vers le magasin','Ouvrir dans'],
    iw: ['תפריט','פתיחת התפריט','סגירת התפריט','קטגוריות מוצרים','חיפוש קטגוריה','למשל מים או שוקולד','לא נמצאה קטגוריה.','ניווט לחנות','פתיחה ב־']
  };
  // Indexed by source.n, with 0 reserved for the complete assortment.
  const menuSections = {
    en: [
      'All products','Water · Fruit juices','Wine · Grape juice','Oil · Vinegar · Drinks',
      'Vegetables · Olives · Pickles','Sauces · Soups · Canned fish','Coffee · Tea · Crackers',
      'Pasta · Soup · Meal mixes','Honey · Spreads · Spices','Cakes · Waffles · Bars',
      'Cookies · Biscuits','Candy · Chewing gum','Chocolate · Granola · Baking supplies',
      'Chips · Pretzels · Wraps','Bamba · Bissli · Nuts','Bread · Brioche · Snacks',
      'Snacks · Candy · Sauces','Personal care · Household · Candles','Frozen: Meat · Chicken · Fish',
      'Frozen: Bagels · Pizza · Dough','Frozen: Snacks · Vegetarian · Ice cream',
      'Cold cuts · Salads · Dips','Cheese · Dairy · Fresh pasta','Bulk products · Large packs'
    ],
    fr: [
      'Tous les produits','Eau · Jus de fruits','Vin · Jus de raisin','Huile · Vinaigre · Boissons',
      'Légumes · Olives · Cornichons','Sauces · Soupes · Conserves de poisson','Café · Thé · Crackers',
      'Pâtes · Soupe · Préparations pour repas','Miel · Tartinades · Épices','Gâteaux · Gaufres · Barres',
      'Cookies · Biscuits','Bonbons · Chewing-gums','Chocolat · Granola · Aides à la pâtisserie',
      'Chips · Bretzels · Wraps','Bamba · Bissli · Fruits à coque','Pain · Brioche · Encas',
      'Encas · Bonbons · Sauces','Hygiène · Entretien · Bougies','Surgelés : Viande · Poulet · Poisson',
      'Surgelés : Bagels · Pizza · Pâtes','Surgelés : Encas · Produits végétariens · Glaces',
      'Charcuterie · Salades · Sauces à tremper','Fromage · Produits laitiers · Pâtes fraîches','Grands formats · Gros conditionnements'
    ],
    iw: [
      'כל המוצרים','מים · מיצי פירות','יין · מיץ ענבים','שמן · חומץ · משקאות',
      'ירקות · זיתים · מלפפונים חמוצים','רטבים · מרקים · שימורי דגים','קפה · תה · קרקרים',
      'פסטה · מרק · תערובות להכנת ארוחות','דבש · ממרחים · תבלינים','עוגות · ופלים · חטיפים',
      'עוגיות · ביסקוויטים','ממתקים · מסטיקים','שוקולד · גרנולה · מוצרי אפייה',
      'צ׳יפס · בייגלה · טורטיות','במבה · ביסלי · אגוזים','לחם · בריוש · חטיפים',
      'חטיפים · ממתקים · רטבים','טיפוח · משק בית · נרות','קפואים: בשר · עוף · דגים',
      'קפואים: בייגל · פיצה · בצקים','קפואים: חטיפים · מוצרים צמחוניים · גלידות',
      'נקניקים · סלטים · מטבלים','גבינות · מוצרי חלב · פסטה טרייה','מוצרים בכמויות גדולות · אריזות גדולות'
    ]
  };
  function localizeMenu() {
    const code = window.CatalogTranslation?.language || 'nl';
    const [title,open,close,categories,search,hint,empty,route,launch] = menuText[code];
    const menu = $('#catalog-menu');
    menu.lang = code === 'iw' ? 'he' : code;
    menu.dir = code === 'iw' ? 'rtl' : 'ltr';
    $('#catalog-menu-open span').textContent = title;
    $('#catalog-menu-open').setAttribute('aria-label',open);
    $('#catalog-menu-title').textContent = title;
    menu.querySelector('.close').setAttribute('aria-label',close);
    const summaries = menu.querySelectorAll('summary');
    summaries[0].lastChild.textContent = categories;
    summaries[1].lastChild.textContent = route;
    menu.querySelector('label').textContent = search;
    $('#catalog-menu-search').placeholder = hint;
    $('#catalog-menu-items').setAttribute('aria-label',categories);
    $('#catalog-menu-empty').textContent = empty;
    menu.querySelectorAll('.store-route a').forEach((link,i)=>{
      link.textContent = launch + (code === 'iw' ? '' : ' ') + (i ? 'Google Maps' : 'Waze') + ' ↗';
    });
    renderMenu();
  }
  window.addEventListener('catalog:language-changed',localizeMenu);
  function renderMenu(){
    const titles = menuSections[window.CatalogTranslation?.language];
    const query=normalize($('#catalog-menu-search').value).trim();
    const choices=[{folder:'all',title:'Alle producten'},...sources.filter(source=>source.alwaysInMenu||products.some(p=>p.meter===source.folder))];
    const visible=choices.map(source=>({...source,title:titles?.[source.n ?? 0] || source.title})).filter(source=>!query||normalize(source.title).includes(query));
    $('#catalog-menu-items').innerHTML=visible.map(source=>'<button type="button" data-catalog-section="'+esc(source.folder)+'" aria-current="'+(activeMeter===source.folder?'true':'false')+'">'+esc(source.title)+'</button>').join('');
    $('#catalog-menu-empty').hidden=visible.length>0;
  }
  $('#catalog-menu-open').addEventListener('click',() => {
    const menu = $('#catalog-menu');
    menu.querySelectorAll('details').forEach(section => section.open = false);
    $('#catalog-menu-search').value = '';
    localizeMenu();
    menu.showModal();
    menu.scrollTop = 0;
  });
  $('#catalog-menu-search').addEventListener('input',renderMenu);
  $('#catalog-menu-items').addEventListener('click',event=>{
    const button=event.target.closest('[data-catalog-section]');if(!button)return;
    activeMeter=button.dataset.catalogSection;active='all';$('#search').value='';renderCategories();render();
    $('#catalog-menu').close();$('#assortiment').scrollIntoView({block:'start'});
  });
  function card(p){return `<article class="product-card"><button class="product-open" data-product="${esc(p.key)}" aria-label="Bekijk ${esc(p.name)}"><div class="photo${p.image?'':' placeholder'}">${p.image?image(p):'Foto volgt'}</div><div class="card-copy"><h3 data-source-title="${esc(p.name)}">${esc(p.name)}</h3><span class="brand notranslate" translate="no">${esc(p.brand)}</span><p class="weight">${esc(p.variant)}</p></div></button><button class="cart-icon-add" data-add="${esc(p.key)}" aria-label="${esc(p.name)} toevoegen aan boodschappenlijst" title="Toevoegen aan boodschappenlijst"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3h2l2.5 12h11l2-8H6"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg></button></article>`;}
  function render(){
    for (const card of document.querySelectorAll('.product-open[data-product]')) {
      const title = card.querySelector('h3')?.textContent;
      if (title) translatedSearch.set(card.dataset.product, title);
    }
    window.CatalogTranslation?.beforeUpdate();
    const query=normalize($('#search').value);
    const filtered=products.filter(p=>(active==='all'||p.group===active)&&(activeMeter==='all'||p.meter===activeMeter)&&window.CatalogSearch.matches(p,query,translatedSearch.get(p.key)||''));
    $('#result-title').textContent='Ons assortiment';
    $('#result-count').textContent=(activeMeter==='all'?'':sources.find(source=>source.folder===activeMeter).title+' · ')+`${filtered.length} ${filtered.length===1?'product':'producten'}`;
    const suggestions=filtered.length?[]:window.CatalogSearch.suggestions(query);
    $('#search-suggestions').innerHTML=suggestions.length?'<span>Probeer breder te zoeken:</span> '+suggestions.map(item=>'<button type="button" class="outline" data-search-suggestion="'+esc(item.query)+'">'+esc(item.label)+'</button>').join(''):'';
    $('#products').innerHTML=sources.map(source=>{
      const items=filtered.filter(p=>p.meter===source.folder);
      if(!items.length)return '';
      return `<section class="meter-section" data-meter="${esc(source.folder)}" aria-label="${esc(source.title)}"><div class="product-grid">${items.map(card).join('')}</div></section>`;
    }).join('')||(activeMeter==='catalogus/bulk'&&!products.some(p=>p.meter===activeMeter)?'<p class="no-results">Deze productgroep wordt binnenkort aangevuld.</p>':'<p class="no-results">Geen producten gevonden. Probeer een andere zoekterm.</p>');
    syncCartIcons();
    window.CatalogTranslation?.refresh();
  }
  function section(title,text){return text?`<section><h3>${title}</h3><p>${esc(text)}</p></section>`:'';}
  function openProduct(key) {window.CatalogTranslation?.beforeUpdate();
    const p=products.find(p=>p.key===key);if(!p)return;
    const declaredAllergens=Array.isArray(p.allergens)
      ? p.allergens.filter(a=>! /^(geen allergenen vermeld|geen declaratieplichtige allergenen vermeld)$/i.test(String(a).trim()))
      : [];
    const allergens=declaredAllergens.length
      ? declaredAllergens.map(a=>'<span class="allergen">'+esc(a)+'</span>').join('')
      : '<span class="allergen-free">Geen allergenen vermeld</span>';
    const info=Object.entries(p.productInfo||{}).map(([label,value])=>'<p><strong>'+esc(label)+':</strong> '+esc(value)+'</p>').join('')
      +(p.preparation?'<p><strong>Bereiding:</strong> '+esc(p.preparation)+'</p>':'')
      +(p.note?'<p>'+esc(p.note)+'</p>':'');
    const kosherLines=Array.isArray(p.kosherLines)&&p.kosherLines.length?p.kosherLines:(p.kosher?[String(p.kosher)]:[]);
    const kosher=kosherLines.map(line=>String(line).replace(/\s*\(parve\)|\b(?:kosher\s+)?parve\b/gi,'').replace(/^Kosher Parve\s*·\s*([^·.]+)/i,'$1 (Parve)').replace(/^Parve\s*·\s*([^·.]+)/i,'$1 (Parve)').replace(/\s*·\s*Parve\b/gi,' (Parve)').replace(/\s*[·,]\s*/g,' ').replace(/\.$/,'').trim()).filter(Boolean).map(esc).join('<br>');
    $('#product-detail').innerHTML='<div class="dialog-product">'
      +'<div class="product-visual product-visual-large">'+image(p,'detail-image')+'</div>'
      +'<p class="image-disclaimer">Afbeelding kan afwijken van de actuele verpakking.</p>'
      +'<div class="dialog-heading"><h2 data-source-title="'+esc(p.name)+'" id="dialog-title">'+esc(p.name)+'</h2><p class="notranslate" translate="no">'+esc(p.brand)+'</p>'+(p.variant?'<span>'+esc(p.variant)+'</span>':'')+'</div>'
      +'<div class="catalog-purchase"><button class="primary" data-add="'+esc(p.key)+'">Toevoegen aan boodschappenlijst</button></div>'
      +(info?(p.meter.startsWith('diepvries-schap-')?'<section>'+info+'</section>':'<section><h3>'+(p.isWine?'Productinformatie / wijnstijl':'Productinformatie')+'</h3>'+info+'</section>'):'')
      +(p.ingredients?'<section><h3>'+(p.ingredientsPartial?'Bekende ingrediënten':'Ingrediënten')+'</h3><p>'+window.KPI_emphasizeAllergens(p.ingredients)+'</p>'+(p.ingredientNote||p.ingredientsNote?'<p>'+esc(p.ingredientNote||p.ingredientsNote)+'</p>':'')+'</section>':'')
      +(p.catalogType==='nonfood'&&p.composition?'<section class="product-composition"><h3>'+esc(p.composition.heading||'Ingrediënten (INCI)')+'</h3>'+(p.composition.text?'<p>'+esc(p.composition.text)+'</p>':'')+(p.composition.note?'<p class="composition-note">'+esc(p.composition.note)+'</p>':'')+'</section>':'')
      +(p.catalogType!=='nonfood'&&p.allergens!==null?'<section><h3>Allergenen</h3><div class="allergen-list">'+allergens+'</div>'+(p.allergenNote?'<p>'+esc(p.allergenNote)+'</p>':'')+'</section>':'')
      +section('Kan bevatten',p.mayContain)+section('Waarschuwing',p.warning)
      +(kosher?'<section class="hechsher"><h3>Hechser</h3><p class="notranslate" translate="no">'+kosher+'</p></section>':'')
      +'<section class="ean'+(p.nutrition?' ean-with-nutrition':'')+'"><h3>Barcode / EAN</h3><p>'+esc(p.ean||'Niet bekend')+'</p></section>'
      +(p.nutrition?'<section class="nutrition"><h3>Voedingswaarden '+esc(p.nutritionUnit||'per 100 g')+'</h3><table class="nutrition-table"><tbody>'+Object.entries(p.nutrition).map(([label,value])=>'<tr><th scope="row">'+esc(label)+'</th><td>'+esc(value)+'</td></tr>').join('')+'</tbody></table></section>':'')+'</div>';
    window.KPI_normalizeProductLayout($('#product-detail'), p);
    const productDialog = $('#product-dialog'); if (!productDialog.open) productDialog.showModal();
    window.CatalogTranslation?.refresh();
  }
  function cartRows(){return Object.entries(cart).map(([key,qty])=>({p:products.find(p=>p.key===key),qty,key})).filter(row=>row.p);}
  function renderCart(){window.CatalogTranslation?.beforeUpdate();const rows=cartRows();const total=rows.reduce((sum,row)=>sum+row.qty,0);$('#cart-summary').textContent=`${total} ${total===1?'artikel':'artikelen'} · ${rows.length} ${rows.length===1?'product':'verschillende producten'}`;$('#cart-items').innerHTML=rows.length?rows.map(({p,qty,key})=>`<div class="cart-item">${p.image?image(p):'<div></div>'}<div><span class="brand notranslate" translate="no">${esc(p.brand)}</span><h3 data-source-title="${esc(p.name)}">${esc(p.name)}</h3><p>${esc(p.variant)}</p><div class="quantity"><button data-minus="${key}" aria-label="Eén minder ${esc(p.name)}">−</button><input type="number" min="1" max="999" value="${qty}" data-qty="${key}" aria-label="Aantal ${esc(p.name)}"><button data-plus="${key}" aria-label="Eén meer ${esc(p.name)}">+</button><button class="remove" data-remove="${key}">Verwijderen</button></div></div></div>`).join(''):'<div class="empty-cart"><h3>Uw boodschappenlijst is nog leeg</h3><p>Ontdek het assortiment en voeg uw favorieten toe.</p><button class="outline" data-close="cart-dialog">Verder kijken</button></div>';$('#whatsapp-share').hidden=!rows.length;window.dispatchEvent(new Event('catalog:cart-rendered'));window.CatalogTranslation?.refresh();}
  function openCart(){renderCart();$('#cart-dialog').showModal();window.CatalogTranslation?.refresh();}
  document.addEventListener('click',event=>{const b=event.target.closest('button');if(!b)return;if(b.dataset.add){
      const key = b.dataset.add;
      const before = cart[key] || 0;
      add(key);
      if (b.classList.contains('cart-icon-add') && cart[key] > before) showAddedQuantity(b, cart[key]);
    }if(b.dataset.product)openProduct(b.dataset.product);if(b.dataset.close)document.getElementById(b.dataset.close).close();if(b.dataset.group)selectCategory(b.dataset.group);if(b.dataset.searchSuggestion){$('#search').value=b.dataset.searchSuggestion;render();}if(b.dataset.category){selectCategory(b.dataset.category==='Diepvries'?'frozen':'home');$('#assortiment').scrollIntoView();}if(b.dataset.remove){delete cart[b.dataset.remove];save();renderCart();}if(b.dataset.minus||b.dataset.plus){const k=b.dataset.minus||b.dataset.plus;cart[k]=Math.max(1,Math.min(999,cart[k]+(b.dataset.plus?1:-1)));save();renderCart();}});
  $('#cart-items').addEventListener('change',e=>{if(e.target.dataset.qty){cart[e.target.dataset.qty]=Math.max(1,Math.min(999,parseInt(e.target.value,10)||1));save();renderCart();}});
  $('#whatsapp-share').addEventListener('submit',event=>{event.preventDefault();const input=$('#whatsapp-phone');if(!input.reportValidity())return;const raw=input.value.trim();let digits=raw.replace(/\D/g,'');if(raw.startsWith('00'))digits=digits.slice(2);else if(!raw.startsWith('+')){input.setCustomValidity('Gebruik een internationaal nummer met landnummer, bijvoorbeeld +31 6 12345678.');input.reportValidity();input.addEventListener('input',()=>input.setCustomValidity(''),{once:true});return;}if(digits.length<8){input.setCustomValidity('Controleer het telefoonnummer en landnummer.');input.reportValidity();input.addEventListener('input',()=>input.setCustomValidity(''),{once:true});return;}const rows=cartRows();if(!rows.length)return;const lines=rows.map(({p,qty})=>`${qty}x ${[p.brand,p.name,p.variant].filter(Boolean).join(' ')}`);const message=lines.join('\n');const link=document.createElement('a');link.href=`https://wa.me/${digits}?text=${encodeURIComponent(message)}`;link.target='_blank';link.rel='noopener noreferrer';link.click();});
  $('#cart-open').onclick=openCart;$('#cart-bottom').onclick=openCart;$('#search').oninput=render;$('#sort').onchange=render;
  for(const d of document.querySelectorAll('dialog'))d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}});
  updateCount();
  async function load(){
    for(const source of sources){
      try{
        window.KPI_PRODUCTS=undefined;
        await sharedScript(new URL(source.data+'?catalog='+Date.now(),root).href);
        if(!Array.isArray(window.KPI_PRODUCTS))throw Error('Invalid data');
        const base=new URL(source.folder+'/',root);
        const meterProducts=window.KPI_PRODUCTS
          .filter(p=>!p.temporarilyHidden&&(!p.detailsPending||source.folder==='koeling-schap-2'||(source.folder==='meter-5'&&[47,48].includes(p.id))))
          .map(p=>({...p,key:`${source.folder}:${p.id}`,meter:source.folder,meterTitle:source.title,
            group:classify(p,source.n,source.folder),image:p.image?new URL(p.image,base).href:'',
            packagingVariants:p.packagingVariants?.map(pack=>({...pack,image:pack.image?new URL(pack.image,base).href:''}))}));
        products.push(...meterProducts);
        if(source.n===3){
          // De onderste plank volgt dezelfde volgorde als het QR-overzicht.
          for(const id of [17,16]){
            const product=meterProducts.find(p=>p.id===id);
            (product?.packagingVariants||[]).forEach((pack,index)=>{
              if(!pack.image)return;
              const {packagingVariants,imageFrame,imageBounds,imagePresentation,imageScale,...details}=product;
              products.push({...details,key:`${product.key}:pack:${index}`,name:`${product.name} Sixpack`,
                variant:`${pack.quantity} × ${pack.unitContent}${product.alcoholLabel ? ' · ' + product.alcoholLabel : ''}`,
                image:pack.image,ean:pack.barcode||product.ean});
            });
          }
        }
      }catch{failures.push(source.folder);}
    }
    if(failures.length){$('#load-error').hidden=false;$('#load-error').textContent='Een deel van het assortiment kon niet worden geladen. Vernieuw de pagina om het opnieuw te proberen.';}
    window.CATALOG_GROUPS=sources.map(source=>({title:source.title,products:products.filter(p=>p.meter===source.folder)}));
    await sharedScript(new URL('assets/js/apply-photo-layout.js?v=20261203-current-photos',root).href);
    // Product files remain the source; the bulk group is exclusive to this catalogue.
    renderCategories();render();const picks=[products.find(p=>p.key==='meter-8:56'),products.find(p=>p.key==='meter-6:48'),products.find(p=>p.key==='meter-13:1')].filter(p=>p?.image);if($('#hero-products'))$('#hero-products').innerHTML=picks.map(p=>image(p)).join('');
    for(const key of Object.keys(cart))if(!products.some(p=>p.key===key)&&!failures.length)delete cart[key];save();
    await sharedScript(new URL('photo-layout.js?v=20261218-snacks',location.href).href);
    window.catalogActions={addToCart:add};
    window.catalogPreview={get products(){return products;},get cart(){return {...cart};},failures};if($('#cart-dialog').open)renderCart();
  }
  load();
})();

{
  const panels = document.querySelectorAll('.header-actions details');
  for (const panel of panels) {
    panel.addEventListener('toggle', () => {
      if (panel.open) panel.querySelector('input')?.focus();
    });
    panel.addEventListener('keydown', event => {
      if (event.key === 'Escape' && panel.open) {
        panel.open = false;
        panel.querySelector('summary').focus();
      }
    });
    document.addEventListener('click', event => {
      if (!panel.contains(event.target) || event.target.closest('.glink')) panel.open = false;
    });
  }
}
