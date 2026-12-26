(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
/* i18n: ja default, ?lang= override, localStorage persistence */
const DICT=window.I18N||{},LANGS={ja:'ja',en:'en',zh:'zh-Hant'};
let savedLang=null;try{savedLang=localStorage.getItem('roy-lang')}catch(e){}
let lang=new URLSearchParams(location.search).get('lang')||savedLang||'ja';
if(!LANGS[lang])lang='ja';
window.__lang=lang;window.__t=k=>(DICT[k]&&DICT[k][lang])||k;
function applyLang(l){lang=l;window.__lang=l;document.documentElement.lang=LANGS[l];
$$('[data-i18n]').forEach(el=>{const v=DICT[el.dataset.i18n]&&DICT[el.dataset.i18n][l];if(v!=null){el.innerHTML=v;if(el.hasAttribute('data-scramble'))el.dataset.t=el.textContent}});
$$('.lang button').forEach(b=>b.classList.toggle('on',b.dataset.lang===l));
const dm=document.querySelector('meta[name="description-'+l+'"]'),dd=document.querySelector('meta[name="description"]');
if(dd&&dm){if(!dd.dataset.enDesc)dd.dataset.enDesc=dd.content;dd.content=dm.content}else if(dd&&dd.dataset.enDesc)dd.content=dd.dataset.enDesc;
[['meta[property="og:description"]',dm],['meta[name="twitter:description"]',dm]].forEach(([sel,src])=>{const el=document.querySelector(sel);if(!el)return;if(src){if(!el.dataset.enDesc)el.dataset.enDesc=el.content;el.content=src.content}else if(el.dataset.enDesc)el.content=el.dataset.enDesc});
const ol=document.querySelector('meta[property="og:locale"]');if(ol)ol.content=l==='zh'?'zh_TW':l==='ja'?'ja_JP':'en_US';
const mb0=$('#menu-btn span');if(mb0&&$('#menu').classList.contains('open'))mb0.textContent=window.__t('close')}
applyLang(lang);
$$('.lang button').forEach(b=>b.onclick=()=>{try{localStorage.setItem('roy-lang',b.dataset.lang)}catch(e){}applyLang(b.dataset.lang)});
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches||location.search.includes('static');
const fine=matchMedia('(pointer: fine)').matches;
/* HUD clock JST */
const clk=$('#hud-r');
function tick(){if(!clk)return;const d=new Date(Date.now()+(new Date().getTimezoneOffset()+540)*60000),p=n=>String(n).padStart(2,'0');
clk.textContent=`${d.getFullYear()}/${p(d.getMonth()+1)}/${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())} JST`}
tick();setInterval(tick,1000);
/* menu */
const menu=$('#menu'),mb=$('#menu-btn');
if(mb){mb.onclick=()=>{const o=menu.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.querySelector('span').textContent=window.__t(o?'close':'menu');document.body.style.overflow=o?'hidden':''};
$$('#menu a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');mb.setAttribute('aria-expanded','false');document.body.style.overflow=''}));
addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open'))mb.click()})}
/* cursor: hidden until first move */
if(fine){const dot=$('#cur-dot'),ring=$('#cur-ring');let x=0,y=0,rx=0,ry=0;
addEventListener('mousemove',e=>{x=e.clientX;y=e.clientY;document.body.classList.add('cursor-on','cursor-ready')},{passive:true});
(function f(){rx+=(x-rx)*.18;ry+=(y-ry)*.18;dot.style.transform=`translate(${x}px,${y}px)`;ring.style.transform=`translate(${rx}px,${ry}px)`;requestAnimationFrame(f)})();
document.addEventListener('mouseover',e=>document.body.classList.toggle('cur-hover',!!e.target.closest('a,button,.work-row')))}
/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('.rv').forEach(el=>reduced?el.classList.add('in'):io.observe(el));
/* smooth wheel scroll (lerp) */
if(fine&&!reduced){let target=scrollY,cur=scrollY,run=false;
addEventListener('wheel',e=>{if(e.ctrlKey||menu&&menu.classList.contains('open'))return;e.preventDefault();
target=Math.max(0,Math.min(document.documentElement.scrollHeight-innerHeight,target+e.deltaY));if(!run){run=true;cur=scrollY;loop()}},{passive:false});
function loop(){cur+=(target-cur)*.1;if(Math.abs(target-cur)<.5){cur=target;scrollTo(0,cur);run=false;return}scrollTo(0,cur);requestAnimationFrame(loop)}
addEventListener('scroll',()=>{if(!run){target=cur=scrollY}},{passive:true})}
/* scramble */
const CH='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*';
function scramble(el){const t=el.dataset.t||el.textContent;el.dataset.t=t;if(reduced){el.textContent=t;return}let f=0;const n=26;
const id=setInterval(()=>{f++;el.textContent=[...t].map((c,i)=>c===' '||i<f*t.length/n?c:CH[Math.random()*CH.length|0]).join('');if(f>=n){clearInterval(id);el.textContent=t}},38)}
const sio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){scramble(e.target);sio.unobserve(e.target)}}),{threshold:.4});
$$('[data-scramble]').forEach(e=>sio.observe(e));
$$('.work-row .nm').forEach(el=>el.parentElement.addEventListener('mouseenter',()=>scramble(el)));
/* counters */
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const el=e.target,to=+el.dataset.count,t0=performance.now();
(function s(t){const k=reduced?1:Math.min(1,(t-t0)/1400),v=Math.round(to*(1-Math.pow(1-k,3)));el.textContent=to>=1000?v.toLocaleString('en-US'):v;if(k<1)requestAnimationFrame(s)})(t0)}),{threshold:.5});
$$('[data-count]').forEach(e=>cio.observe(e));
/* works preview */
const pv=$('#preview');
if(pv){const im=$('img',pv);$$('.work-row').forEach(r=>{const on=()=>{im.src=r.dataset.img;pv.classList.add('on')},off=()=>pv.classList.remove('on');r.addEventListener('mouseenter',on);r.addEventListener('mouseleave',off);r.addEventListener('focus',on);r.addEventListener('blur',off)});
addEventListener('scroll',()=>pv.classList.remove('on'),{passive:true})}
/* canvases */
function fit(c){const r=c.parentElement.getBoundingClientRect();c.width=r.width;c.height=r.height}
const hero=$('#hero-cv');
if(hero){const x=hero.getContext('2d');fit(hero);addEventListener('resize',()=>fit(hero));const P=Array.from({length:90},()=>({x:Math.random(),y:Math.random(),v:.00008+Math.random()*.00025,r:Math.random()*1.4+.3}));
(function d(t){x.fillStyle='rgba(0,0,0,.22)';x.fillRect(0,0,hero.width,hero.height);
P.forEach(p=>{if(!reduced)p.y-=p.v*16;if(p.y<0){p.y=1;p.x=Math.random()}x.fillStyle=`rgba(255,255,255,${.25+p.r/3})`;x.fillRect(p.x*hero.width,p.y*hero.height,p.r,p.r*6)});
x.strokeStyle='rgba(242,177,70,.07)';x.beginPath();const w=hero.width,h=hero.height;for(let i=0;i<w;i+=6){const yy=h*.62+Math.sin(i*.01+t*.0006)*h*.08+Math.sin(i*.027+t*.0004)*h*.03;i?x.lineTo(i,yy):x.moveTo(i,yy)}x.stroke();
if(!reduced)requestAnimationFrame(d)})(0);if(reduced){x.fillStyle='#000';x.fillRect(0,0,hero.width,hero.height)}}
const ab=$('#about-cv');
if(ab){const x=ab.getContext('2d');fit(ab);addEventListener('resize',()=>fit(ab));
const B=Array.from({length:6},(_,i)=>({a:Math.random()*6.28,s:.0003+Math.random()*.0004,r:.18+Math.random()*.2,ox:.3+Math.random()*.4,oy:.25+Math.random()*.5}));
(function d(t){x.clearRect(0,0,ab.width,ab.height);x.globalCompositeOperation='lighter';
B.forEach((b,i)=>{const cx=(b.ox+Math.cos(t*b.s+b.a)*.18)*ab.width,cy=(b.oy+Math.sin(t*b.s*1.3+b.a)*.2)*ab.height,r=b.r*Math.max(ab.width,ab.height)*.6;
const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,i%2?'rgba(255,0,170,.5)':'rgba(190,0,255,.38)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,ab.width,ab.height)});
if(!reduced)requestAnimationFrame(d)})(0)}
/* service pinned */
const svc=$('#service');
if(svc){const panels=$$('.svc-panel'),dots=$$('.svc-prog i'),cv=$('#svc-canvas'),x=cv.getContext('2d');let cur=-1,hue=[0,0,0];
function setA(i){if(i===cur)return;cur=i;panels.forEach((p,k)=>p.classList.toggle('active',k===i));dots.forEach((d,k)=>d.classList.toggle('on',k===i))}
function upd(){const r=svc.getBoundingClientRect(),tot=svc.offsetHeight-innerHeight,p=Math.max(0,Math.min(.9999,-r.top/tot));setA(Math.floor(p*panels.length))}
addEventListener('scroll',upd,{passive:true});upd();
fit(cv);const N=[];function mk(){N.length=0;for(let i=0;i<64;i++)N.push({x:Math.random()*cv.width,y:Math.random()*cv.height,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35})}
mk();addEventListener('resize',()=>{fit(cv);mk()});
(function d(){x.clearRect(0,0,cv.width,cv.height);const a=.12+Math.max(0,cur)*.02;
N.forEach(n=>{if(!reduced){n.x+=n.vx;n.y+=n.vy}if(n.x<0||n.x>cv.width)n.vx*=-1;if(n.y<0||n.y>cv.height)n.vy*=-1});
for(let i=0;i<N.length;i++){for(let j=i+1;j<N.length;j++){const dx=N[i].x-N[j].x,dy=N[i].y-N[j].y,dd=dx*dx+dy*dy;if(dd<22000){x.strokeStyle=`rgba(242,177,70,${a*(1-dd/22000)})`;x.beginPath();x.moveTo(N[i].x,N[i].y);x.lineTo(N[j].x,N[j].y);x.stroke()}}
x.fillStyle='rgba(255,255,255,.5)';x.fillRect(N[i].x-1,N[i].y-1,2,2)}
if(!reduced)requestAnimationFrame(d)})()}
/* contact form */
const f=$('#cform');
if(f){let topic='';const btn=$('#sbtn'),ag=$('#agree'),msg=$('#msg');
const clearErr=()=>{if(msg.classList.contains('err')){msg.textContent='';msg.className='msg'}};
$$('#pills button').forEach(b=>b.onclick=()=>{$$('#pills button').forEach(x=>{x.classList.remove('sel');x.setAttribute('aria-pressed','false')});b.classList.add('sel');b.setAttribute('aria-pressed','true');topic=b.dataset.topic;clearErr()});
ag.onchange=()=>btn.disabled=!ag.checked;
['f-name','f-mail','f-msg'].forEach(id=>$('#'+id).addEventListener('input',e=>{if(e.target.hasAttribute('aria-invalid'))clearErr();e.target.removeAttribute('aria-invalid')}));
f.addEventListener('submit',e=>{e.preventDefault();const g=id=>$('#'+id).value.trim();
const bad=!topic?'pills':!g('f-name')?'f-name':!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(g('f-mail'))?'f-mail':!g('f-msg')?'f-msg':'';
const err=bad?window.__t(bad==='pills'?'err_topic':bad==='f-name'?'err_name':bad==='f-mail'?'err_mail':'err_msg'):'';
['f-name','f-mail','f-msg'].forEach(id=>$('#'+id).removeAttribute('aria-invalid'));
if(err){msg.textContent=err;msg.className='msg err';const el=bad==='pills'?$('#pills button'):$('#'+bad);if(bad!=='pills'){el.setAttribute('aria-invalid','true');el.setAttribute('aria-describedby','msg')}el.focus();return}
msg.textContent=window.__t('ok_mail');msg.className='msg ok';
const tp=window.__t(topic);
if(!location.search.includes('nomail'))location.href=`mailto:harry61033@gmail.com?subject=${encodeURIComponent(tp+' — '+g('f-name'))}&body=${encodeURIComponent(`${tp}\n${g('f-name')} / ${g('f-mail')} / ${g('f-co')}\n\n${g('f-msg')}`)}`})}

/* case board tap-to-zoom 2026-12-26: original image, pinch/double-tap native in overlay scroll */
$$('.chap img').forEach(im=>{im.tabIndex=0;im.setAttribute('role','button');im.setAttribute('aria-label',(im.alt||'case image')+' — tap to enlarge');
const open=()=>{const ov=document.createElement('div');ov.className='img-lb';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label',im.alt||'case image');
ov.innerHTML='<button type="button" class="img-lb-x" aria-label="Close">\u00d7</button><div class="img-lb-scroll"><img alt=""></div>';
const big=ov.querySelector('img');big.src=im.currentSrc||im.src;big.alt=im.alt||'';
const close=()=>{document.removeEventListener('keydown',esc);ov.remove();document.body.style.overflow='';im.focus()};const esc=e=>{if(e.key==='Escape')close()};
ov.querySelector('.img-lb-x').onclick=close;ov.addEventListener('click',e=>{if(e.target===ov)close()});
ov.addEventListener('keydown',e=>{if(e.key==='Escape')close();if(e.key==='Tab'){e.preventDefault();ov.querySelector('.img-lb-x').focus()}});document.addEventListener('keydown',esc);
document.body.appendChild(ov);document.body.style.overflow='hidden';ov.querySelector('.img-lb-x').focus()};
im.addEventListener('click',open);im.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}})});
})();
