import {chromium} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import {preview} from 'vite';
import {readdir,mkdir,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const server=await preview({preview:{host:'127.0.0.1',port:4173,strictPort:true}});
let browser;
const reports=[];
try{
 browser=await chromium.launch({headless:true});
 const paths=['/',...(await readdir('dist/case-studies')).filter(f=>f.endsWith('.html')).map(f=>'/case-studies/'+f)];
 for(const theme of ['dark','light']){
  const context=await browser.newContext({viewport:theme==='dark'?{width:1280,height:900}:{width:390,height:844}});
  await context.addInitScript(t=>localStorage.theme=t,theme);
  const page=await context.newPage();
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  for(const path of paths){
   await page.goto('http://127.0.0.1:4173'+path,{waitUntil:'networkidle'});
   assert.equal(await page.locator('h1').count(),1,path);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,path+' overflow');
   const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
   reports.push({path,theme,violations:result.violations.map(v=>({id:v.id,impact:v.impact,description:v.description,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})),incomplete:result.incomplete.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))});
  }
  await page.goto('http://127.0.0.1:4173/',{waitUntil:'networkidle'});
  await page.keyboard.press('Tab');assert.equal(await page.locator('.skip').evaluate(e=>e===document.activeElement),true,'skip link first');
  await page.keyboard.press('Enter');assert.equal(await page.locator('main').evaluate(e=>e===document.activeElement),true,'skip link focuses main');
  await page.getByRole('button',{name:'Full Stack',exact:true}).click();assert.equal(await page.locator('.gallery-copy h3').innerText(),'Student Management System');
  await page.getByRole('button',{name:'All',exact:true}).click();assert.equal(await page.locator('.gallery-card').count(),6);
  const previous=await page.locator('html').getAttribute('data-theme');await page.locator('.theme-toggle').click();assert.notEqual(await page.locator('html').getAttribute('data-theme'),previous);
  assert.deepEqual(errors,[],'No runtime or hydration errors');
  await context.close();
 }
 const nojs=await browser.newContext({javaScriptEnabled:false});const page=await nojs.newPage();
 for(const path of paths){await page.goto('http://127.0.0.1:4173'+path);assert.equal(await page.locator('h1').count(),1,'Static H1 '+path);assert.ok((await page.locator('main').innerText()).length>300,'Static content '+path);}
 await nojs.close();
}finally{
 await mkdir('audit-results',{recursive:true});await writeFile('audit-results/accessibility.json',JSON.stringify(reports,null,2));
 if(browser)await browser.close();await new Promise(resolve=>server.httpServer.close(resolve));
}
const violations=reports.flatMap(r=>r.violations.map(v=>({path:r.path,theme:r.theme,...v})));
if(violations.length){console.error(JSON.stringify(violations,null,2));process.exitCode=1;}
else console.log(`Accessibility checks passed on ${reports.length} page/theme combinations; keyboard navigation, interactive controls, hydration, and no-JavaScript content verified.`);
