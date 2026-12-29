import {readFile,readdir,stat} from 'node:fs/promises';
import {gzipSync} from 'node:zlib';
import assert from 'node:assert/strict';
const files=['index.html',...(await readdir('dist/case-studies')).filter(f=>f.endsWith('.html')).map(f=>'case-studies/'+f)];
assert.equal(files.length,7);
for(const file of files){
 const html=await readFile('dist/'+file,'utf8');
 assert.equal((html.match(/<h1[ >]/g)||[]).length,1,file+': one H1');
 assert.match(html,/<main[^>]*id="main"[^>]*tabindex="-1"/,file+': focusable skip target');
 assert.match(html,/<html lang="en"/,file+': document language');
 assert.match(html,/<meta name="description" content="[^"]+"/,file+': description');
 assert.match(html,/<link rel="canonical" href="https:\/\/sivaprasadsrikanthan.github.io\//,file+': canonical');
 assert.match(html,/<meta property="og:image"/,file+': social image');
 const schema=html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
 assert.ok(schema,file+': structured data');JSON.parse(schema[1]);
 assert.ok(!html.includes('<div id="root"></div>'),file+': static page content');
 assert.ok(!html.includes('href="undefined"'),file+': no invalid links');
 for(const match of html.matchAll(/href="(\/(?:case-studies\/[^"?#]+|resume\.pdf)[^" ]*)"/g))await stat('dist'+match[1].split(/[?#]/)[0]);
}
assert.equal(((await readFile('dist/index.html','utf8')).match(/aria-label="Read case study:/g)||[]).length,6);
const assets=(await readdir('dist/assets')).filter(f=>/\.(js|css)$/.test(f));
let total=0;for(const name of assets){const bytes=await readFile('dist/assets/'+name);total+=gzipSync(bytes).length;}
assert.ok(total<110*1024,'Combined compressed JS/CSS budget exceeded');
assert.ok((await stat('dist/profile.jpeg')).size<160*1024,'Portrait byte budget exceeded');
for(const name of assets.filter(f=>f.endsWith('.css')))assert.ok(!(await readFile('dist/assets/'+name,'utf8')).includes('@import'),'No CSS import request chains');
console.log(`Static checks passed for ${files.length} pages. JS/CSS assets: ${(total/1024).toFixed(1)} KiB combined gzip across all routes.`);
