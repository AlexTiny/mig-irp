(()=>{'use strict';const $=(s)=>document.querySelector(s);const menu=$('#mobile-nav'),toggle=$('#menu-toggle');toggle?.addEventListener('click',()=>{const open=menu.hidden;menu.hidden=!open;toggle.setAttribute('aria-expanded',String(open));toggle.querySelectorAll('a')[0]?.focus()});menu?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.hidden=true;toggle?.setAttribute('aria-expanded','false')}));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu&&!menu.hidden){menu.hidden=true;toggle?.setAttribute('aria-expanded','false');toggle?.focus()}});const year=$('#year');if(year)year.textContent=String(new Date().getFullYear());if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const nodes=[...document.querySelectorAll('.reveal')];const obs=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');obs.unobserve(entry.target)}})},{threshold:.07});nodes.forEach(n=>{if(n.getBoundingClientRect().top<innerHeight*.95)n.classList.add('visible');else obs.observe(n)});document.documentElement.classList.add('js-motion')}$('#quote-form')?.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(e.currentTarget);const body=['Companie / Nume: '+data.get('name'),'E-mail: '+data.get('email'),'Telefon: '+(data.get('phone')||'—'),'Serviciu: '+data.get('service'),'Mesaj: '+data.get('message')].join('\n');location.href='mailto:migirp_mg2007@yahoo.com?subject='+encodeURIComponent('Solicitare MIG IRP — '+data.get('service'))+'&body='+encodeURIComponent(body)});})();/*a11y-widget*/
(()=>{'use strict';
const KEY='migirp-a11y',root=document.documentElement;
const sc=document.currentScript&&document.currentScript.src||'';const base=sc.replace(/assets\/js\/site\.js.*$/,'');
let st={size:0,contrast:false,links:false};
try{st=Object.assign(st,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const apply=()=>{root.classList.toggle('a11y-contrast',!!st.contrast);root.classList.toggle('a11y-links',!!st.links);
  ['a11y-size-1','a11y-size-2','a11y-size-3'].forEach(c=>root.classList.remove(c));if(st.size>0)root.classList.add('a11y-size-'+st.size)};
const save=()=>{try{if(!st.size&&!st.contrast&&!st.links)localStorage.removeItem(KEY);else localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
apply();
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n};
const mk=()=>{
  const live=el('div','sr-only');live.setAttribute('aria-live','polite');live.id='a11y-live';
  const btn=el('button','a11y-toggle');btn.type='button';btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls','a11y-panel');
  btn.setAttribute('aria-label','Accesibilitate: citire cu voce tare, mărirea textului, contrast');
  const ic=el('img');ic.src=base+'assets/icons/universal-access.svg';ic.alt='';ic.width=30;ic.height=30;btn.appendChild(ic);
  const panel=el('div','a11y-panel');panel.id='a11y-panel';panel.hidden=true;panel.setAttribute('role','region');panel.setAttribute('aria-label','Opțiuni de accesibilitate');
  const h=el('h2',null,'Accesibilitate');panel.appendChild(h);
  const add=(label,fn,pressed)=>{const b=el('button','a11y-opt',label);if(/^A[+−]/.test(label))b.setAttribute('aria-label',label[1]==='+'?'Mărește textul':'Micșorează textul');b.type='button';if(pressed!==undefined)b.setAttribute('aria-pressed',String(!!pressed));b.addEventListener('click',()=>fn(b));return b};
  const say=t=>{live.textContent='';setTimeout(()=>live.textContent=t,50)};
  // read aloud
  const synth=window.speechSynthesis;let reading=false;
  const stop=b=>{if(synth)synth.cancel();reading=false;if(b){b.textContent='Citește pagina cu voce tare';b.setAttribute('aria-pressed','false')}};
  if(synth&&'SpeechSynthesisUtterance' in window){
    const rb=add('Citește pagina cu voce tare',b=>{
      if(reading){stop(b);say('Citirea a fost oprită.');return}
      const main=document.querySelector('main');if(!main)return;
      const text=main.innerText.replace(/[↗→←›]/g,'').replace(/\s+\n/g,'\n');
      const chunks=(text.match(/[^.!?\n]+[.!?]?/g)||[]).map(x=>x.trim()).filter(Boolean);
      const voices=synth.getVoices();const v=voices.find(x=>/^ro/i.test(x.lang));
      synth.cancel();reading=true;b.textContent='Oprește citirea';b.setAttribute('aria-pressed','true');
      chunks.forEach((c,i)=>{const u=new SpeechSynthesisUtterance(c);u.lang='ro-RO';if(v)u.voice=v;u.rate=1;
        if(i===chunks.length-1)u.onend=()=>stop(b);synth.speak(u)});
    },false);
    panel.appendChild(rb);
  }
  const row=el('div','a11y-row');
  row.appendChild(add('A+ Mărește',()=>{st.size=Math.min(3,st.size+1);apply();save();say('Mărime text: nivel '+st.size+' din 3.')}));
  row.appendChild(add('A− Micșorează',()=>{st.size=Math.max(0,st.size-1);apply();save();say('Mărime text: nivel '+st.size+' din 3.')}));
  panel.appendChild(row);
  panel.appendChild(add('Contrast ridicat',b=>{st.contrast=!st.contrast;b.setAttribute('aria-pressed',String(st.contrast));apply();save();say(st.contrast?'Contrast ridicat activat.':'Contrast ridicat dezactivat.')},st.contrast));
  panel.appendChild(add('Subliniază linkurile',b=>{st.links=!st.links;b.setAttribute('aria-pressed',String(st.links));apply();save();say(st.links?'Linkurile sunt subliniate.':'Sublinierea linkurilor a fost oprită.')},st.links));
  panel.appendChild(add('Resetează',()=>{st={size:0,contrast:false,links:false};apply();save();panel.querySelectorAll('[aria-pressed]').forEach(b=>b.setAttribute('aria-pressed','false'));stop(panel.querySelector('.a11y-opt'));say('Setările au fost resetate.')}));
  const info=el('p','a11y-info','Site-ul funcționează și cu cititoarele de ecran (VoiceOver, TalkBack, NVDA, JAWS). ');
  const a=el('a',null,'Declarație de accesibilitate');a.href=base+'legal/accesibilitate.html';info.appendChild(a);panel.appendChild(info);
  const open=v=>{panel.hidden=!v;btn.setAttribute('aria-expanded',String(v));if(v)panel.querySelector('button').focus()};
  btn.addEventListener('click',()=>open(panel.hidden));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){open(false);btn.focus()}});
  document.addEventListener('click',e=>{if(!panel.hidden&&!panel.contains(e.target)&&!btn.contains(e.target))open(false)});
  document.body.append(live,btn,panel);
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mk);else mk();
window.addEventListener('pagehide',()=>{try{window.speechSynthesis&&window.speechSynthesis.cancel()}catch(e){}});
})();
