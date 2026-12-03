const fs=require('fs'),path=require('path'),vm=require('vm'),cp=require('child_process');
const files=cp.execFileSync('git',['ls-files','-z'],{encoding:'utf8',maxBuffer:20e6}).split('\0').filter(p=>p&&fs.existsSync(p));
const keep=new Set(), errors=[];
const layoutContext={window:{}};vm.runInNewContext(fs.readFileSync('assets/js/photo-layout-data.js','utf8'),layoutContext);
const layouts=layoutContext.window.KPI_PHOTO_LAYOUT;
function add(value,folder){if(typeof value!=='string'||/^(https?:|data:)/.test(value))return;const p=path.posix.normalize(path.posix.join(folder,value.split(/[?#]/)[0]));if(fs.existsSync(p))keep.add(p);}
function auxiliary(o,folder){if(!o||typeof o!=='object')return;for(const [k,v] of Object.entries(o)){if(k==='image')add(v,folder);else if(v&&typeof v==='object')auxiliary(v,folder);}}
function product(p,folder){const original=p.image&&path.posix.normalize(path.posix.join(folder,p.image.split('?')[0]));const edit=layouts[original];const effective=edit?.image||original;const compact=layoutContext.window.KPI_CURRENT_PHOTO_FILES?.[effective];if(compact)add(compact,'');else if(edit?.image)add(edit.image,'');else add(p.image,folder);for(const v of p.packagingVariants||[])product(v,folder);for(const [k,v] of Object.entries(p))if(k!=='packagingVariants'&&v&&typeof v==='object')auxiliary(v,folder);}
const folders=[...Array.from({length:17},(_,i)=>`meter-${i+1}`),'koeling-schap-1','koeling-schap-2','diepvries-schap-1','diepvries-schap-2','diepvries-schap-3','catalogus/bulk'];
for(let folder of folders){let data=folder+'/products.js';if(folder==='meter-3')data='assets/js/products-meter-3.js';if(folder==='meter-4'){data='assets/js/products-meter-4.js';folder='meter-4-tafelzuur';}try{const c={window:{}};vm.runInNewContext(fs.readFileSync(data,'utf8'),c);if(!Array.isArray(c.window.KPI_PRODUCTS))throw Error('Geen producten');c.window.KPI_PRODUCTS.forEach(p=>product(p,folder));}catch(e){errors.push(data+': '+e.message);}}
const productImages=[...keep];
// Non-product UI references (logos, icons, print layouts, special product images).
const text=files.filter(p=>/\.(html|css|js|svg)$/i.test(p)&&!/(products[^/]*\.js|photo-layout-data\.js)$/.test(p)&&!p.startsWith('output/')&&!p.startsWith('scripts/')).map(p=>fs.readFileSync(p,'utf8')).join('\n');
const images=files.filter(p=>/\.(png|jpe?g|webp|gif|avif)$/i.test(p)&&!p.includes('/source-labels/'));
const referencedNames=new Set([...text.matchAll(/[^\s"'`<>()[\]{};,=]+\.(?:png|jpe?g|webp|gif|avif)\b/gi)].map(m=>path.posix.basename(m[0])));
const uiImages=images.filter(p=>referencedNames.has(path.posix.basename(p)));
for(const p of uiImages)keep.add(p);
const unused=images.filter(p=>!keep.has(p));
const total=ps=>ps.reduce((s,p)=>s+fs.statSync(p).size,0);
const source=files.filter(p=>p.includes('/source-labels/'));
console.log(JSON.stringify({errors,trackedMB:Math.round(total(files)/1048576),sourceMB:Math.round(total(source)/1048576),unusedMB:Math.round(total(unused)/1048576),remainingMB:Math.round((total(files)-total(source)-total(unused))/1048576),keptImages:keep.size,unusedImages:unused.length},null,2));
fs.writeFileSync('output/published-image-audit.json',JSON.stringify({errors,productImages,uiImages,keep:[...keep].sort(),unused:unused.sort(),source},null,2)+'\n');
