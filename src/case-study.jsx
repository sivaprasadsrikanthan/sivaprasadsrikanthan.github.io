import React from 'react';
import {createRoot,hydrateRoot} from 'react-dom/client';
import {useTheme} from './use-theme.js';
import {githubProjects} from './github-projects.js';
import {projectCaseDetails} from './project-case-details.js';
import {ProjectVisual,caseStudySlugs} from './project-gallery.jsx';
import './style.css';
export function CaseStudy({slug}){
 const index=caseStudySlugs.indexOf(slug);
 const base=githubProjects[index];
 const project=base?{...base,...projectCaseDetails[base.repo||base.id]}:null;
 const[theme,toggle]=useTheme();
 React.useEffect(()=>{document.title=(project?.name||'Project not found')+' | Sivaprasad Srikanthan';},[]);
 if(!project)return <main><section><h1>Project not found</h1><a href="/#projects">Return to projects</a></section></main>;
 const research=index<3;
 const next=(index+1)%githubProjects.length;
 const source=project.repo?(project.url||'https://github.com/sivaprasadsrikanthan/'+project.repo):null;
 return <>
 <a className="skip" href="#main">Skip to content</a>
 <header className="floating-header"><a className="brand" href="/" aria-label="SS. — Sivaprasad Srikanthan home">SS<span>.</span></a><nav aria-label="Main navigation"><a href="/#projects">All projects</a><a href="/#about">About</a><a href="/#contact">Contact ↗</a></nav><button className="theme-toggle" type="button" onClick={toggle} aria-label={'Switch to '+(theme==='dark'?'light':'dark')+' mode'}><span aria-hidden="true">{theme==='dark'?'☀':'☾'}</span></button></header>
 <main id="main" className="case-main" tabIndex={-1}>
 <section><a className="case-back" href="/#projects">← Back to selected work</a><div className="section-label">{research?'RESEARCH':'PROJECT'} CASE STUDY / {String(index+1).padStart(2,'0')}{project.date?' · '+project.date:''}</div><h1>{project.name}</h1><p className="case-deck">{project.problem}</p><div className="work-stack">{project.stack.split(' · ').map(t=><span key={t}>{t}</span>)}</div>{source&&<div className="case-source-links"><a className="case-source" href={source}>{project.private?'Lab repository · access required':'View source repository'} ↗</a>{project.readme&&<a className="case-source" href={source+'/blob/main/'+project.readme}>Read the README ↗</a>}</div>}<ProjectVisual index={index}/></section>
 <section className="case-body"><div><span className="section-label">01 / {research?'METHODS':'IMPLEMENTATION'}</span><h2>{research?'Research methodology.':'System architecture.'}</h2></div><div><p>{project.work}</p>{project.details&&<ul>{project.details.map(d=><li key={d}>{d}</li>)}</ul>}</div></section>
 <section className="case-body"><div><span className="section-label">02 / {research?'FINDINGS':'DELIVERED FUNCTIONALITY'}</span><h2>{research?'Evaluation results.':'Implemented capabilities.'}</h2></div><div><p>{project.result}</p><p className="case-attribution">{research?'Findings are reported by the repository README and have not been independently reproduced for this portfolio.':source?'Implementation summary based on the project repository README.':'Implementation summary based on the resume and project description.'}</p></div></section>
 <section className="case-body"><div><span className="section-label">03 / {research?'INTERPRETATION':'PROJECT CONTEXT'}</span><h2>{research?'Limitations and interpretation.':'Project scope.'}</h2></div><div><p>{project.scope}</p>{research&&<p>Results should be interpreted within the documented experimental setup and evaluation conditions.</p>}</div></section>
 <section className="case-next"><a href={'/case-studies/'+caseStudySlugs[next]+'.html'}>Next case study: {githubProjects[next].name} ↗</a><a href="/#projects">All projects ↗</a></section>
 </main><footer><span>Sivaprasad Srikanthan</span><a href="/#contact">Professional inquiries ↗</a></footer></>;
}
if(!import.meta.env.SSR){const slug=location.pathname.split('/').pop().replace('.html','');const root=document.getElementById('root');if(root.hasChildNodes())hydrateRoot(root,<CaseStudy slug={slug}/>);else createRoot(root).render(<CaseStudy slug={slug}/>);}
