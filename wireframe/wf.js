(()=>{const init=()=>document.querySelectorAll('.wf-root').forEach(root=>{if(root.dataset.wfReady)return;root.dataset.wfReady=1;
const status='<div class="wf-status"><span class="wf-time">9:41</span><span></span><span class="wf-sys"><svg width="18" height="12" viewBox="0 0 18 12" fill="#111"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg><svg width="17" height="12" viewBox="0 0 17 12" fill="none" stroke="#111" stroke-width="2" stroke-linecap="round"><path d="M1.64 4.54A9.7 9.7 0 0 1 15.36 4.54"/><path d="M4.19 7.09A6.1 6.1 0 0 1 12.81 7.09"/><path d="M8.5 11.4L6.03 8.93A3.5 3.5 0 0 1 10.97 8.93Z" fill="#111" stroke="none"/></svg><svg width="27" height="13" viewBox="0 0 27 13"><rect x=".5" y=".5" width="23" height="12" rx="3.8" fill="none" stroke="#111" stroke-opacity=".35"/><rect x="2" y="2" width="20" height="9" rx="2.5" fill="#111"/><path d="M25 4.5v4c.8-.3 1.5-1.1 1.5-2s-.7-1.7-1.5-2z" fill="#111" fill-opacity=".4"/></svg></span></div>';
const k=n=>'<span class="wf-kb-key"></span>'.repeat(n),wide='<span class="wf-kb-key wide"></span>',keyboard='<div class="wf-kb-row">'+k(10)+'</div><div class="wf-kb-row">'+k(9)+'</div><div class="wf-kb-row">'+wide+k(7)+wide+'</div><div class="wf-kb-row">'+wide+'<span class="wf-kb-key space"></span>'+wide+'</div>';
root.querySelectorAll('.wf-keyboard:empty').forEach(el=>el.innerHTML=keyboard);
root.querySelectorAll('.wf-phone').forEach(ph=>{if(!ph.querySelector('.wf-status'))ph.insertAdjacentHTML('afterbegin',status);if(!ph.querySelector('.wf-home'))ph.insertAdjacentHTML('beforeend','<div class="wf-home"><span></span></div>')});
root.insertAdjacentHTML('afterbegin','<div class="wf-tools"><label class="wf-switch"><input type="checkbox" checked><span class="wf-track"></span>'+(root.dataset.ixLabel||'Mostra indici')+'</label></div>');
const sw=root.querySelector('.wf-switch input');
const fit=()=>root.querySelectorAll('.wf-canvas').forEach(c=>{const p=c.parentElement,s=getComputedStyle(p),a=p.clientWidth-parseFloat(s.paddingLeft)-parseFloat(s.paddingRight);
if(c.dataset.zoom){const n=getComputedStyle(c).gridTemplateColumns.split(' ').length;c.style.zoom=Math.min(+c.dataset.zoom,a/(n*390+(n-1)*24));return}
const one=a/804<.6;c.style.gridTemplateColumns=one?'390px':'';c.style.zoom=Math.min(.85,a/(one?390:804))});
const draw=()=>{root.querySelectorAll('.wf-ix,.wf-ix-frame').forEach(b=>b.remove());const seen={},placed=new Map();
root.querySelectorAll('.wf-phone').forEach(ph=>{const f=+ph.dataset.wf,lab=ph.previousElementSibling;
if(lab&&lab.classList.contains('wf-label')){const s=document.createElement('span');s.className='wf-ix-frame';s.textContent=ph.dataset.wf||'?';lab.prepend(s)}
ph.querySelectorAll('[data-wf]').forEach(el=>{const n=+el.dataset.wf,box=el.parentElement.closest('.wf-scroll')||ph,b=box.getBoundingClientRect(),r=el.getBoundingClientRect(),k=b.width/box.offsetWidth||1;
const t=document.createElement('span');t.className='wf-ix';t.textContent=el.dataset.wf;
const err=!(f%100===0&&n>f&&n<f+100)?'Fuori dal blocco del frame':seen[n]?'Duplicato':'';seen[n]=1;if(err){t.classList.add('bad');t.title=err;t.dataset.tooltip=err}
box.appendChild(t);const w=t.offsetWidth+2,h=t.offsetHeight+2,x0=Math.max(2,(r.left-b.left)/k+box.scrollLeft-6);let x=x0,y=Math.max(2,(r.top-b.top)/k+box.scrollTop-h/2);
const list=placed.get(box)||[];placed.set(box,list);
while(list.some(p=>x<p.x+p.w&&x+w>p.x&&y<p.y+p.h&&y+h>p.y)){x+=w;if(x+w>box.clientWidth){x=x0;y+=h}}
list.push({x,y,w,h});t.style.left=x+'px';t.style.top=y+'px';
t.onmouseenter=()=>{el.style.outline='2px solid #C026D3';el.style.outlineOffset='1px'};t.onmouseleave=()=>{el.style.outline=''}})})};
sw.onchange=()=>{root.classList.toggle('wf-hide-ix',!sw.checked);root.querySelectorAll('[data-wf]').forEach(e=>e.style.outline='')};
const run=()=>{fit();draw()};run();document.fonts&&document.fonts.ready.then(run);addEventListener('resize',run)});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init()})();
