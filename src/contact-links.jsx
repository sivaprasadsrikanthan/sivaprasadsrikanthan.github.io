import React from 'react';
const links=[
{name:'Email',href:'mailto:s.prasad11900@gmail.com',label:'Email s.prasad11900@gmail.com'},
{name:'Phone',href:'tel:+12233641414',label:'Phone: call +1 2233641414'},
{name:'LinkedIn',href:'https://www.linkedin.com/in/sivaprasad-srikanthan',label:'Visit Sivaprasad Srikanthan on LinkedIn'},
{name:'GitHub',href:'https://github.com/sivaprasadsrikanthan',label:'Visit sivaprasadsrikanthan on GitHub'}
];
export default function ContactLinks(){return <div className="contact-icon-grid">{links.map(link=><a key={link.name} className="contact-icon-link" href={link.href} aria-label={link.label} title={link.label}><span className="contact-icon-disc"><svg className={link.name === 'GitHub' ? 'contact-logo contact-logo-reverse' : 'contact-logo'} viewBox="0 0 40 40" width="40" height="40" aria-hidden="true" focusable="false"><defs><mask id={`contact-mask-${link.name}`} maskUnits="userSpaceOnUse" x="0" y="0" width="40" height="40" style={{maskType:'luminance'}}><image href={`/icons/${link.name.toLowerCase()}.png`} width="40" height="40" preserveAspectRatio="xMidYMid meet" style={{filter:link.name === 'GitHub' ? 'grayscale(1) contrast(10)' : 'grayscale(1) invert(1) contrast(10)'}} /></mask></defs><rect width="40" height="40" fill="currentColor" mask={`url(#contact-mask-${link.name})`} /></svg></span><span>{link.name}</span><span className="icon-link-arrow" aria-hidden="true">↗</span></a>)}</div>}
