{
const $=id=>document.getElementById(id),Q=(s,r=document)=>r.querySelector(s),QA=(s,r=document)=>[...r.querySelectorAll(s)];
const yr=$('yr');if(yr)yr.textContent=new Date().getFullYear();
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!rm&&'IntersectionObserver' in window){const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}}),{threshold:.08});QA('.rv').forEach(el=>o.observe(el))}else QA('.rv').forEach(el=>el.classList.add('in'));

/* ---- navigation: dropdowns + mobile menu ---- */
const dds=QA('.dd');
const closeAll=except=>dds.forEach(d=>{if(d!==except){d.classList.remove('open');Q('button',d).setAttribute('aria-expanded','false')}});
dds.forEach(d=>{const b=Q('button',d);
 b.addEventListener('click',e=>{e.stopPropagation();const o=!d.classList.contains('open');closeAll(d);d.classList.toggle('open',o);b.setAttribute('aria-expanded',o)});
 if(matchMedia('(hover:hover)').matches){let t;d.addEventListener('mouseenter',()=>{clearTimeout(t);closeAll(d);d.classList.add('open');b.setAttribute('aria-expanded','true')});d.addEventListener('mouseleave',()=>{t=setTimeout(()=>{d.classList.remove('open');b.setAttribute('aria-expanded','false')},180)})}
});
document.addEventListener('click',e=>{if(!e.target.closest('.dd'))closeAll()});
const mt=Q('.mt'),mm=$('mm');
const setMenu=o=>{if(!mt)return;mt.setAttribute('aria-expanded',o);mt.setAttribute('aria-label',o?'Close menu':'Open menu');mm.hidden=!o;document.body.classList.toggle('mopen',o)};
if(mt){mt.addEventListener('click',()=>setMenu(mm.hidden));QA('a',mm).forEach(a=>a.addEventListener('click',()=>setMenu(false)))}
addEventListener('keydown',e=>{if(e.key==='Escape'){closeAll();if(mm&&!mm.hidden){setMenu(false);mt.focus()}}});

