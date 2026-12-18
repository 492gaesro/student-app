/* Guided tour. Dims the screen, leaves ONE thing tappable, and waits for you to tap it.
   Coach.start([{find:()=>element, text, tap:true, next:'Next', fresh:false}], {onEnd(done){}}) */
const Coach=(()=>{let S,i,el,last,root,ring,tip,block,raf,o,t0,done;
 const css=`#coach{position:fixed;inset:0;z-index:99999;pointer-events:none;font:16px ui-rounded,-apple-system,system-ui,sans-serif}
#coach .cb{position:fixed;inset:0;background:rgba(0,0,0,.66);pointer-events:auto}
#coach .cr{position:fixed;border:3px solid var(--a,#4ccb8b);border-radius:14px;pointer-events:none;box-shadow:0 0 0 4px rgba(76,203,139,.25);display:none}
@media(prefers-reduced-motion:no-preference){#coach .cr{animation:coachp 1.3s ease-in-out infinite}@keyframes coachp{50%{transform:scale(1.04);box-shadow:0 0 0 10px rgba(76,203,139,0)}}#coach .ct{animation:coacht .22s ease-out}@keyframes coacht{from{opacity:0;transform:translateY(8px)}}}
#coach .ct{position:fixed;left:12px;right:12px;max-width:340px;margin:0 auto;background:var(--card,#1b201d);color:var(--ink,#edf2ee);border:1px solid var(--line,#2d352f);border-radius:18px;padding:14px 16px;pointer-events:auto;box-shadow:0 8px 30px rgba(0,0,0,.4)}
#coach .ct p{margin:0 0 10px;line-height:1.4}#coach .ct small{color:var(--mute,#9aa79e)}
#coach .row2{display:flex;gap:10px;align-items:center;justify-content:space-between}
#coach button{font:inherit;border:0;border-radius:12px;padding:10px 16px;min-height:44px;width:auto;cursor:pointer}
#coach .go{background:var(--a,#4ccb8b);color:var(--on,#08130d);font-weight:700}#coach .sk{background:none;color:var(--mute,#9aa79e);text-decoration:underline;padding:10px 4px}`;
 const rect=()=>{const r=el.getBoundingClientRect(),p=6;return[r.left-p,r.top-p,r.width+p*2,r.height+p*2]};
 function build(){if(root)return;const st=document.createElement('style');st.textContent=css;root=document.createElement('div');root.id='coach';
  root.innerHTML='<div class="cb"></div><div class="cr"></div><div class="ct" role="dialog" aria-live="polite"></div>';root.append(st);document.body.append(root);
  block=root.querySelector('.cb');ring=root.querySelector('.cr');tip=root.querySelector('.ct');document.addEventListener('click',tap,true);raf=requestAnimationFrame(loop)}
 function tap(e){const s=S&&S[i];if(s&&s.tap&&el&&el.isConnected&&el.contains(e.target)){last=el;el=null;setTimeout(next,0)}}
 function show(s){const n=S.length,more=s.tap?'<small>Tap the glowing button</small>':`<button class="go">${s.next||'Next'}</button>`;
  tip.innerHTML=`<p>${s.text}</p><div class="row2">${more}<button class="sk">${i===n-1&&!s.tap?'':'Skip tour'}</button></div><small>${i+1} of ${n}</small>`;
  tip.querySelector('.sk').onclick=()=>stop(false);const g=tip.querySelector('.go');if(g)g.onclick=next}
 function next(){i++;if(i>=S.length)return stop(true);el=null;t0=performance.now();show(S[i]);if(!S[i].find)place(null)}
 function place(r){const W=innerWidth,H=innerHeight;
  if(!r){block.style.clipPath='none';ring.style.display='none';tip.style.top=Math.max(20,(H-tip.offsetHeight)/2)+'px';return}
  const[x,y,w,h]=r;block.style.clipPath=`polygon(evenodd,0 0,${W}px 0,${W}px ${H}px,0 ${H}px,0 0,${x}px ${y}px,${x+w}px ${y}px,${x+w}px ${y+h}px,${x}px ${y+h}px,${x}px ${y}px)`;
  Object.assign(ring.style,{display:'block',left:x+'px',top:y+'px',width:w+'px',height:h+'px'});
  const th=tip.offsetHeight,below=y+h+th+20<H;tip.style.top=Math.max(12,below?y+h+14:y-th-14)+'px'}
 function loop(){raf=requestAnimationFrame(loop);const s=S&&S[i];if(!s||!s.find)return;
  if(!el||!el.isConnected){const e=s.find();if(e&&e.isConnected&&e.getClientRects().length&&(s.fresh===false||e!==last)){el=e;el.scrollIntoView({block:'center'})}else{el=null;
   if(s.tap&&performance.now()-t0>5000&&!tip.querySelector('.go')){tip.querySelector('.row2').insertAdjacentHTML('afterbegin','<button class="go">Skip this step</button>');tip.querySelector('.go').onclick=()=>{last=null;next()}}
   return place(null)}}
  const r=rect(),k=r.join();if(k!==loop.k){loop.k=k;place(r)}}
 function stop(ok){cancelAnimationFrame(raf);document.removeEventListener('click',tap,true);root&&root.remove();root=null;const f=o&&o.onEnd;S=null;if(f)f(ok)}
 return{start(steps,opts){if(root)stop(false);S=steps;o=opts||{};i=-1;last=null;build();next()},stop:()=>stop(false),get active(){return!!S}}})();
