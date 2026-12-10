const fs=require('fs'),vm=require('vm'),cp=require('child_process'),assert=require('assert');
const folders=[...Array.from({length:17},(_,i)=>`meter-${i+1}`),'koeling-schap-1','koeling-schap-2','diepvries-schap-1','diepvries-schap-2','diepvries-schap-3','catalogus/bulk'];
let count=0,photos=0;const missing=[];
const layout=fs.readFileSync('assets/js/photo-layout-data.js','utf8'),apply=fs.readFileSync('assets/js/apply-photo-layout.js','utf8');
for(let folder of folders){let data=folder+'/products.js';if(folder==='meter-3')data='assets/js/products-meter-3.js';if(folder==='meter-4'){data='assets/js/products-meter-4.js';folder='meter-4-tafelzuur';}
 const text=fs.readFileSync(data,'utf8');assert(text.replace(/\r\n/g,'\n')===cp.execFileSync('git',['show',`HEAD:${data}`],{encoding:'utf8'}).replace(/\r\n/g,'\n'),'Productgegevens gewijzigd: '+data);
 const c={window:{},URL,document:{baseURI:`https://site.test/${folder}/`,currentScript:{src:'https://site.test/assets/js/apply-photo-layout.js'}}};
 vm.runInNewContext(text,c);const before=JSON.parse(JSON.stringify(c.window.KPI_PRODUCTS));vm.runInNewContext(layout,c);vm.runInNewContext(apply,c);
 assert.deepStrictEqual(Array.from(c.window.KPI_PRODUCTS,p=>p.id),before.map(p=>p.id));
 // Historical label crops are review metadata. Both views render the hechsjer as text.
 function inspect(o){if(!o||typeof o!=='object')return;for(const[k,v]of Object.entries(o)){if(k==='kosherMark')continue;if(k==='image'&&typeof v==='string'&&v){const url=new URL(v,c.document.baseURI);if(url.hostname==='site.test'){const file=decodeURIComponent(url.pathname.slice(1));photos++;if(!fs.existsSync(file))missing.push({folder,file});}}else if(v&&typeof v==='object')inspect(v);}}
 c.window.KPI_PRODUCTS.forEach(inspect);count+=before.length;
 console.log(`${folder}: ${before.length} producten, gegevens en IDs behouden.`);
}
console.log(JSON.stringify({products:count,localPhotoReferences:photos,missing},null,2));assert.strictEqual(missing.length,0,'Huidige foto ontbreekt');
