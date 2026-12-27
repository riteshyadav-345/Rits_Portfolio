"use strict";
document.addEventListener("DOMContentLoaded",()=>{
  const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
  const menu=$(".main-header__sm-menu"), toggle=$(".main-header__sm-scr-nav-btn");
  const setMenu=on=>{menu.classList.toggle("main-header__sm-menu--active",on);toggle.setAttribute("aria-expanded",String(on));toggle.setAttribute("aria-label",on?"Close navigation":"Open navigation")};
  toggle.addEventListener("click",()=>setMenu(!menu.classList.contains("main-header__sm-menu--active")));
  $(".main-header__sm-menu-close").addEventListener("click",()=>{setMenu(false);toggle.focus()});
  $$(".main-header__sm-menu-link").forEach(a=>a.addEventListener("click",()=>setMenu(false)));
  $(".main-header__logo-container").addEventListener("click",()=>location.hash="home-hero");
  const color=$(".themeClrSelector__input");
  const accent=value=>{if(/^#[0-9a-f]{6}$/i.test(value)){document.documentElement.style.setProperty("--accent",value);color.value=value;}};
  try{accent(localStorage.getItem("portfolio-accent")||color.value)}catch{accent(color.value)}
  color.addEventListener("input",()=>{accent(color.value);try{localStorage.setItem("portfolio-accent",color.value)}catch{}});
  const modal=$("#certificateModal"), image=$("#certificateModalImage"), close=$(".certificate-modal-close");let previousFocus=null;
  window.openCertificateModal=(src,title)=>{previousFocus=document.activeElement;image.src=src;image.alt=title;$("#certificateModalTitle").textContent=title;modal.hidden=false;document.body.style.overflow="hidden";close.focus()};
  function closeCertificate(){if(modal.hidden)return;modal.hidden=true;document.body.style.overflow="";previousFocus?.focus()}
  close.addEventListener("click",closeCertificate);modal.addEventListener("click",e=>{if(e.target===modal)closeCertificate()});
  $$(".certificate-card").forEach(card=>card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();card.click()}}));
  document.addEventListener("keydown",e=>{if(e.key==="Escape"){if(!modal.hidden)closeCertificate();else setMenu(false)}if(e.key==="Tab"&&!modal.hidden){e.preventDefault();close.focus()}});
  $("#contact-form").addEventListener("submit",e=>{e.preventDefault();const form=new FormData(e.target);location.href="mailto:ritesh7107@gmail.com?subject="+encodeURIComponent("Portfolio Contact from "+form.get("name"))+"&body="+encodeURIComponent("Name: "+form.get("name")+"\nEmail: "+form.get("email")+"\n\n"+form.get("message"))});
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  const words=["Web Developer","Programmer","Editor"],type=$("#typewriter");let word=0,i=0,deleting=false;
  function typeWriter(){if(reduced.matches){type.textContent=words[0];return}const current=words[word];i+=deleting?-1:1;type.textContent=current.slice(0,i);let delay=deleting?45:95;if(i===current.length){deleting=true;delay=1400}else if(i===0&&deleting){deleting=false;word=(word+1)%words.length;delay=400}setTimeout(typeWriter,delay)}
  typeWriter();
  const canvas=$("#neural-canvas"),ctx=canvas.getContext("2d");let nodes=[],width=0,height=0,frame=0;
  function resize(){width=innerWidth;height=innerHeight;const dpr=Math.min(devicePixelRatio||1,2);canvas.width=width*dpr;canvas.height=height*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);const count=width<660?26:50;nodes=Array.from({length:count},()=>({x:Math.random()*width,y:Math.random()*height,vx:(Math.random()-.5)*.23,vy:(Math.random()-.5)*.23}));if(reduced.matches)draw()}
  function draw(){ctx.clearRect(0,0,width,height);for(let i=0;i<nodes.length;i++){const p=nodes[i];for(let j=i+1;j<nodes.length;j++){const q=nodes[j],distance=Math.hypot(p.x-q.x,p.y-q.y),max=width<660?110:160;if(distance<max){ctx.strokeStyle="rgba(116,148,228,"+((1-distance/max)*.27)+")";ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke()}}ctx.fillStyle=i%4===0?"#ac8aff":"#60dff0";ctx.beginPath();ctx.arc(p.x,p.y,i%5===0?2:1.1,0,Math.PI*2);ctx.fill()}}
  function animate(){if(document.hidden||reduced.matches){frame=0;draw();return}for(const p of nodes){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>width)p.vx*=-1;if(p.y<0||p.y>height)p.vy*=-1}draw();frame=requestAnimationFrame(animate)}
  resize();animate();addEventListener("resize",resize,{passive:true});document.addEventListener("visibilitychange",()=>{if(!document.hidden&&!frame&&!reduced.matches)animate()});reduced.addEventListener("change",()=>{if(frame)cancelAnimationFrame(frame);frame=0;draw();if(!reduced.matches)animate()});
  if("IntersectionObserver" in window){const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){$$(".main-header__navigation-link a").forEach(a=>a.classList.toggle("active",entry.target.id==="home-hero"?a.getAttribute("href")==="./index.html":a.hash==="#"+entry.target.id))}})},{rootMargin:"-20% 0px -50% 0px"});$$("section[id]").forEach(s=>observer.observe(s))}
});
