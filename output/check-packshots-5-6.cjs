const fs=require('fs'),vm=require('vm'),cp=require('child_process'),assert=require('assert');
const read=s=>{let c={window:{}};vm.runInNewContext(s,c);return JSON.parse(JSON.stringify(c.window.KPI_PRODUCTS));};
const skip=new Set(['image','imageBounds','imageFrame','imagePresentation','imageScale','imageEdited']);
const strip=rows=>rows.map(p=>Object.fromEntries(Object.entries(p).filter(([k])=>!skip.has(k))));
for(const m of [5,6]){
 const path=`meter-${m}/products.js`,before=read(cp.execFileSync('git',['show',`HEAD:${path}`],{encoding:'utf8'})),after=read(fs.readFileSync(path,'utf8'));
 assert.deepStrictEqual(strip(before.filter(p=>m!==5||p.id!==32)),strip(after));
 if(m===5){
  assert(!after.some(p=>p.id===32));
  assert.strictEqual(after.find(p=>p.id===34).imageFrame.aspectRatio,after.find(p=>p.id===37).imageFrame.aspectRatio);
  assert.strictEqual(after.find(p=>p.id===44).imageScale,0.85);
 }
 for(const p of after)if(/sharp-20261203|upright-20261203/.test(p.image))assert(fs.existsSync(`meter-${m}/${p.image}`));
 console.log(`Meter ${m}: ${after.length} producten, gegevens en volgorde behouden, fotopaden geldig.`);
}
