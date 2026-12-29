import {chromium} from 'playwright';
import {preview} from 'vite';
import {readdir} from 'node:fs/promises';
const s=await preview({preview:{port:4176,host:'127.0.0.1'}});
const b=await chromium.launch();
try{for(const width of [320,360,390]){const p=await b.newPage({viewport:{width,height:740}});for(const path of ['/',...(await readdir('dist/case-studies')).filter(f=>f.endsWith('.html')).map(f=>'/case-studies/'+f)]){await p.goto('http://127.0.0.1:4176'+path);const r=await p.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,clipped:[...document.querySelectorAll('.gallery-copy,.work-stack span,.visual-node,.case-body,.case-deck')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.className)}));console.log(width,path,JSON.stringify(r));if(path==='/'){await p.locator('#projects').scrollIntoViewIfNeeded();await p.screenshot({path:'audit-results/gallery-'+width+'.png'})}else if(path.includes('distributed'))await p.screenshot({path:'audit-results/case-'+width+'.png'});}await p.close()}}finally{await b.close();await s.httpServer.close()}
