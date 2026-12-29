import React from 'react';
import {renderToString} from 'react-dom/server';
import {App} from './main.jsx';
import {CaseStudy} from './case-study.jsx';
import {caseStudySlugs} from './project-gallery.jsx';
import {githubProjects} from './github-projects.js';
import {projectCaseDetails} from './project-case-details.js';
export function renderPages(){
 const pages=[{path:'index.html',url:'/',title:'Sivaprasad Srikanthan | Full-Stack Developer',description:'Full-stack developer with C#/.NET, TypeScript, and Azure experience, and a medical NLP researcher at Penn State Harrisburg.',markup:renderToString(<App/>)}];
 caseStudySlugs.forEach((slug,index)=>{const p=githubProjects[index];const detail={...p,...projectCaseDetails[p.repo||p.id]};pages.push({path:`case-studies/${slug}.html`,url:`/case-studies/${slug}.html`,title:`${p.name} | Sivaprasad Srikanthan`,description:detail.problem,markup:renderToString(<CaseStudy slug={slug}/>)});});
 return pages;
}
