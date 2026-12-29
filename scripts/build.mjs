import {build} from 'vite';
import {readFile,writeFile,mkdir,rm} from 'node:fs/promises';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const base='https://sivaprasadsrikanthan.github.io';
const escape=value=>value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
await build();
await build({configFile:false,publicDir:false,build:{ssr:'src/prerender.jsx',outDir:'.prerender',emptyOutDir:true,rollupOptions:{output:{entryFileNames:'renderer.js'}}}});
const {renderPages}=await import(pathToFileURL(resolve('.prerender/renderer.js')).href);
const pages=renderPages();
for(const page of pages){
 const file=resolve('dist',page.path);
 let html=await readFile(file,'utf8');
 const oldHead=html.match(/<head>([\s\S]*?)<\/head>/)[1];
 const assets=(oldHead.match(/<script[^>]*type="module"[^>]*>[\s\S]*?<\/script>|<link[^>]*rel="(?:stylesheet|modulepreload)"[^>]*>/g)||[]).filter(tag=>!tag.includes('fonts.googleapis.com'));
 const person={'@type':'Person','@id':base+'/#person',name:'Sivaprasad Srikanthan',url:base+'/',image:base+'/profile.jpeg',sameAs:['https://github.com/sivaprasadsrikanthan','https://www.linkedin.com/in/sivaprasad-srikanthan']};
 const schema=page.url==='/'?{'@context':'https://schema.org','@graph':[person,{'@type':'ProfilePage','@id':base+'/',url:base+'/',name:page.title,description:page.description,mainEntity:{'@id':base+'/#person'}}]}:{'@context':'https://schema.org','@type':'TechArticle',headline:page.title.split(' | ')[0],description:page.description,url:base+page.url,author:person};
 const head=`<meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><title>${escape(page.title)}</title><meta name="description" content="${escape(page.description)}"/><meta name="theme-color" content="#080c18"/><link rel="canonical" href="${base+page.url}"/><link rel="icon" type="image/svg+xml" href="/favicon.svg"/><meta property="og:type" content="${page.url==='/'?'website':'article'}"/><meta property="og:locale" content="en_US"/><meta property="og:site_name" content="Sivaprasad Srikanthan"/><meta property="og:title" content="${escape(page.title)}"/><meta property="og:description" content="${escape(page.description)}"/><meta property="og:url" content="${base+page.url}"/><meta property="og:image" content="${base}/profile.jpeg"/><meta property="og:image:alt" content="Sivaprasad Srikanthan"/><meta name="twitter:card" content="summary"/><meta name="twitter:title" content="${escape(page.title)}"/><meta name="twitter:description" content="${escape(page.description)}"/><meta name="twitter:image" content="${base}/profile.jpeg"/><meta name="twitter:image:alt" content="Sivaprasad Srikanthan"/><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&amp;family=Space+Grotesk:wght@400;500;600;700&amp;display=swap"/><script>document.documentElement.dataset.js='true';try{document.documentElement.dataset.theme=localStorage.theme==='light'?'light':'dark'}catch{}</script><script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script>${assets.join('')}`;
 html=html.replace(/<head>[\s\S]*?<\/head>/,`<head>${head}</head>`).replace('<div id="root"></div>',()=>`<div id="root">${page.markup}</div>`);
 await writeFile(file,html);
}
await writeFile('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map(p=>`<url><loc>${base+p.url}</loc></url>`).join('')}</urlset>`);
await writeFile('dist/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`);
await rm(resolve('.prerender'),{recursive:true,force:true});
console.log(`Pre-rendered ${pages.length} pages with canonical URLs, social metadata, and structured data.`);
await import('./check-site.mjs');
