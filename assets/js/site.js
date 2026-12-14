(()=>{'use strict';const $=(s)=>document.querySelector(s);const menu=$('#mobile-nav'),toggle=$('#menu-toggle');toggle?.addEventListener('click',()=>{const open=menu.hidden;menu.hidden=!open;toggle.setAttribute('aria-expanded',String(open));toggle.querySelectorAll('a')[0]?.focus()});menu?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.hidden=true;toggle?.setAttribute('aria-expanded','false')}));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu&&!menu.hidden){menu.hidden=true;toggle?.setAttribute('aria-expanded','false');toggle?.focus()}});const year=$('#year');if(year)year.textContent=String(new Date().getFullYear());if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const nodes=[...document.querySelectorAll('.reveal')];const obs=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');obs.unobserve(entry.target)}})},{threshold:.07});nodes.forEach(n=>{if(n.getBoundingClientRect().top<innerHeight*.95)n.classList.add('visible');else obs.observe(n)});document.documentElement.classList.add('js-motion')}$('#quote-form')?.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(e.currentTarget);const FL={ro:['Companie / Nume','Telefon','Serviciu','Mesaj','Solicitare MIG IRP'],en:['Company / Name','Phone','Service','Message','MIG IRP enquiry'],fr:['Entreprise / Nom','Téléphone','Service','Message','Demande MIG IRP'],de:['Unternehmen / Name','Telefon','Leistung','Nachricht','Anfrage MIG IRP']}[(document.documentElement.lang||'ro').slice(0,2)]||[];const body=[FL[0]+': '+data.get('name'),'E-mail: '+data.get('email'),FL[1]+': '+(data.get('phone')||'—'),FL[2]+': '+data.get('service'),FL[3]+': '+data.get('message')].join('\n');location.href='mailto:migirp_mg2007@yahoo.com?subject='+encodeURIComponent(FL[4]+' — '+data.get('service'))+'&body='+encodeURIComponent(body)});})();/*a11y-widget*/
(()=>{'use strict';
const LG=((document.documentElement.lang||'ro').slice(0,2));const T=({"ro": {"toggle": "Accesibilitate: citire cu voce tare, mărirea textului, contrast", "region": "Opțiuni de accesibilitate", "title": "Accesibilitate", "read": "Citește pagina cu voce tare", "stop": "Oprește citirea", "stopped": "Citirea a fost oprită.", "plus": "A+ Mărește", "minus": "A− Micșorează", "plusL": "Mărește textul", "minusL": "Micșorează textul", "size": "Mărime text: nivel ", "of3": " din 3.", "contrast": "Contrast ridicat", "cOn": "Contrast ridicat activat.", "cOff": "Contrast ridicat dezactivat.", "links": "Subliniază linkurile", "lOn": "Linkurile sunt subliniate.", "lOff": "Sublinierea linkurilor a fost oprită.", "reset": "Resetează", "resetDone": "Setările au fost resetate.", "info": "Site-ul funcționează și cu cititoarele de ecran (VoiceOver, TalkBack, NVDA, JAWS). ", "stmt": "Declarație de accesibilitate", "speech": "ro-RO"}, "en": {"toggle": "Accessibility: read aloud, text size, contrast", "region": "Accessibility options", "title": "Accessibility", "read": "Read the page aloud", "stop": "Stop reading", "stopped": "Reading stopped.", "plus": "A+ Larger", "minus": "A− Smaller", "plusL": "Increase text size", "minusL": "Decrease text size", "size": "Text size: level ", "of3": " of 3.", "contrast": "High contrast", "cOn": "High contrast on.", "cOff": "High contrast off.", "links": "Underline links", "lOn": "Links are underlined.", "lOff": "Link underlining off.", "reset": "Reset", "resetDone": "Settings have been reset.", "info": "The site also works with screen readers (VoiceOver, TalkBack, NVDA, JAWS). ", "stmt": "Accessibility statement", "speech": "en-GB"}, "fr": {"toggle": "Accessibilité : lecture à voix haute, taille du texte, contraste", "region": "Options d’accessibilité", "title": "Accessibilité", "read": "Lire la page à voix haute", "stop": "Arrêter la lecture", "stopped": "Lecture arrêtée.", "plus": "A+ Agrandir", "minus": "A− Réduire", "plusL": "Agrandir le texte", "minusL": "Réduire le texte", "size": "Taille du texte : niveau ", "of3": " sur 3.", "contrast": "Contraste élevé", "cOn": "Contraste élevé activé.", "cOff": "Contraste élevé désactivé.", "links": "Souligner les liens", "lOn": "Les liens sont soulignés.", "lOff": "Soulignement des liens désactivé.", "reset": "Réinitialiser", "resetDone": "Les réglages ont été réinitialisés.", "info": "Le site fonctionne aussi avec les lecteurs d’écran (VoiceOver, TalkBack, NVDA, JAWS). ", "stmt": "Déclaration d’accessibilité", "speech": "fr-FR"}, "de": {"toggle": "Barrierefreiheit: Vorlesen, Textgröße, Kontrast", "region": "Optionen zur Barrierefreiheit", "title": "Barrierefreiheit", "read": "Seite vorlesen", "stop": "Vorlesen beenden", "stopped": "Vorlesen beendet.", "plus": "A+ Größer", "minus": "A− Kleiner", "plusL": "Text vergrößern", "minusL": "Text verkleinern", "size": "Textgröße: Stufe ", "of3": " von 3.", "contrast": "Hoher Kontrast", "cOn": "Hoher Kontrast an.", "cOff": "Hoher Kontrast aus.", "links": "Links unterstreichen", "lOn": "Links werden unterstrichen.", "lOff": "Unterstreichung aus.", "reset": "Zurücksetzen", "resetDone": "Einstellungen wurden zurückgesetzt.", "info": "Die Website funktioniert auch mit Screenreadern (VoiceOver, TalkBack, NVDA, JAWS). ", "stmt": "Erklärung zur Barrierefreiheit", "speech": "de-DE"}})[LG]||({"toggle": "Accesibilitate: citire cu voce tare, mărirea textului, contrast", "region": "Opțiuni de accesibilitate", "title": "Accesibilitate", "read": "Citește pagina cu voce tare", "stop": "Oprește citirea", "stopped": "Citirea a fost oprită.", "plus": "A+ Mărește", "minus": "A− Micșorează", "plusL": "Mărește textul", "minusL": "Micșorează textul", "size": "Mărime text: nivel ", "of3": " din 3.", "contrast": "Contrast ridicat", "cOn": "Contrast ridicat activat.", "cOff": "Contrast ridicat dezactivat.", "links": "Subliniază linkurile", "lOn": "Linkurile sunt subliniate.", "lOff": "Sublinierea linkurilor a fost oprită.", "reset": "Resetează", "resetDone": "Setările au fost resetate.", "info": "Site-ul funcționează și cu cititoarele de ecran (VoiceOver, TalkBack, NVDA, JAWS). ", "stmt": "Declarație de accesibilitate", "speech": "ro-RO"});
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
  btn.setAttribute('aria-label',T.toggle);
  const ic=el('img');ic.src=base+'assets/icons/universal-access.svg';ic.alt='';ic.width=30;ic.height=30;btn.appendChild(ic);
  const panel=el('div','a11y-panel');panel.id='a11y-panel';panel.hidden=true;panel.setAttribute('role','region');panel.setAttribute('aria-label',T.region);
  const h=el('h2',null,T.title);panel.appendChild(h);
  const add=(label,fn,pressed)=>{const b=el('button','a11y-opt',label);if(label===T.plus||label===T.minus)b.setAttribute('aria-label',label===T.plus?T.plusL:T.minusL);b.type='button';if(pressed!==undefined)b.setAttribute('aria-pressed',String(!!pressed));b.addEventListener('click',()=>fn(b));return b};
  const say=t=>{live.textContent='';setTimeout(()=>live.textContent=t,50)};
  // read aloud
  const synth=window.speechSynthesis;let reading=false;
  const stop=b=>{if(synth)synth.cancel();reading=false;if(b){b.textContent=T.read;b.setAttribute('aria-pressed','false')}};
  if(synth&&'SpeechSynthesisUtterance' in window){
    const rb=add(T.read,b=>{
      if(reading){stop(b);say(T.stopped);return}
      const main=document.querySelector('main');if(!main)return;
      const text=main.innerText.replace(/[↗→←›]/g,'').replace(/\s+\n/g,'\n');
      const chunks=(text.match(/[^.!?\n]+[.!?]?/g)||[]).map(x=>x.trim()).filter(Boolean);
      const voices=synth.getVoices();const v=voices.find(x=>x.lang&&x.lang.toLowerCase().startsWith(LG));
      synth.cancel();reading=true;b.textContent=T.stop;b.setAttribute('aria-pressed','true');
      chunks.forEach((c,i)=>{const u=new SpeechSynthesisUtterance(c);u.lang=T.speech;if(v)u.voice=v;u.rate=1;
        if(i===chunks.length-1)u.onend=()=>stop(b);synth.speak(u)});
    },false);
    panel.appendChild(rb);
  }
  const row=el('div','a11y-row');
  row.appendChild(add(T.plus,()=>{st.size=Math.min(3,st.size+1);apply();save();say(T.size+st.size+T.of3)}));
  row.appendChild(add(T.minus,()=>{st.size=Math.max(0,st.size-1);apply();save();say(T.size+st.size+T.of3)}));
  panel.appendChild(row);
  panel.appendChild(add(T.contrast,b=>{st.contrast=!st.contrast;b.setAttribute('aria-pressed',String(st.contrast));apply();save();say(st.contrast?T.cOn:T.cOff)},st.contrast));
  panel.appendChild(add(T.links,b=>{st.links=!st.links;b.setAttribute('aria-pressed',String(st.links));apply();save();say(st.links?T.lOn:T.lOff)},st.links));
  panel.appendChild(add(T.reset,()=>{st={size:0,contrast:false,links:false};apply();save();panel.querySelectorAll('[aria-pressed]').forEach(b=>b.setAttribute('aria-pressed','false'));stop(panel.querySelector('.a11y-opt'));say(T.resetDone)}));
  const info=el('p','a11y-info',T.info);
  const a=el('a',null,T.stmt);a.href=base+(LG==='ro'?'':LG+'/')+'legal/accesibilitate.html';info.appendChild(a);panel.appendChild(info);
  const open=v=>{panel.hidden=!v;btn.setAttribute('aria-expanded',String(v));if(v)panel.querySelector('button').focus()};
  btn.addEventListener('click',()=>open(panel.hidden));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){open(false);btn.focus()}});
  document.addEventListener('click',e=>{if(!panel.hidden&&!panel.contains(e.target)&&!btn.contains(e.target))open(false)});
  document.body.append(live,btn,panel);
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mk);else mk();
window.addEventListener('pagehide',()=>{try{window.speechSynthesis&&window.speechSynthesis.cancel()}catch(e){}});
})();
