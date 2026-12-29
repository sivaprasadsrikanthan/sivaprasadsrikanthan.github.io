import {chromium} from 'playwright';
import {preview} from 'vite';
import assert from 'node:assert/strict';
const s=await preview({preview:{port:4177,host:'127.0.0.1'}});
const b=await chromium.launch();
try{for(const width of [320,360,390]){const p=await b.newPage({viewport:{width,height:740}});await p.goto('http://127.0.0.1:4177');await p.evaluate(()=>document.fonts.ready);for(const id of ['about','experience','skills','education','contact']){await p.locator('#'+id).scrollIntoViewIfNeeded();const r=await p.locator('#'+id).evaluate(e=>({overflow:document.documentElement.scrollWidth>innerWidth,clipped:[...e.querySelectorAll('h2,h3,p,li,strong,a,article')].filter(n=>n.scrollWidth>n.clientWidth+1).map(n=>n.className||n.tagName)}));console.log(width,id,JSON.stringify(r));assert(!r.overflow);assert.equal(r.clipped.length,0);await p.screenshot({path:'audit-results/'+id+'-'+width+'.png'})}await p.close()}}finally{await b.close();await s.httpServer.close()}
