// Visible package edges, measured on each source. Match each family to its reference.
(() => {
 const tasty = [0.0606,0.2488,0.9394,0.8166]; // Sweet & Sour Aubergine
 const shug = [0.0981,0.1229,0.9233,0.8771]; // Red Schug
 const eden = [0.0391,0.126,0.9561,0.9195]; // Pittige Aubergineplakjes
 const shefa = [0.018,0.141,0.982,0.875]; // Roomkaas Naturel en Kruiden
 const bounds = {};
 for (const [name, box, reference] of [
  ["tasty-rode-shug-closed.png", [0.0981,0.1229,0.9233,0.8771], shug],
  ["tasty-groene-shug-closed.png", [0.0643,0.124,0.8929,0.8782], shug],
  ["tasty-hummus-closed.png", [0.0478,0.2201,0.9522,0.8038], tasty],
  ["tasty-tahin-closed.png", [0.0478,0.2201,0.9522,0.8054], tasty],
  ["tasty-auberginepate-closed.png", [0.0478,0.2201,0.9522,0.8054], tasty],
  ["tasty-auberginesalade-closed.png", [0.0478,0.2201,0.9522,0.8054], tasty],
  ["tasty-gegrilde-auberginedip-closed.png", [0.0383,0.1962,0.9633,0.8293], tasty],
  ["tasty-auberginedip-closed.png", [0.0383,0.1962,0.9633,0.8293], tasty],
  ["tasty-babaganoush-closed.png", [0.0734,0.2711,0.9266,0.7974], tasty],
  ["tasty-zoetzure-aubergine-closed.png", [0.0606,0.2488,0.9394,0.8166], tasty],
  ["tasty-rodekoolsalade-closed.png", [0.0383,0.1962,0.9633,0.8293], tasty],
  ["tasty-matbucha-closed.png", [0.0383,0.1962,0.9633,0.8293], tasty],
  ["tasty-tonijn-ei-closed.png", [0.0303,0.2026,0.9697,0.8373], tasty],
  ["tasty-tonijn-bosui-closed.png", [0.0303,0.2026,0.9697,0.8373], tasty],
  ["tasty-zalmspread-closed.png", [0.0303,0.2026,0.9697,0.8373], tasty],
  ["tasty-haring-closed.png", [0.0303,0.2026,0.9697,0.8373], tasty],
  ["eden-32-authentique-20261120-toppings.png", [0.0415,0.1284,0.9569,0.9099], eden],
  ["eden-45-pois-chiches-20261120-toppings.png", [0.0439,0.1284,0.9545,0.9099], eden],
  ["eden-46-gourmet-20261120-toppings.png", [0.0343,0.114,0.9577,0.9219], eden],
  ["eden-66-carmel-20261120-toppings.png", [0.0391,0.1292,0.9577,0.9091], eden],
  ["eden-33-tehina-20261120-zijetiket.png", [0.0593,0.1963,0.9333,0.863], eden],
  ["eden-34-aubergine-mayonnaise-20261120.png", [0.0383,0.1284,0.9585,0.9107], eden],
  ["eden-36-aubergine-braisees-20261120.png", [0.0375,0.1292,0.9585,0.9139], eden],
  ["eden-37-aubergine-tranchees-20261120.png", [0.0391,0.126,0.9561,0.9195], eden],
  ["eden-38-aubergine-caviar-20261120.png", [0.038,0.1278,0.9583,0.9139], eden],
  ["eden-35-chou-rouge-mayonnaise-20261120-zijetiket.png", [0.0546,0.2093,0.9491,0.8648], eden],
  ["eden-113-250g.png", [0.0582,0.1404,0.9442,0.8796], eden],
  ["eden-40-carottes-marocaine-20261120.png", [0.0407,0.1259,0.9565,0.9167], eden],
  ["eden-geroosterde-paprikarepen.png", [0.0391,0.1866,0.9617,0.8764], eden],
  ["eden-68-salade-turque-20261120.png", [0.0352,0.1269,0.9565,0.9102], eden],
  ["eden-61-pois-chiches-orientale-20261120-zijetiket.png", [0.0426,0.2204,0.9491,0.8796], eden],
  ["eden-119.png", [0.0359,0.1595,0.9641,0.9043], eden],
  ["eden-121.png", [0.0367,0.1419,0.9506,0.8868], eden],
  ["shefa-roomkaas-olijven-150g.png", [0.009,0.213,0.991,0.783], shefa],
 ]) {
  const folder = reference === shefa ? "koeling-schap-2" : "koeling-schap-1";
  const current = window.KPI_CURRENT_PHOTO_FILES?.[folder+"/images/"+name];
  bounds[name] = {box, reference};
  if (current) bounds[current.split("/").pop()] = bounds[name];
 }
 const observed = new WeakSet();
 function fit(frame) {
  const img=frame.querySelector('img'); if(!img || !img.complete || !img.naturalWidth)return;
  const filename=img.src.split('/').pop().split('?')[0];
  if(!bounds[filename])return;
  const {box,reference}=bounds[filename];
  const f=getComputedStyle(frame), i=getComputedStyle(img);
  if(!img.dataset.tastyPadding)img.dataset.tastyPadding=JSON.stringify([parseFloat(i.paddingLeft)||0,parseFloat(i.paddingRight)||0,parseFloat(i.paddingTop)||0,parseFloat(i.paddingBottom)||0]);
  const [il,ir,it,ib]=JSON.parse(img.dataset.tastyPadding);
  const l=(parseFloat(f.paddingLeft)||0)+il,r=(parseFloat(f.paddingRight)||0)+ir,t=(parseFloat(f.paddingTop)||0)+it,b=(parseFloat(f.paddingBottom)||0)+ib;
  const availableW=frame.clientWidth-l-r,availableH=frame.clientHeight-t-b;
  const unit=Math.min(availableW,availableH); if(unit<=0)return;
  const x=l+(availableW-unit)/2,y=t+(availableH-unit)/2;
  const width=unit*(reference[2]-reference[0])/(box[2]-box[0]);
  const height=unit*(reference[3]-reference[1])/(box[3]-box[1]);
  frame.style.position='relative';
  Object.assign(img.style,{position:'absolute',left:(x+unit*reference[0]-width*box[0])+'px',top:(y+unit*reference[1]-height*box[1])+'px',width:width+'px',height:height+'px',padding:'0',maxWidth:'none',maxHeight:'none',objectFit:'fill',transform:'none'});
 }
 const resize=new ResizeObserver(entries=>entries.forEach(e=>fit(e.target)));
 function scan(){document.querySelectorAll('.photo,.visual,.product-visual').forEach(frame=>{
  const img=frame.querySelector('img');if(!img || !bounds[img.src.split('/').pop().split('?')[0]])return;
  if(!observed.has(frame)){observed.add(frame);resize.observe(frame);img.addEventListener('load',()=>fit(frame));}fit(frame);
 });}
 new MutationObserver(scan).observe(document.body,{childList:true,subtree:true});scan();
})();
