import React from 'react';
const links=[
{name:'Email',href:'mailto:s.prasad11900@gmail.com',label:'Email s.prasad11900@gmail.com'},
{name:'Phone',href:'tel:+12233641414',label:'Call +1 2233641414'},
{name:'LinkedIn',href:'https://www.linkedin.com/in/sivaprasad-srikanthan',label:'Visit Sivaprasad Srikanthan on LinkedIn'},
{name:'GitHub',href:'https://github.com/Siva0911',label:'Visit Siva0911 on GitHub'}
];
export default function ContactLinks(){return <div className="contact-icon-grid">{links.map(link=><a key={link.name} className="contact-icon-link" href={link.href} aria-label={link.label} title={link.label}><span className="contact-icon-disc"><img src={`/icons/${link.name.toLowerCase()}.png`} className={link.name === 'GitHub' ? 'contact-logo contact-logo-reverse' : 'contact-logo'} width="40" height="40" alt="" aria-hidden="true" loading="lazy" /></span><span>{link.name}</span><span className="icon-link-arrow" aria-hidden="true">↗</span></a>)}</div>}
