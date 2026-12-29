import React from 'react';
const links=[
{name:'Email',href:'mailto:s.prasad11900@gmail.com',label:'Email s.prasad11900@gmail.com',path:'M3 5h18v14H3z M3 5l9 7 9-7'},
{name:'Phone',href:'tel:+12233641414',label:'Call +1 2233641414',path:'M7 3H3v4c0 7.7 6.3 14 14 14h4v-4l-5-2-2 2a13 13 0 0 1-7-7l2-2z'},
{name:'LinkedIn',href:'https://www.linkedin.com/in/sivaprasad-srikanthan',label:'Visit Sivaprasad Srikanthan on LinkedIn',path:'M4 9v12 M4 3v1 M10 21V9 M10 14c0-6 10-6 10 0v7'},
{name:'GitHub',href:'https://github.com/Siva0911',label:'Visit Siva0911 on GitHub',path:'M9 21v-3c-4 1-4-2-6-2 M15 21v-4c0-1 .3-1.5 1-2 3-.4 5-2 5-5 0-1.5-.5-2.7-1.5-3.5.3-1 .3-2.3-.5-3.5-2 0-3 1-4 1.5a12 12 0 0 0-6 0C8 4 7 3 5 3c-.8 1.2-.8 2.5-.5 3.5C3.5 7.3 3 8.5 3 10c0 3 2 4.6 5 5 .7.5 1 1.1 1 2'}
];
export default function ContactLinks(){return <div className="contact-icon-grid">{links.map(link=><a key={link.name} className="contact-icon-link" href={link.href} aria-label={link.label} title={link.label}><span className="contact-icon-disc"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={link.path}/></svg></span><span>{link.name}</span><span className="icon-link-arrow" aria-hidden="true">↗</span></a>)}</div>}