/* ---- lightbox ---- */
const lbx=$('lb');
if(lbx){const figs=QA('[data-lb]'),li=$('lbi'),lc=$('lbc');let cur=0,last=null;
 const zm='<span class="zm" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5M11 8v6M8 11h6"/></svg></span>';
 const capOf=f=>{const c=Q('figcaption',f);const h=f.closest('.row')?.querySelector('h3');return (c||h)?.textContent||Q('img',f).alt};
 figs.forEach((f,i)=>{f.insertAdjacentHTML('beforeend',zm);f.tabIndex=0;f.setAttribute('role','button');f.setAttribute('aria-label','Enlarge photo: '+capOf(f));
  f.addEventListener('click',()=>open(i));f.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open(i)}})});
 function show(i){cur=(i+figs.length)%figs.length;const im=Q('img',figs[cur]);li.src=im.currentSrc||im.src;li.alt=im.alt;li.style.animation='none';void li.offsetWidth;li.style.animation='';
  lc.innerHTML='';const b=document.createElement('b');b.textContent=capOf(figs[cur]);lc.append(b,document.createTextNode(`  ·  ${cur+1} / ${figs.length}`))}
 function open(i){last=document.activeElement;show(i);lbx.classList.add('open');document.body.style.overflow='hidden';$('lbx').focus()}
 function close(){lbx.classList.remove('open');document.body.style.overflow='';last&&last.focus()}
 $('lbx').onclick=close;$('lbp').onclick=()=>show(cur-1);$('lbn').onclick=()=>show(cur+1);
 lbx.addEventListener('click',e=>{if(e.target===lbx)close()});
 addEventListener('keydown',e=>{if(!lbx.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowRight')show(cur+1);if(e.key==='ArrowLeft')show(cur-1)});
 let sx=null;lbx.addEventListener('pointerdown',e=>{sx=e.clientX});lbx.addEventListener('pointerup',e=>{if(sx===null)return;const d=e.clientX-sx;sx=null;if(Math.abs(d)>50)show(cur+(d<0?1:-1))});
}

/* ---- before / after sliders ---- */
QA('.ba').forEach(f=>{const r=Q('input',f);const set=()=>f.style.setProperty('--p',r.value+'%');r.addEventListener('input',set);set();
 r.addEventListener('pointerdown',()=>f.classList.add('drag'));addEventListener('pointerup',()=>f.classList.remove('drag'))});

/* ---- service area map (home page only) ---- */
const map=Q('.map:not(.fixed)');
if(map){const ctyEls=QA('.cty',map),cbtn=QA('.counties button');
 const hl=c=>{ctyEls.forEach(g=>g.classList.toggle('on',g.dataset.c===c));cbtn.forEach(b=>b.classList.toggle('on',b.dataset.c===c))};
 cbtn.forEach(b=>['mouseenter','focus','click'].forEach(ev=>b.addEventListener(ev,()=>hl(b.dataset.c))));
 ctyEls.forEach(g=>['mouseenter','click'].forEach(ev=>g.addEventListener(ev,()=>hl(g.dataset.c))));
 if(matchMedia('(hover:hover)').matches){Q('.counties')?.addEventListener('mouseleave',()=>hl(null));map.addEventListener('mouseleave',()=>hl(null))}}

/* ---- estimate form (Netlify Forms) ---- */
const FORM_EMAIL='';
QA('form[data-form]').forEach(f=>{const st=Q('[role=status]',f),sub=Q('[name=_subject]',f);
 if(sub)sub.value+=' ('+document.title.split('|')[0].trim()+')';
 const btn=Q('button[type=submit],button:not([type])',f),label=btn.textContent;
 f.addEventListener('submit',async e=>{e.preventDefault();const n=f.elements.name,p=f.elements.phone;st.style.display='block';st.className='fs';
  const bad=(m,c)=>{st.classList.add('err');st.textContent=m;c&&c.focus()};
  if(!n.value.trim()||p.value.replace(/\D/g,'').length<10){bad('Please add your name and a 10-digit phone number.',n.value.trim()?p:n);return}
  if(!FORM_EMAIL||FORM_EMAIL.includes('%%')){bad('Online requests are not connected yet. Please call (501) 555-0100 for your free estimate.');return}
  btn.disabled=true;btn.textContent='Sending…';
  try{const r=await fetch('https://formsubmit.co/ajax/'+FORM_EMAIL,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(f)))});
   const d=await r.json().catch(()=>({}));if(!r.ok||d.success===false||d.success==='false')throw 0;
   st.classList.add('good');st.textContent=`Thanks, ${n.value.trim()}. We got your request and will call you soon.`;f.reset()}
  catch(_){bad('Something went wrong sending the form. Please call (501) 555-0100.')}
  btn.disabled=false;btn.textContent=label})});

/* ---- home hero slideshow ---- */
const hbg=Q('.hbg');
if(hbg){const sl=QA('i',hbg),dots=QA('.hdots button'),cap=Q('.hcap');let k=0,tm;
 const go=i=>{sl[k].classList.remove('on');dots[k]?.classList.remove('on');k=(i+sl.length)%sl.length;const s=sl[k];
  if(s.dataset.bg){s.style.backgroundImage=`url(${s.dataset.bg})`;delete s.dataset.bg}
  void s.offsetWidth;s.classList.add('on');dots[k]?.classList.add('on');if(cap)cap.textContent=dots[k]?.dataset.c||''};
 const loop=()=>{clearInterval(tm);if(!rm)tm=setInterval(()=>{if(!document.hidden)go(k+1)},6500)};
 dots.forEach((d,i)=>d.addEventListener('click',()=>{go(i);loop()}));
 addEventListener('load',()=>sl.forEach(s=>{if(s.dataset.bg){const im=new Image();im.src=s.dataset.bg}}));
 loop()}

/* ---- sticky header + mobile call bar ---- */
const hd=Q('header'),mb=Q('.mbar'),hc=Q('.hero .ctas');
const onS=()=>{hd.classList.toggle('sc',scrollY>8);if(mb)mb.classList.toggle('on',hc?hc.getBoundingClientRect().bottom<0:scrollY>500)};addEventListener('scroll',onS,{passive:true});onS();
}
