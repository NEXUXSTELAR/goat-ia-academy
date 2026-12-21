/* GOAT IA Academy — moteur de l'application */
(function(){
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---------- Icônes ---------- */
const ic=(p,w=2)=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const I={
 home:ic('<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'),
 path:ic('<path d="M4 19V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14"/><path d="M4 19a2 2 0 0 0 2 2h14V17H6a2 2 0 0 0-2 2z"/><path d="M9 7h6M9 11h4"/>'),
 review:ic('<rect x="3" y="5" width="14" height="16" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>'),
 cert:ic('<circle cx="12" cy="9" r="6"/><path d="m8.5 13.8-1.5 7.2 5-3 5 3-1.5-7.2"/>'),
 user:ic('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
 chev:ic('<path d="m9 6 6 6-6 6"/>'),
 back:ic('<path d="m15 6-6 6 6 6"/>'),
 x:ic('<path d="M18 6 6 18M6 6l12 12"/>'),
 check:ic('<path d="M20 6 9 17l-5-5"/>',2.4),
 flame:ic('<path d="M12 3c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5.3 1.6 1.2 2.5 2 2.5-1-3 0-6 1-8z"/>'),
 bolt:ic('<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>'),
 play:ic('<path d="M7 4v16l13-8z"/>'),
 clock:ic('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
 target:ic('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'),
 ext:ic('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),
 lock:ic('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),
 spark:ic('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>'),
 sync:ic('<path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5"/>')
};

/* ---------- État ---------- */
const KEY='goat-ia-v3';
const DEF={xp:0,days:{},lessons:{},srs:{},exams:{},goal:30,target:'aif',name:'',theme:'auto',quiz:{}};
let S;try{S=Object.assign({},DEF,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){S=Object.assign({},DEF)}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const day=(o=0)=>{const d=new Date();d.setDate(d.getDate()+o);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const todayXP=()=>S.days[day()]||0;
function streak(){let n=0,o=S.days[day()]?0:-1;while(S.days[day(o)]){n++;o--}return n}
function addXP(n){S.xp+=n;S.days[day()]=(S.days[day()]||0)+n;save()}
function applyTheme(){const r=document.documentElement;if(S.theme==='auto')r.removeAttribute('data-theme');else r.setAttribute('data-theme',S.theme);
 const dark=S.theme==='dark'||(S.theme==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches);$('meta[name=theme-color]').setAttribute('content',dark?'#0F0F12':'#F7F7F5')}

/* ---------- Données ---------- */
const MODS=window.MODULES, CONTENT=window.MOD_CONTENT||{}, CERTS=window.CERTS;
const lessonsOf=m=>m.lessons.map((t,i)=>{const c=(CONTENT[m.id]||[])[i];return c?Object.assign({mod:m.id,idx:i},c):{id:m.id+'l'+(i+1),t,mod:m.id,idx:i,soon:true}});
const ALL=MODS.flatMap(lessonsOf);
const byId=id=>ALL.find(l=>l.id===id);
const modById=id=>MODS.find(m=>m.id===id);
const isDone=id=>!!S.lessons[id];
const modProg=m=>{const ls=lessonsOf(m);return ls.filter(l=>isDone(l.id)).length/ls.length};
const nextLesson=()=>ALL.find(l=>!l.soon&&!isDone(l.id));
const allCards=()=>ALL.filter(l=>!l.soon&&isDone(l.id)).flatMap(l=>(l.cards||[]).map((c,i)=>({id:l.id+'c'+i,q:c[0],a:c[1],l})));
const dueCards=()=>allCards().filter(c=>{const s=S.srs[c.id];return !s||s.due<=day()});
function readiness(c){const ls=c.mods.flatMap(id=>lessonsOf(modById(id)));const lp=ls.length?ls.filter(l=>isDone(l.id)).length/ls.length:0;
 const best=Math.max(0,...((S.exams[c.id]||[]).map(e=>e.score)));return Math.round(c.exam?(lp*.5+best/100*.5)*100:lp*100)}

/* ---------- UI de base ---------- */
let toastT;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2200)}
const buzz=()=>{try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}};
const bar=(p,cls='')=>`<div class="bar ${cls}"><i style="width:${Math.round(p*100)}%"></i></div>`;
function ring(p,size=64,col='var(--accent)'){const r=26,c=2*Math.PI*r;return `<div class="ring" style="width:${size}px;height:${size}px"><svg viewBox="0 0 64 64" style="width:${size}px;height:${size}px"><circle cx="32" cy="32" r="${r}" fill="none" stroke="var(--surface2)" stroke-width="7"/><circle cx="32" cy="32" r="${r}" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-Math.min(1,p))}" style="transition:stroke-dashoffset .8s cubic-bezier(.2,.8,.2,1)"/></svg><b>${Math.round(p*100)}<small style="font-size:10px">%</small></b></div>`}
const NAV=[['home','Accueil',I.home],['path','Parcours',I.path],['review','Révisions',I.review],['certs','Certifs',I.cert],['profile','Profil',I.user]];
function chrome(active){
 $('#side').innerHTML=`<div class="brand"><div class="logo">G</div>GOAT IA Academy</div>`+NAV.map(([k,t,i])=>`<a class="nav ${k===active?'on':''}" href="#/${k}">${i}${t}</a>`).join('')+`<div class="foot">${S.xp} XP · série de ${streak()} j</div>`;
 $('#tabs').innerHTML=NAV.map(([k,t,i])=>{const n=k==='review'?dueCards().length:0;return `<a class="${k===active?'on':''}" href="#/${k}" aria-label="${t}">${i}<span>${t}${n?' · '+n:''}</span></a>`}).join('');
}

/* ---------- Écrans ---------- */
function vHome(){
 const h=new Date().getHours(), hi=h<5?'Bonne nuit':h<18?'Bonjour':'Bonsoir';
 const nx=nextLesson(), due=dueCards().length, st=streak(), tx=todayXP(), tc=CERTS.find(c=>c.id===S.target);
 const wk=[...Array(7)].map((_,i)=>{const o=i-6,d=new Date();d.setDate(d.getDate()+o);return `<i class="${S.days[day(o)]?'on':''} ${o===0?'today':''}">${'DLMMJVS'[d.getDay()]}</i>`}).join('');
 let cont;
 if(nx){const m=modById(nx.mod);cont=`<a class="hero-cont tap" href="#/lesson/${nx.id}">
  <div class="art">${nx.figure?nx.figure.svg:''}</div>
  <div class="eyebrow">${isDone(ALL.find(l=>l.mod===nx.mod).id)?'Continuer':'Commencer'} · Module ${MODS.indexOf(m)+1}</div>
  <div class="h2" style="margin:6px 0 4px">${esc(nx.t)}</div>
  <div class="sub small">${esc(m.t)} · ${nx.min} min · vidéo, exercice et quiz</div>
  <div class="gap-s"></div><span class="btn acc block">${I.play.replace('width="24" height="24"','width="18" height="18"')} Lancer la leçon</span></a>`}
 else cont=`<div class="hero-cont"><div class="eyebrow">Bravo</div><div class="h2" style="margin:6px 0">Tu as terminé toutes les leçons disponibles.</div><p class="sub">Les modules suivants arrivent. En attendant, révise tes cartes et passe un examen blanc.</p></div>`;
 return `<div class="wrap fade-in">
 <div class="row between"><div><div class="eyebrow">${new Date().toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})}</div><h1 class="h1" style="margin-top:4px">${hi}${S.name?', '+esc(S.name):''}</h1></div></div>
 <div class="gap"></div>${cont}<div class="gap-s"></div>
 <div class="stats">
  <div class="stat"><b style="color:var(--gold)">${st}</b><span>jours d’affilée</span></div>
  <div class="stat"><b>${tx}<span style="font-size:14px;color:var(--ink3)">/${S.goal}</span></b><span>XP du jour</span></div>
  <div class="stat"><b>${ALL.filter(l=>isDone(l.id)).length}</b><span>leçons</span></div>
 </div>
 <div class="gap-s"></div><div class="card flat"><div class="row between" style="margin-bottom:10px"><span class="h3">Ta semaine</span><span class="small muted">${tx>=S.goal?'Objectif du jour atteint ✓':'Encore '+(S.goal-tx)+' XP pour ton objectif'}</span></div><div class="week">${wk}</div></div>
 <div class="gap"></div><div class="list">
  <a href="#/review"><div class="ico ${due?'acc':''}">${I.review}</div><div><div class="h3">Révisions du jour</div><div class="small muted">${due?due+' carte'+(due>1?'s':'')+' à revoir · 2 min':allCards().length?'Tout est à jour ✓':'Termine une leçon pour débloquer tes cartes'}</div></div><span class="chev">${I.chev}</span></a>
  ${tc?`<a href="#/cert/${tc.id}"><div class="ico gold">${I.target}</div><div style="flex:1;min-width:0"><div class="h3">Objectif : ${esc(tc.t)}</div><div class="small muted">Préparation ${readiness(tc)} %</div></div><span class="chev">${I.chev}</span></a>`:''}
  <a href="#/path"><div class="ico">${I.path}</div><div><div class="h3">Tout le parcours</div><div class="small muted">${MODS.length} modules · du zéro à l'expert</div></div><span class="chev">${I.chev}</span></a>
 </div></div>`;
}

function vPath(){
 return `<div class="wrap fade-in"><div class="eyebrow">Parcours</div><h1 class="h1" style="margin-top:4px">Du zéro à l'expert</h1><p class="sub" style="margin-top:8px">${MODS.length} modules, ${ALL.length} leçons, alignés sur les certifications du marché.</p>
 ${window.LEVELS.map(lv=>`<div class="level-h"><span class="h2">${lv.t}</span><span class="small muted">${esc(lv.d)}</span></div><div class="list">${MODS.filter(m=>m.lv===lv.id).map(m=>{const p=modProg(m),n=MODS.indexOf(m)+1,ready=lessonsOf(m).some(l=>!l.soon);
  return `<a href="#/module/${m.id}"><div class="mod-ico ${p>=1?'done':p>0||ready&&nextLesson()&&nextLesson().mod===m.id?'on':''}">${p>=1?I.check.replace(/width="24" height="24"/,'width="20" height="20"'):n}</div><div style="flex:1;min-width:0"><div class="h3">${esc(m.t)}</div><div class="small muted">${ready?m.lessons.length+' leçons':'Bientôt disponible'}</div></div>${ready?`<div class="mini-bar"><i style="width:${p*100}%"></i></div>`:''}<span class="chev">${I.chev}</span></a>`}).join('')}</div>`).join('')}
 </div>`;
}

function vModule(id){
 const m=modById(id);if(!m)return vPath();const ls=lessonsOf(m),p=modProg(m),nx=ls.find(l=>!l.soon&&!isDone(l.id));
 return `<div class="wrap fade-in"><a class="row small muted" href="#/path" style="gap:4px;margin-left:-6px">${I.back.replace(/width="24" height="24"/,'width="18" height="18"')} Parcours</a>
 <div class="gap-s"></div><div class="eyebrow">Module ${MODS.indexOf(m)+1} · ${window.LEVELS.find(l=>l.id===m.lv).t}</div><h1 class="h1" style="margin-top:4px">${esc(m.t)}</h1><p class="sub" style="margin-top:8px">${esc(m.d)}</p>
 <div class="gap-s"></div><div class="row"><div style="flex:1">${bar(p)}</div><span class="small muted">${Math.round(p*100)} %</span></div>
 <div class="gap"></div><div class="list">${ls.map((l,i)=>l.soon?`<div class="li"><div class="lesson-dot">${i+1}</div><div style="flex:1"><div class="h3" style="color:var(--ink3)">${esc(l.t)}</div><div class="small muted">Bientôt disponible</div></div></div>`:
  `<a href="#/lesson/${l.id}"><div class="lesson-dot ${isDone(l.id)?'done':nx&&nx.id===l.id?'next':''}">${isDone(l.id)?'✓':i+1}</div><div style="flex:1;min-width:0"><div class="h3">${esc(l.t)}</div><div class="small muted">${l.min} min · vidéo · exercice · ${l.quiz.length} questions</div></div><span class="chev">${I.chev}</span></a>`).join('')}</div>
 ${m.certs.length?`<div class="gap"></div><div class="eyebrow" style="margin-bottom:10px">Utile pour</div><div class="chips" style="margin-top:0">${m.certs.map(c=>{const x=CERTS.find(z=>z.id===c);return `<a class="pill" href="#/cert/${c}">${esc(x.code||x.t)}</a>`}).join('')}</div>`:''}
 </div>`;
}

/* ---------- Révisions (répétition espacée) ---------- */
const IV=[0,1,3,7,16,35,90];
let rv=null;
function vReview(){
 const all=allCards();
 if(!all.length)return `<div class="wrap fade-in"><div class="eyebrow">Révisions</div><h1 class="h1" style="margin-top:4px">Tes cartes mémo</h1><div class="gap"></div><div class="card" style="text-align:center;padding:36px 22px"><div class="ico acc" style="margin:0 auto 14px">${I.review}</div><div class="h3">Aucune carte pour l'instant</div><p class="sub small" style="margin-top:6px">Chaque leçon terminée ajoute ses cartes ici. Elles reviennent juste avant que tu les oublies.</p><div class="gap-s"></div><a class="btn acc" href="#/home">Commencer une leçon</a></div></div>`;
 if(!rv){const d=shuffle(dueCards());rv={q:d,i:0,flip:false,n:d.length,ok:0}}
 if(rv.i>=rv.q.length){const n=rv.n;rv=null;const tot=all.length,anch=all.filter(c=>(S.srs[c.id]||{}).b>=3).length;
  return `<div class="wrap fade-in"><div class="eyebrow">Révisions</div><h1 class="h1" style="margin-top:4px">${n?'Session terminée':'Tout est à jour'}</h1><div class="gap"></div>
  <div class="card" style="text-align:center;padding:32px 22px"><div class="finish" style="padding:0"><div class="medal" style="width:84px;height:84px">${I.check}</div></div>
  <div class="h2">${n?n+' carte'+(n>1?'s':'')+' révisée'+(n>1?'s':''):'Rien à réviser aujourd\'hui'}</div><p class="sub" style="margin-top:6px">${anch} carte${anch>1?'s':''} sur ${tot} bien ancrée${anch>1?'s':''} en mémoire.</p></div>
  <div class="gap-s"></div><a class="btn ghost block" href="#/home">Retour à l'accueil</a></div>`}
 const c=rv.q[rv.i];
 return `<div class="wrap fade-in"><div class="row between"><div><div class="eyebrow">Révisions</div><h1 class="h2" style="margin-top:4px">Carte ${rv.i+1} sur ${rv.q.length}</h1></div><span class="pill">${esc(modById(c.l.mod).t)}</span></div>
 <div class="gap-s"></div>${bar(rv.i/rv.q.length)}<div class="gap-s"></div>
 <div class="flash ${rv.flip?'flip':''}" id="flash"><div class="inner"><div class="face"><div class="eyebrow" style="margin-bottom:14px">Question</div><div class="q">${esc(c.q)}</div><div class="small muted" style="margin-top:22px">Touche pour voir la réponse</div></div><div class="face back"><div class="eyebrow" style="margin-bottom:14px">Réponse</div><div class="a">${esc(c.a)}</div></div></div></div>
 ${rv.flip?`<div class="grade"><button class="btn ghost" data-g="0">À revoir<small>aujourd'hui</small></button><button class="btn ghost" data-g="1">Bien<small>${IV[Math.min(IV.length-1,((S.srs[c.id]||{}).b||0)+1)]} j</small></button><button class="btn acc" data-g="2">Facile<small>${IV[Math.min(IV.length-1,((S.srs[c.id]||{}).b||0)+2)]} j</small></button></div>`:`<div class="gap-s"></div><button class="btn block" id="flipB">Voir la réponse</button>`}
 </div>`;
}
function bindReview(){
 const f=$('#flash');if(!f)return;
 const flip=()=>{rv.flip=true;render()};
 f.onclick=()=>{if(!rv.flip)flip()};$('#flipB')&&($('#flipB').onclick=flip);
 $$('[data-g]').forEach(b=>b.onclick=()=>{const g=+b.dataset.g,c=rv.q[rv.i],s=S.srs[c.id]||{b:0};
  if(g===0){s.b=0;s.due=day();rv.q.push(c)}else{s.b=Math.min(IV.length-1,s.b+g);s.due=day(IV[s.b])}
  S.srs[c.id]=s;addXP(2);rv.i++;rv.flip=false;buzz();render()});
}

/* ---------- Certifications ---------- */
function vCerts(){
 const sorted=CERTS.slice().sort((a,b)=>a.rank-b.rank);
 return `<div class="wrap fade-in"><div class="eyebrow">Certifications</div><h1 class="h1" style="margin-top:4px">De la première à la plus haute</h1>
 <p class="sub" style="margin-top:8px">Classées de la plus accessible à la plus exigeante. Le chemin conseillé est marqué. Chaque module du parcours te prépare à une ou plusieurs d'entre elles.</p>
 <div class="gap"></div><div class="ladder">${sorted.map(c=>{const r=readiness(c),rec=window.CERT_PATH.includes(c.id),done=(S.exams[c.id]||[]).some(e=>e.passed);
  return `<a class="rung tap ${S.target===c.id?'target':''} ${done?'done':''}" href="#/cert/${c.id}"><div class="step">${c.rank}</div><div class="card"><div class="row between" style="align-items:flex-start"><div style="min-width:0"><div class="small muted">${esc(c.org)}${c.code?' · '+c.code:''}</div><div class="h3" style="margin-top:2px">${esc(c.t)}</div></div>${S.target===c.id?'<span class="pill acc">Objectif</span>':rec?'<span class="pill">Conseillée</span>':''}</div>
  <div class="facts"><span class="pill">${esc(c.lvl)}</span><span class="pill">${esc(c.price)}</span>${c.exam?'<span class="pill ok">Examen blanc</span>':''}</div>
  <div class="row" style="margin-top:12px"><div style="flex:1">${bar(r/100)}</div><span class="small muted">${r} %</span></div></div></a>`}).join('')}</div>
 <p class="tiny muted" style="margin-top:14px">Tarifs et formats relevés en décembre 2026. Vérifie toujours la page officielle avant de t'inscrire.</p></div>`;
}
function vCert(id){
 const c=CERTS.find(x=>x.id===id);if(!c)return vCerts();const r=readiness(c),hist=(S.exams[c.id]||[]).slice(-5).reverse();
 return `<div class="wrap fade-in"><a class="row small muted" href="#/certs" style="gap:4px;margin-left:-6px">${I.back.replace(/width="24" height="24"/,'width="18" height="18"')} Certifications</a>
 <div class="gap-s"></div><div class="row" style="align-items:flex-start;gap:16px"><div style="flex:1;min-width:0"><div class="eyebrow">${esc(c.org)}${c.code?' · '+c.code:''}</div><h1 class="h1" style="margin-top:4px;font-size:26px">${esc(c.t)}</h1></div>${ring(r/100,72)}</div>
 <p class="sub" style="margin-top:10px">${esc(c.why)}</p>
 <div class="facts" style="margin-top:14px"><span class="pill">${esc(c.lvl)}</span><span class="pill">${esc(c.price)}</span><span class="pill">${esc(c.fmt)}</span><span class="pill">Pour : ${esc(c.who)}</span></div>
 <div class="gap-s"></div><div class="row" style="gap:10px;flex-wrap:wrap">
 ${c.exam?`<a class="btn acc" href="#/exam/${c.id}">${I.bolt.replace(/width="24" height="24"/,'width="18" height="18"')} Examen blanc</a>`:''}
 ${S.target!==c.id?`<button class="btn line" id="setT">Définir comme objectif</button>`:`<span class="pill acc" style="height:52px;padding:0 16px">${I.target.replace(/width="24" height="24"/,'width="18" height="18"')} Ton objectif actuel</span>`}</div>
 ${c.domains?`<div class="gap"></div><div class="h2">Ce que l'examen évalue</div><div class="gap-s"></div><div class="card flat stack">${c.domains.map(([t,w],i)=>{const sc=domainScore(c.id,i+1);return `<div><div class="row between small"><span>${i+1}. ${esc(t)}</span><span class="muted">${w} %${sc!=null?' · toi : '+sc+' %':''}</span></div><div class="bar ${sc>=70?'ok':''}" style="margin-top:6px"><i style="width:${sc!=null?sc:0}%"></i></div></div>`}).join('')}</div>`:''}
 <div class="gap"></div><div class="h2">Les modules à travailler</div><div class="gap-s"></div><div class="list">${c.mods.map(mid=>{const m=modById(mid),p=modProg(m);return `<a href="#/module/${mid}"><div class="mod-ico ${p>=1?'done':''}">${MODS.indexOf(m)+1}</div><div style="flex:1;min-width:0"><div class="h3">${esc(m.t)}</div><div class="small muted">${Math.round(p*100)} % terminé</div></div><span class="chev">${I.chev}</span></a>`}).join('')}</div>
 ${hist.length?`<div class="gap"></div><div class="h2">Tes examens blancs</div><div class="gap-s"></div><div class="list">${hist.map(e=>`<div class="li"><div class="ico ${e.passed?'ok':''}">${e.passed?I.check:I.clock}</div><div style="flex:1"><div class="h3">${e.score} % · ${e.n} questions</div><div class="small muted">${e.date}</div></div><span class="pill ${e.passed?'ok':''}">${e.passed?'Réussi':'À retravailler'}</span></div>`).join('')}</div>`:''}
 <div class="gap"></div><a class="row small" href="${c.url}" target="_blank" rel="noopener" style="color:var(--accent);gap:6px">${I.ext.replace(/width="24" height="24"/,'width="16" height="16"')} Page officielle de la certification</a>
 <p class="tiny muted" style="margin-top:8px">Les examens blancs de l'appli sont des questions originales construites sur le programme officiel, pas des questions réelles de l'examen.</p></div>`;
}
function domainScore(cid,d){const h=(S.exams[cid]||[]).filter(e=>e.dom&&e.dom[d]);if(!h.length)return null;const e=h[h.length-1].dom[d];return Math.round(e[0]/e[1]*100)}

/* ---------- Examen blanc ---------- */
let ex=null,exTimer;
function vExam(id){
 const c=CERTS.find(x=>x.id===id),bank=(window.EXAMS||{})[id];if(!c||!bank)return vCerts();
 if(!ex||ex.id!==id){return `<div class="wrap fade-in"><a class="row small muted" href="#/cert/${id}" style="gap:4px;margin-left:-6px">${I.back.replace(/width="24" height="24"/,'width="18" height="18"')} ${esc(c.code||c.t)}</a><div class="gap-s"></div>
  <div class="eyebrow">Examen blanc</div><h1 class="h1" style="margin-top:4px">${esc(c.t)}</h1><p class="sub" style="margin-top:8px">Conditions proches du réel : chronomètre, pas de correction avant la fin, puis bilan détaillé par domaine avec l'explication de chaque réponse.</p>
  <div class="gap"></div><div class="list">
  <button data-len="10"><div class="ico acc">${I.bolt}</div><div style="flex:1"><div class="h3">Entraînement rapide</div><div class="small muted">10 questions · 14 min</div></div><span class="chev">${I.chev}</span></button>
  <button data-len="${bank.length}"><div class="ico gold">${I.clock}</div><div style="flex:1"><div class="h3">Examen complet</div><div class="small muted">${bank.length} questions · ${Math.round(bank.length*90/65)} min · seuil de réussite 70 %</div></div><span class="chev">${I.chev}</span></button>
  </div></div>`}
 const q=ex.q[ex.i];
 if(ex.end)return vExamResult(c);
 return `<div class="wrap fade-in"><div class="row between"><span class="pill">${ex.i+1} / ${ex.q.length}</span><span class="timer" id="tmr"></span><button class="btn sm ghost" id="exQuit">Terminer</button></div>
 <div class="gap-s"></div>${bar((ex.ans.filter(a=>a!=null).length)/ex.q.length)}
 <div class="gap"></div><div class="small muted">Domaine ${q.d} · ${esc(c.domains[q.d-1][0])}</div><div class="h2" style="margin-top:6px;line-height:1.35">${esc(q.q)}</div>
 <div class="opts">${q.o.map((o,k)=>`<button class="opt ${ex.ans[ex.i]===k?'sel':''}" data-o="${k}"><span class="k">${'ABCD'[k]}</span><span>${esc(o)}</span></button>`).join('')}</div>
 <div class="gap-s"></div><div class="row" style="gap:10px"><button class="btn ghost" id="exPrev" ${ex.i?'':'disabled'}>${I.back.replace(/width="24" height="24"/,'width="18" height="18"')}</button><button class="btn block ${ex.i===ex.q.length-1?'acc':''}" id="exNext" style="flex:1">${ex.i===ex.q.length-1?'Rendre ma copie':'Suivante'}</button></div>
 <div class="exam-nav">${ex.q.map((_,k)=>`<button data-j="${k}" class="${ex.ans[k]!=null?'ans':''} ${k===ex.i?'cur':''}">${k+1}</button>`).join('')}</div></div>`;
}
function startExam(id,n){const bank=window.EXAMS[id].map(q=>{const ord=shuffle(q.o.map((_,k)=>k));return Object.assign({},q,{o:ord.map(k=>q.o[k]),a:ord.indexOf(q.a)})});ex={id,q:shuffle(bank).slice(0,n),i:0,ans:Array(n).fill(null),end:false,t0:Date.now(),lim:Math.round(n*90/65*60)};render()}
function finishExam(){clearInterval(exTimer);const c=CERTS.find(x=>x.id===ex.id);let ok=0;const dom={};
 ex.q.forEach((q,k)=>{dom[q.d]=dom[q.d]||[0,0];dom[q.d][1]++;if(ex.ans[k]===q.a){ok++;dom[q.d][0]++}});
 const score=Math.round(ok/ex.q.length*100);ex.end=true;ex.score=score;ex.dom=dom;
 (S.exams[c.id]=S.exams[c.id]||[]).push({score,n:ex.q.length,date:new Date().toLocaleDateString('fr-FR'),passed:score>=70&&ex.q.length>=20,dom});addXP(ex.q.length>=20?40:15);render()}
function vExamResult(c){const pass=ex.score>=70;
 return `<div class="wrap fade-in"><div class="eyebrow">Résultat · ${esc(c.code||c.t)}</div><div class="row" style="gap:18px;margin-top:10px">${ring(ex.score/100,88,pass?'var(--ok)':'var(--gold)')}<div><div class="h1" style="font-size:26px">${pass?'Niveau atteint':'Encore un effort'}</div><p class="sub">${ex.q.filter((q,k)=>ex.ans[k]===q.a).length} bonnes réponses sur ${ex.q.length} · seuil 70 %</p></div></div>
 <div class="gap"></div><div class="card flat stack">${Object.keys(ex.dom).sort().map(d=>{const [o,n]=ex.dom[d],p=o/n;return `<div><div class="row between small"><span>${d}. ${esc(c.domains[d-1][0])}</span><span class="muted">${o}/${n}</span></div><div class="bar ${p>=.7?'ok':''}" style="margin-top:6px"><i style="width:${p*100}%"></i></div></div>`}).join('')}</div>
 <div class="gap"></div><div class="h2">Correction détaillée</div><div class="gap-s"></div>
 ${ex.q.map((q,k)=>{const r=ex.ans[k]===q.a;return `<div class="card flat" style="margin-bottom:10px"><div class="row" style="align-items:flex-start;gap:10px"><span class="pill ${r?'ok':''}" style="${r?'':'background:var(--bad-soft);color:var(--bad)'}">${k+1}</span><div style="flex:1"><div class="h3">${esc(q.q)}</div>
 ${!r?`<p class="small" style="margin-top:8px;color:var(--bad)">Ta réponse : ${ex.ans[k]==null?'aucune':esc(q.o[ex.ans[k]])}</p>`:''}<p class="small" style="margin-top:6px;color:var(--ok)">Bonne réponse : ${esc(q.o[q.a])}</p><p class="small sub" style="margin-top:6px">${esc(q.why)}</p></div></div></div>`}).join('')}
 <div class="gap-s"></div><div class="row" style="gap:10px"><button class="btn acc" id="exAgain" style="flex:1">Refaire un examen</button><a class="btn ghost" href="#/cert/${c.id}" style="flex:1">Retour</a></div></div>`;
}
function bindExam(id){
 $$('[data-len]').forEach(b=>b.onclick=()=>startExam(id,+b.dataset.len));
 if(!ex||ex.end){$('#exAgain')&&($('#exAgain').onclick=()=>{ex=null;render()});return}
 $$('[data-o]').forEach(b=>b.onclick=()=>{ex.ans[ex.i]=+b.dataset.o;buzz();render()});
 $$('[data-j]').forEach(b=>b.onclick=()=>{ex.i=+b.dataset.j;render()});
 $('#exPrev').onclick=()=>{ex.i--;render()};
 $('#exNext').onclick=()=>{if(ex.i<ex.q.length-1){ex.i++;render()}else finishExam()};
 $('#exQuit').onclick=finishExam;
 const tick=()=>{const left=ex.lim-Math.floor((Date.now()-ex.t0)/1000);const t=$('#tmr');if(!t){clearInterval(exTimer);return}
  if(left<=0){finishExam();return}t.textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');t.style.color=left<120?'var(--bad)':''};
 clearInterval(exTimer);tick();exTimer=setInterval(tick,1000);
}

/* ---------- Profil ---------- */
let resetArm=false;
function vProfile(){
 const lv=[[0,'Explorateur'],[150,'Apprenti'],[400,'Praticien'],[800,'Bâtisseur'],[1400,'Architecte'],[2200,'Expert'],[3200,'GOAT']];let k=0;lv.forEach((l,i)=>{if(S.xp>=l[0])k=i});
 const nxt=lv[k+1],pr=nxt?(S.xp-lv[k][0])/(nxt[0]-lv[k][0]):1;
 return `<div class="wrap fade-in"><div class="eyebrow">Profil</div><h1 class="h1" style="margin-top:4px">${S.name?esc(S.name):'Toi'}</h1>
 <div class="gap-s"></div><div class="card"><div class="row between"><div><div class="small muted">Niveau ${k+1}</div><div class="h2">${lv[k][1]}</div></div><div style="text-align:right"><div class="h2">${S.xp}</div><div class="small muted">XP au total</div></div></div><div class="gap-s"></div>${bar(pr)}<div class="small muted" style="margin-top:8px">${nxt?(nxt[0]-S.xp)+' XP avant « '+nxt[1]+' »':'Niveau maximum. Tu es le GOAT.'}</div></div>
 <div class="gap-s"></div><div class="stats"><div class="stat"><b>${streak()}</b><span>série actuelle</span></div><div class="stat"><b>${allCards().filter(c=>(S.srs[c.id]||{}).b>=3).length}</b><span>cartes ancrées</span></div><div class="stat"><b>${Object.values(S.exams).flat().length}</b><span>examens blancs</span></div></div>
 <div class="gap"></div><div class="h2">Réglages</div><div class="gap-s"></div><div class="list">
 <div class="li"><div style="flex:1"><div class="h3">Prénom</div></div><input id="nm" value="${esc(S.name)}" placeholder="Ton prénom" style="width:150px;height:38px;border-radius:10px;border:1px solid var(--line2);background:var(--surface2);color:var(--ink);padding:0 12px;font:inherit"></div>
 <div class="li"><div style="flex:1"><div class="h3">Objectif quotidien</div><div class="small muted">≈ ${Math.round(S.goal/30*15)} min par jour</div></div><div class="seg">${[20,30,50].map(g=>`<button data-goal="${g}" class="${S.goal===g?'on':''}">${g}</button>`).join('')}</div></div>
 <div class="li"><div style="flex:1"><div class="h3">Apparence</div></div><div class="seg">${[['auto','Auto'],['light','Clair'],['dark','Sombre']].map(([v,t])=>`<button data-th="${v}" class="${S.theme===v?'on':''}">${t}</button>`).join('')}</div></div>
 </div>
 <div class="gap"></div><div class="h2">iPhone ⇄ ordinateur</div><p class="sub small" style="margin-top:6px">Ta progression est enregistrée sur chaque appareil. Pour la transférer, copie ton code ici puis colle-le sur l'autre appareil.</p><div class="gap-s"></div>
 <div class="card flat"><textarea class="code" id="code" placeholder="Colle ici un code de progression…"></textarea><div class="row" style="gap:10px;margin-top:10px"><button class="btn sm" id="exp">${I.sync.replace(/width="24" height="24"/,'width="16" height="16"')} Copier mon code</button><button class="btn sm ghost" id="imp">Importer</button></div></div>
 <div class="gap"></div><div class="h2">Installer l'appli</div><div class="card flat" style="margin-top:12px"><p class="small"><b>iPhone :</b> ouvre ce site dans Safari, touche le bouton Partager, puis « Sur l'écran d'accueil ».</p><p class="small" style="margin-top:8px"><b>Ordinateur :</b> dans Chrome ou Edge, clique sur l'icône d'installation à droite de la barre d'adresse.</p></div>
 <div class="gap"></div><button class="btn line block" id="rst" style="color:var(--bad)">Réinitialiser ma progression</button><div class="gap"></div></div>`;
}
function bindProfile(){
 $('#nm').onchange=e=>{S.name=e.target.value.trim().slice(0,30);save();toast('Enregistré')};
 $$('[data-goal]').forEach(b=>b.onclick=()=>{S.goal=+b.dataset.goal;save();render()});
 $$('[data-th]').forEach(b=>b.onclick=()=>{S.theme=b.dataset.th;save();applyTheme();render()});
 $('#exp').onclick=async()=>{const c='GOAT1:'+btoa(unescape(encodeURIComponent(JSON.stringify(S))));$('#code').value=c;try{await navigator.clipboard.writeText(c);toast('Code copié')}catch(e){$('#code').select();toast('Code prêt : copie-le')}};
 $('#imp').onclick=()=>{const v=$('#code').value.trim();try{if(!v.startsWith('GOAT1:'))throw 0;const o=JSON.parse(decodeURIComponent(escape(atob(v.slice(6)))));
  for(const d in o.days)S.days[d]=Math.max(S.days[d]||0,o.days[d]);Object.assign(S.lessons,o.lessons);for(const k in o.srs)if(!S.srs[k]||(o.srs[k].b>S.srs[k].b))S.srs[k]=o.srs[k];
  for(const k in o.exams)S.exams[k]=(S.exams[k]||[]).concat(o.exams[k]).slice(-20);S.xp=Math.max(S.xp,o.xp);S.name=S.name||o.name;save();toast('Progression importée');render()}catch(e){toast('Code invalide')}};
 $('#rst').onclick=()=>{if(!resetArm){resetArm=true;$('#rst').textContent='Appuie encore pour confirmer';setTimeout(()=>{resetArm=false;const b=$('#rst');b&&(b.textContent='Réinitialiser ma progression')},3000);return}
  S=Object.assign({},DEF,{theme:S.theme});save();resetArm=false;toast('Progression réinitialisée');render()};
}

/* ---------- Lecteur de leçon ---------- */
let P=null;
function buildSteps(L){
 const st=[];
 st.push({k:'goals'});
 if(L.video)st.push({k:'video'});
 st.push({k:'explain'});
 if(L.figure)st.push({k:'figure'});
 if(L.examples)st.push({k:'examples'});
 if(L.exercise)st.push({k:'exercise'});
 L.quiz.forEach((q,i)=>st.push({k:'quiz',i}));
 st.push({k:'summary'});st.push({k:'finish'});
 return st;
}
function openLesson(id){
 const L=byId(id);if(!L||L.soon){location.hash='#/path';return}
 P={L,steps:buildSteps(L),i:0,xp:0,right:0};
 const el=document.createElement('div');el.className='player';el.id='player';el.setAttribute('role','dialog');el.setAttribute('aria-label',L.t);
 el.innerHTML=`<div class="p-top"><button class="iconbtn" id="pClose" aria-label="Fermer">${I.x}</button><div class="segs" id="segs"></div></div><div class="p-body" id="pBody"></div><div class="p-foot" id="pFoot"></div>`;
 document.body.appendChild(el);document.body.style.overflow='hidden';
 $('#pClose').onclick=closeLesson;renderStep();
}
function closeLesson(){const mod=P&&P.L.mod;const p=$('#player');if(p){const v=$('video',p);v&&v.pause();p.remove()}document.body.style.overflow='';P=null;if(location.hash.startsWith('#/lesson'))history.replaceState(null,'',mod?'#/module/'+mod:'#/home');render()}
function foot(html){$('#pFoot').innerHTML=html}
function primary(label,fn,opts={}){foot((opts.fb||'')+`<button class="btn block ${opts.cls||''}" id="pNext" ${opts.dis?'disabled':''}>${label}</button>`);$('#pNext').onclick=fn}
function next(){P.i++;buzz();renderStep()}
function renderStep(){
 const {L,steps,i}=P,s=steps[i],body=$('#pBody');
 $('#segs').innerHTML=steps.slice(0,-1).map((_,k)=>`<i class="${k<i?'done':k===i?'cur':''}"></i>`).join('');
 $('#segs').style.visibility=s.k==='finish'?'hidden':'';
 body.scrollTop=0;const H=x=>{body.innerHTML=`<div class="p-in">${x}</div>`};
 const kick=(t,ico)=>`<div class="kick">${ico?ico.replace(/width="24" height="24"/,'width="16" height="16"'):''}${t}</div>`;
 if(s.k==='goals'){H(`${kick(esc(modById(L.mod).t)+' · Leçon '+(L.idx+1))}<div class="title">${esc(L.t)}</div><p class="sub">À la fin de cette leçon (${L.min} min), tu sauras :</p><ul class="goal-list">${L.goals.map((g,k)=>`<li><span>${k+1}</span>${esc(g)}</li>`).join('')}</ul>`);primary('Commencer',next,{cls:'acc'})}
 else if(s.k==='video'){H(`${kick('La vidéo',I.play)}<div class="title">${esc(L.explain.title)}</div><div class="video"><video id="vid" controls playsinline preload="metadata" poster="videos/${L.video}.jpg"><source src="videos/${L.video}.mp4" type="video/mp4"><track kind="captions" src="videos/${L.video}.vtt" srclang="fr" label="Français" default></video></div>
  <div class="row between" style="margin-top:12px"><span class="small muted">Sous-titres inclus</span><div class="seg" id="spd">${[1,1.25,1.5].map(r=>`<button data-r="${r}" class="${r===1?'on':''}">${r}×</button>`).join('')}</div></div>`);
  const v=$('#vid');v.addEventListener('error',()=>{},true);$('source',v).addEventListener('error',()=>{$('.video').insertAdjacentHTML('beforeend','<div class="missing">Vidéo en cours de production.<br>Tu peux passer à l\'explication.</div>')});
  $$('#spd button').forEach(b=>b.onclick=()=>{v.playbackRate=+b.dataset.r;$$('#spd button').forEach(x=>x.classList.toggle('on',x===b))});
  primary('Continuer',()=>{v.pause();next()})}
 else if(s.k==='explain'){const e=L.explain;H(`${kick('Comprendre')}<div class="title">${esc(e.title)}</div><div class="prose">${e.body}</div>${e.analogy?`<div class="analogy"><div class="eyebrow">L'image à retenir</div><div>${esc(e.analogy)}</div></div>`:''}${e.key?`<div class="keybox"><div class="eyebrow">À savoir</div><div>${esc(e.key)}</div></div>`:''}`);primary('Continuer',next)}
 else if(s.k==='figure'){H(`${kick('En un schéma')}<div class="title">Visualise-le</div><div class="figure">${L.figure.svg}<div class="cap">${esc(L.figure.cap)}</div></div>`);primary('Continuer',next)}
 else if(s.k==='examples'){H(`${kick('Dans la vraie vie')}<div class="title">Des exemples concrets</div>${L.examples.map(x=>`<div class="example"><h4>${esc(x.h)}</h4><p>${esc(x.p)}</p></div>`).join('')}`);primary('Continuer',next)}
 else if(s.k==='exercise')exercise(L.exercise,H,kick);
 else if(s.k==='quiz')quizStep(L.quiz[s.i],s.i,L.quiz.length,H,kick);
 else if(s.k==='summary'){H(`${kick('Résumé')}<div class="title">Les 3 choses à retenir</div><ul class="summary">${L.summary.map(x=>`<li>${I.check.replace(/width="24" height="24"/,'width="20" height="20"')}<span>${esc(x)}</span></li>`).join('')}</ul><div class="keybox"><div class="eyebrow">Ajouté à tes révisions</div><div>${L.cards.length} cartes mémo reviendront au bon moment pour ancrer cette leçon.</div></div>`);primary('Terminer la leçon',next,{cls:'acc'})}
 else if(s.k==='finish')finish(H);
}
function quizStep(q,qi,qn,H,kick){
 const order=shuffle(q.o.map((_,k)=>k));let sel=null;
 H(`${kick('Quiz · question '+(qi+1)+' sur '+qn)}<div class="title" style="font-size:22px">${esc(q.q)}</div><div class="opts">${order.map((k,j)=>`<button class="opt" data-k="${k}"><span class="k">${'ABCD'[j]}</span><span>${esc(q.o[k])}</span></button>`).join('')}</div>`);
 const opts=$$('.opt');
 opts.forEach(b=>b.onclick=()=>{sel=+b.dataset.k;opts.forEach(x=>x.classList.toggle('sel',x===b));primary('Vérifier',check)});
 primary('Vérifier',check,{dis:true});
 function check(){const ok=sel===q.a;opts.forEach(b=>{const k=+b.dataset.k;b.disabled=true;b.classList.remove('sel');if(k===q.a)b.classList.add('right');else if(k===sel)b.classList.add('wrong');else b.classList.add('dim')});
  if(ok){P.right++;P.xp+=5}buzz();S.quiz[P.L.id+'q'+qi]=ok?1:0;save();
  primary('Continuer',next,{cls:ok?'ok':'',fb:`<div class="feedback ${ok?'ok':'bad'}"><b>${ok?'Exact !':'Pas tout à fait'}</b><p>${esc(q.why)}</p></div>`})}
}
function exercise(x,H,kick){
 const head=`${kick('Exercice pratique',I.spark)}<div class="title" style="font-size:22px">${esc(x.prompt)}</div>`;
 const done=(ok,msg)=>{if(ok)P.xp+=10;buzz();primary('Continuer',next,{cls:ok?'ok':'',fb:`<div class="feedback ${ok?'ok':'bad'}"><b>${ok?'Parfait !':'Presque : regarde la correction'}</b><p>${esc(msg)}</p></div>`})};
 if(x.type==='classify'){
  const items=shuffle(x.items.map((it,k)=>({t:it[0],b:it[1],k}))),place={};let cur=null;
  const draw=()=>{H(head+`<p class="small muted" style="margin-top:-4px">Touche un élément, puis la catégorie où il va.</p><div class="chips">${items.map(it=>`<button class="chip ${cur===it.k?'sel':''} ${place[it.k]!=null?'used':''}" data-i="${it.k}">${esc(it.t)}</button>`).join('')}</div>
   <div class="buckets">${x.buckets.map((b,bi)=>`<button class="bucket ${cur!=null?'armed':''}" data-b="${bi}"><div class="eyebrow">${esc(b)}</div><div class="chips">${items.filter(it=>place[it.k]===bi).map(it=>`<span class="chip" data-u="${it.k}">${esc(it.t)}</span>`).join('')}</div></button>`).join('')}</div>`);
   $$('[data-i]').forEach(b=>b.onclick=()=>{cur=+b.dataset.i;draw()});
   $$('[data-b]').forEach(b=>b.onclick=e=>{const u=e.target.closest('[data-u]');if(u){delete place[+u.dataset.u];draw();return}if(cur==null)return;place[cur]=+b.dataset.b;cur=null;buzz();draw()});
   const full=Object.keys(place).length===items.length;primary('Vérifier',check,{dis:!full})};
  const check=()=>{let ok=true;$$('[data-u]').forEach(c=>{const it=items.find(z=>z.k===+c.dataset.u);const r=place[it.k]===it.b;if(!r)ok=false;c.classList.add(r?'right':'wrong');if(!r)c.insertAdjacentHTML('beforeend',' → '+esc(x.buckets[it.b]))});$$('[data-i],[data-b]').forEach(b=>b.style.pointerEvents='none');done(ok,x.why)};
  draw();
 }else if(x.type==='order'){
  const items=shuffle(x.items.map((t,k)=>({t,k})));let seq=[];
  const draw=()=>{H(head+`<p class="small muted" style="margin-top:-4px">Touche les éléments dans l'ordre. Touche une case pour la retirer.</p><div class="order-list">${x.items.map((_,k)=>{const it=seq[k]!=null?items.find(z=>z.k===seq[k]):null;return `<button class="order-slot ${it?'filled':''}" data-s="${k}"><span class="n">${k+1}</span>${it?esc(it.t):'<span class="muted">…</span>'}</button>`}).join('')}</div><div class="chips">${items.map(it=>`<button class="chip ${seq.includes(it.k)?'used':''}" data-i="${it.k}">${esc(it.t)}</button>`).join('')}</div>`);
   $$('[data-i]').forEach(b=>b.onclick=()=>{seq.push(+b.dataset.i);buzz();draw()});
   $$('[data-s]').forEach(b=>b.onclick=()=>{const k=+b.dataset.s;if(seq[k]!=null){seq.splice(k,1);draw()}});
   primary('Vérifier',check,{dis:seq.length<items.length})};
  const check=()=>{let ok=true;$$('[data-s]').forEach((b,k)=>{const r=seq[k]===k;if(!r)ok=false;b.classList.remove('filled');b.classList.add(r?'right':'wrong');if(!r)b.insertAdjacentHTML('beforeend',`<span class="small muted" style="margin-left:auto">→ ${esc(x.items[k])}</span>`);b.disabled=true});$$('[data-i]').forEach(b=>b.disabled=true);done(ok,x.why)};
  draw();
 }else if(x.type==='match'){
  const L=shuffle(x.pairs.map((p,k)=>({t:p[0],k}))),R=shuffle(x.pairs.map((p,k)=>({t:p[1],k})));let a=null,errs=0;const paired=new Set();
  const draw=()=>{H(head+`<p class="small muted" style="margin-top:-4px">Touche une notion à gauche, puis sa définition à droite.</p><div class="match"><div class="stack" style="display:flex;flex-direction:column;gap:8px">${L.map(it=>`<button class="chip ${a===it.k?'sel':''} ${paired.has(it.k)?'paired':''}" data-l="${it.k}">${esc(it.t)}</button>`).join('')}</div><div style="display:flex;flex-direction:column;gap:8px">${R.map(it=>`<button class="chip ${paired.has(it.k)?'paired':''}" data-r="${it.k}">${esc(it.t)}</button>`).join('')}</div></div>`);
   $$('[data-l]').forEach(b=>b.onclick=()=>{a=+b.dataset.l;draw()});
   $$('[data-r]').forEach(b=>b.onclick=()=>{if(a==null)return;const k=+b.dataset.r;if(k===a){paired.add(k);a=null;buzz();draw();if(paired.size===L.length)done(errs===0,x.why)}else{errs++;b.classList.add('wrong');setTimeout(()=>b.classList.remove('wrong'),450)}});
   if(paired.size<L.length)primary('Associe toutes les paires',()=>{},{dis:true})};
  draw();
 }
}
function finish(H){
 const L=P.L,first=!isDone(L.id);const gain=first?20+P.xp:Math.round(P.xp/2);
 S.lessons[L.id]={d:day(),s:P.right+'/'+L.quiz.length};
 if(first)L.cards.forEach((c,i)=>{const id=L.id+'c'+i;if(!S.srs[id])S.srs[id]={b:0,due:day(1)}});
 addXP(gain);
 const nx=nextLesson(),st=streak();
 H(`<div class="finish"><div class="medal">${I.check.replace(/width="24" height="24"/,'width="52" height="52"')}</div><div class="title" style="margin-bottom:6px">Leçon terminée</div><p class="sub">${esc(L.t)}</p>
 <div class="xpline"><span class="pill acc" style="height:34px;padding:0 14px;font-size:14px">+${gain} XP</span><span class="pill gold" style="height:34px;padding:0 14px;font-size:14px">${I.flame.replace(/width="24" height="24"/,'width="16" height="16"')} ${st} jour${st>1?'s':''}</span><span class="pill ok" style="height:34px;padding:0 14px;font-size:14px">${P.right}/${L.quiz.length} au quiz</span></div>
 <p class="small muted">${todayXP()>=S.goal?'Objectif du jour atteint. Belle régularité.':'Encore '+(S.goal-todayXP())+' XP pour ton objectif du jour.'}</p></div>`);
 confetti();
 foot(nx?`<button class="btn acc block" id="pN">Leçon suivante →</button><button class="btn ghost block" id="pB" style="margin-top:10px">Revenir plus tard</button>`:`<button class="btn acc block" id="pB">Terminer</button>`);
 $('#pB').onclick=closeLesson;nx&&($('#pN').onclick=()=>{const p=$('#player');p.remove();document.body.style.overflow='';history.replaceState(null,'','#/lesson/'+nx.id);openLesson(nx.id)});
}
function confetti(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const c=document.createElement('canvas');c.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:80';document.body.appendChild(c);const x=c.getContext('2d'),W=c.width=innerWidth,Hh=c.height=innerHeight;
 const cs=getComputedStyle(document.documentElement),cols=['--accent','--ok','--gold'].map(v=>cs.getPropertyValue(v).trim());
 const P=[...Array(90)].map(()=>({x:W/2,y:Hh*.3,vx:(Math.random()-.5)*12,vy:-Math.random()*12-3,s:Math.random()*6+4,c:cols[Math.floor(Math.random()*3)],r:Math.random()*6}));let t=0;
 (function f(){x.clearRect(0,0,W,Hh);P.forEach(p=>{p.vy+=.35;p.x+=p.vx;p.y+=p.vy;p.vx*=.99;p.r+=.15;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore()});if(++t<110)requestAnimationFrame(f);else c.remove()})()}

/* ---------- Routeur ---------- */
function render(){
 const h=location.hash.replace(/^#\/?/,'')||'home',[r,a]=h.split('/');
 if(r==='lesson'){if(!P)openLesson(a);return}
 if(P){const p=$('#player');p&&p.remove();document.body.style.overflow='';P=null}
 if(r!=='exam'&&ex&&!ex.end){clearInterval(exTimer);ex=null}
 if(r!=='review')rv=null;
 const act={home:'home',path:'path',module:'path',review:'review',certs:'certs',cert:'certs',exam:'certs',profile:'profile'}[r]||'home';
 chrome(act);const m=$('#main');
 m.innerHTML=r==='path'?vPath():r==='module'?vModule(a):r==='review'?vReview():r==='certs'?vCerts():r==='cert'?vCert(a):r==='exam'?vExam(a):r==='profile'?vProfile():vHome();
 if(r==='review')bindReview();if(r==='exam')bindExam(a);if(r==='profile')bindProfile();
 if(r==='cert'){const b=$('#setT');b&&(b.onclick=()=>{S.target=a;save();toast('Nouvel objectif enregistré');render()})}
 if(!P)window.scrollTo(0,0);
}
document.addEventListener('keydown',e=>{if(!P)return;if(e.key==='Escape')closeLesson();if(e.key==='Enter'&&!/TEXTAREA|INPUT/.test(e.target.tagName)){const b=$('#pNext')||$('#pN')||$('#pB');if(b&&!b.disabled&&e.target!==b){e.preventDefault();b.click()}}
 const n=parseInt(e.key,10);if(n>=1&&n<=4){const o=$$('.p-in .opt:not([disabled])')[n-1];o&&o.click()}});
window.addEventListener('hashchange',render);
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',applyTheme);
applyTheme();render();
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
