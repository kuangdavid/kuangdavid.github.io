'use strict';
const $ = selector => document.querySelector(selector);
const $$ = selector => Array.from(document.querySelectorAll(selector));
const menu = $('#menu');
const toggle = $('#hamburger');
const links = $$('#menu a');
const sections = links.map(a => $(a.hash));
function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('open', open);
}
toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
document.addEventListener('click', e => {
  if (!toggle.contains(e.target)) setMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});
menu.addEventListener('focusout', e => {
  if (e.relatedTarget && !menu.contains(e.relatedTarget) && !toggle.contains(e.relatedTarget)) setMenu(false);
});
const clock = $('#clock');
const formatter = new Intl.DateTimeFormat('en-GB', {
  timeZone:'Europe/London', hour:'2-digit', minute:'2-digit', hourCycle:'h23', timeZoneName:'short'
});
function setClock() {
  const now=new Date();
  clock.dateTime=now.toISOString();
  clock.textContent=formatter.format(now);
}
setClock();
setInterval(setClock, 15000);
let current=-1;
function update() {
  const top = $('header').offsetHeight + Math.min(144, window.innerHeight * .18);
  let i = sections.reduce((v,s,n) => s.getBoundingClientRect().top < top ? n : v,0);
  if (document.documentElement.scrollHeight-window.scrollY-window.innerHeight<3) i=links.length-1;
  if (current === i) return;
  current=i;
  links.forEach((link,n) => {
    if(n===i) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
  $$('.languages a').forEach(lang => lang.hash = i ? links[i].hash : '');
}
window.addEventListener('scroll',update,{passive:true});
window.addEventListener('resize',update);
window.addEventListener('pageshow',update);
update();
$$('.languages a').forEach(a => a.addEventListener('click', e=>{
  if (a.getAttribute('aria-current')==='page') e.preventDefault();
}));
$$('[data-show]').forEach(b=>b.addEventListener('click',()=>{
  const d=document.getElementById(b.dataset.show);
  d.showModal();
  d.scrollTop=0;
}));
$$('dialog').forEach(d=>{
  d.querySelector('[data-close]').addEventListener('click',()=>d.close());
  d.addEventListener('click',e=>{if(e.target===d) d.close()});
});
$$('[data-node]').forEach(button=>button.addEventListener('click',()=>{
  $$('[data-node]').forEach(b=>{
    b.setAttribute('aria-pressed',String(b===button));
    document.getElementById(b.dataset.node).hidden = b!==button;
  });
}));

document.addEventListener('click', event => {
  if(event.target.closest('a[href^="#"]')) document.documentElement.classList.add('activated');
}, true);
