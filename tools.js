'use strict';
// Ferramentas extras da Tabela Periódica Interativa
(function(){
const massNum = e => parseFloat(String(e.m).replace('[','').replace(']','').replace(',','.'));
const supN = n => String(n).replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
const subN = n => String(n).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d]);
const bySymExact = Object.fromEntries(EL.map(e=>[e.s,e]));
const esc = s => String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function acharEl(txt){
  txt=(txt||'').trim(); if(!txt) return null;
  const sym=txt.split(/[\s—-]/)[0];
  return bySymExact[sym] || bySym[txt.toLowerCase()] || EL[(+txt)-1] || EL.find(x=>norm(x.n)===norm(txt)) || EL.find(x=>norm(x.n).startsWith(norm(txt))) || null;
}

// ===================== Renderizador 3D genérico =====================
function render3D(cv, model){
  const ctx=cv.getContext('2d'); let rot={x:-.35,y:.5}, drag=null, raf=null;
  const pts=model.atoms.map(a=>a.p); const cen=[0,1,2].map(i=>pts.reduce((s,p)=>s+p[i],0)/pts.length);
  const R=Math.max(.8,...pts.map(p=>Math.hypot(p[0]-cen[0],p[1]-cen[1],p[2]-cen[2])+ (model.pad||.6)));
  const down=ev=>{ drag={x:ev.clientX,y:ev.clientY}; cv.setPointerCapture(ev.pointerId); };
  const move=ev=>{ if(!drag)return; rot.y+=(ev.clientX-drag.x)*.01; rot.x=Math.max(-1.5,Math.min(1.5,rot.x+(ev.clientY-drag.y)*.01)); drag={x:ev.clientX,y:ev.clientY}; };
  const up=()=>drag=null;
  cv.addEventListener('pointerdown',down); cv.addEventListener('pointermove',move); cv.addEventListener('pointerup',up); cv.addEventListener('pointercancel',up);
  const draw=()=>{
    const dpr=devicePixelRatio||1, W=cv.clientWidth, H=cv.clientHeight; if(!W){ raf=requestAnimationFrame(draw); return; }
    if(cv.width!==W*dpr||cv.height!==H*dpr){cv.width=W*dpr;cv.height=H*dpr;}
    ctx.setTransform(dpr,0,0,dpr,0,0); ctx.clearRect(0,0,W,H);
    if(!drag) rot.y+=.006;
    const S=Math.min(W,H)*.42/R, cx=W/2, cy=H/2, cyR=Math.cos(rot.y), syR=Math.sin(rot.y), cxR=Math.cos(rot.x), sxR=Math.sin(rot.x);
    const P=model.atoms.map(a=>{ let x=a.p[0]-cen[0],y=a.p[1]-cen[1],z=a.p[2]-cen[2]; let X=x*cyR+z*syR, Z=-x*syR+z*cyR; let Y=y*cxR-Z*sxR; Z=y*sxR+Z*cxR; const f=4*R/(4*R+Z); return [cx+X*S*f,cy-Y*S*f,Z,f]; });
    const items=[];
    (model.bonds||[]).forEach(([i,j,o=1])=>items.push({z:(P[i][2]+P[j][2])/2+.01,f:()=>{
      const a=P[i],b=P[j],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,w=Math.max(2,S*.08);
      ctx.strokeStyle=getComputedStyle(cv).getPropertyValue('--bond')||'#cfd6e4'; ctx.lineCap='round';
      for(let k=0;k<o;k++){ const off=(k-(o-1)/2)*w*1.5; ctx.lineWidth=o>1?w*.7:w; ctx.beginPath(); ctx.moveTo(a[0]+nx*off,a[1]+ny*off); ctx.lineTo(b[0]+nx*off,b[1]+ny*off); ctx.stroke(); }
    }}));
    model.atoms.forEach((a,i)=>items.push({z:P[i][2],f:()=>{
      const p=P[i], r=(a.r||.35)*S*p[3]; const g=ctx.createRadialGradient(p[0]-r*.35,p[1]-r*.35,r*.1,p[0],p[1],r);
      g.addColorStop(0,'#fff'); g.addColorStop(.3,a.c); g.addColorStop(1,shade(a.c,-.55));
      ctx.fillStyle=g; ctx.beginPath(); ctx.arc(p[0],p[1],r,0,Math.PI*2); ctx.fill();
      if(a.l && r>11){ ctx.fillStyle=a.dark?'#fff':'rgba(0,0,0,.7)'; ctx.font=`600 ${Math.max(10,r*.62)}px Inter,system-ui`; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(a.l,p[0],p[1]+1); }
    }}));
    items.sort((p,q)=>q.z-p.z).forEach(it=>it.f());
    raf=requestAnimationFrame(draw);
  };
  raf=requestAnimationFrame(draw);
  return ()=>{ cancelAnimationFrame(raf); cv.removeEventListener('pointerdown',down); cv.removeEventListener('pointermove',move); };
}

// ===================== Íons comuns (na ficha) =====================
const COMMON={1:[1,-1],3:[1],4:[2],5:[3],6:[4,-4],7:[-3,5],8:[-2],9:[-1],11:[1],12:[2],13:[3],14:[4],15:[-3,5],16:[-2,6],17:[-1],19:[1],20:[2],21:[3],22:[4,2],23:[5,3],24:[3,6],25:[2,7],26:[2,3],27:[2,3],28:[2],29:[1,2],30:[2],31:[3],32:[4],33:[-3,5],34:[-2],35:[-1],37:[1],38:[2],39:[3],40:[4],47:[1],48:[2],49:[3],50:[2,4],51:[3,5],52:[-2],53:[-1],55:[1],56:[2],57:[3],58:[3,4],63:[2,3],78:[2,4],79:[1,3],80:[1,2],81:[1],82:[2,4],83:[3],87:[1],88:[2],90:[4],92:[4,6]};
function ionConfig(Z,q){
  let map=Object.fromEntries(config(Z));
  if(q>0){ for(let k=0;k<q;k++){ const keys=Object.keys(map).filter(o=>map[o]>0).sort((a,b)=>(b[0]-a[0])||('spdf'.indexOf(b[1])-'spdf'.indexOf(a[1]))); if(!keys.length) break; map[keys[0]]--; } }
  else if(q<0){ map=Object.fromEntries(madelung(Z-q)); }
  return Object.entries(map).filter(([,k])=>k>0);
}
function fmtIon(cfg){
  const g=geoSort(cfg); const tot=g.reduce((s,[,k])=>s+k,0);
  const ng=[...NOBLES].reverse().find(([nz])=>{ if(nz>tot) return false; const core=Object.fromEntries(config(nz)); return Object.entries(core).every(([o,k])=>g.find(x=>x[0]===o&&x[1]===k)); });
  if(!ng) return {txt:fmt(g,false)||'sem elétrons (próton isolado)',iso:null,tot};
  const core=Object.fromEntries(config(ng[0])); const rest=g.filter(([o,k])=>core[o]!==k);
  return {txt:`[${ng[1]}]${rest.length?' '+fmt(rest,false):''}`,iso:rest.length?null:ng[1],tot};
}
window.fichaExtra=function(e){
  const box=$('ions'); if(!box) return;
  const ox=(window.OX||{})[e.Z]||'';
  let qs=COMMON[e.Z];
  if(!qs){ const l=ox.split(',').map(Number).filter(x=>x&&!isNaN(x)); const pos=l.filter(x=>x>0); qs=pos.length?[pos[0]]:(l.length?[l[0]]:[]); }
  if(e.st==='mono' && e.s!=='Xe' && e.s!=='Kr') qs=[];
  const rows=qs.map(q=>{ const c=ionConfig(e.Z,q), f=fmtIon(c); const sgn=q>0?'⁺':'⁻', mag=Math.abs(q)===1?'':supN(Math.abs(q));
    return `<tr><td><b>${e.s}${mag}${sgn}</b></td><td class="mono">${f.txt}</td><td class="muted">${q>0?`perde ${q}`:`ganha ${-q}`} e⁻ · ${f.tot} e⁻${f.iso?` · isoeletrônico do ${f.iso}`:''}</td></tr>`; }).join('');
  box.innerHTML = (rows?`<table class="isot"><tr><th>Íon</th><th>Configuração</th><th></th></tr>${rows}</table>`:`<div class="muted">Este elemento praticamente não forma íons em condições comuns.</div>`)+
    (ox?`<div class="lbl" style="margin-top:8px">Estados de oxidação conhecidos: ${ox.split(',').map(x=>(+x>0?'+':'')+x).join(', ')}</div>`:'')+
    `<div class="muted small" style="margin-top:6px">Nos cátions de metais de transição, os elétrons saem primeiro da camada mais externa (ex.: o 4s antes do 3d).</div>`;
};

// ===================== Elemento do dia =====================
window.elementoDoDia=function(){
  const d=new Date(); const dia=Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()))/864e5);
  const ord=EL.filter(e=>e.Z<=103).map(e=>e.Z); let s=20241; for(let i=ord.length-1;i>0;i--){ s=(s*16807)%2147483647; const j=s%(i+1); [ord[i],ord[j]]=[ord[j],ord[i]]; }
  return EL[ord[dia%ord.length]-1];
};

// ===================== Painel de ferramentas =====================
const TOOLS=[
  ['comparar','Comparar elementos','columns','Propriedades lado a lado'],
  ['graficos','Gráficos de tendências','chart','Periodicidade em função de Z'],
  ['chama','Teste de chama','flame','Cores e linhas espectrais'],
  ['hidrogenio','Átomo de hidrogênio','atom','Níveis de energia e transições'],
  ['ligacao','Energia de ligação nuclear','nucleus','Fusão, fissão e o pico do ferro'],
  ['decaimento','Decaimento radioativo','radio','Séries radioativas e meia-vida'],
  ['moleculas','Montar moléculas','molecule','Fórmula, geometria e polaridade'],
  ['massa','Massa molar','calc','Calculadora de fórmulas'],
  ['balancear','Balancear equações','scale','Conservação dos átomos'],
  ['esteq','Estequiometria','flask','Massa, mol e reagente limitante'],
  ['ligacoes','Tipos de ligação','link','Iônica, covalente ou metálica'],
  ['fotoeletrico','Efeito fotoelétrico','zap','Fótons arrancando elétrons'],
  ['bohr','Modelo de Bohr animado','orbit','Saltos do elétron e espectro'],
  ['entalpia','Entalpia de reação','thermo','Lei de Hess e energia de ligação'],
  ['enem','Questões estilo Enem','clipboard','Questões originais comentadas'],
  ['experimentos','Experimentos','beaker','Roteiros por conteúdo, com segurança'],
  ['desafio','Desafio de 60 segundos','timer','Quantos você acerta?'],
  ['atividade','Atividade para imprimir','print','Tabela para completar'],
  ['qr','QR code para a turma','qr','Abra o site no celular'],
  ['quiz','Quiz','help','Perguntas com explicação']
];
const GRUPOS=[['Física',['fotoeletrico','bohr','hidrogenio','ligacao','decaimento','chama','graficos']],['Química',['comparar','moleculas','ligacoes','massa','balancear','esteq','entalpia']],['Sala de aula',['experimentos','enem','desafio','quiz','atividade','qr']]];
const tov=$('tov'); let stopTool=null, toolAtual=null;
function abrirFerramentas(nome){
  if(ov.classList.contains('open')) fechar();
  if($('qov').classList.contains('open')) fecharQuiz();
  tov.classList.add('open'); document.body.style.overflow='hidden';
  $('tlNav').innerHTML=`<button data-t="inicio">${ic('grid')}<span><b>Todas as ferramentas</b></span></button>`+
    GRUPOS.map(([g,ks])=>`<div class="tl-group">${g}</div>`+ks.map(k=>{ const [,t,i,d]=TOOLS.find(x=>x[0]===k); return `<button data-t="${k}">${ic(i)}<span><b>${t}</b><small>${d}</small></span></button>`; }).join('')).join('');
  $('tlNav').querySelectorAll('button').forEach(b=>b.onclick=()=>mostrar(b.dataset.t));
  mostrar(TOOLS.some(t=>t[0]===nome)?nome:'inicio');
}
function fecharFerramentas(){ fecharSeletor(); if(stopTool) stopTool(); stopTool=null; tov.classList.remove('open'); document.body.style.overflow=''; if(location.hash.startsWith('#ferramentas')) history.replaceState(null,'',location.pathname); }
function mostrar(k){
  if(k==='quiz'){ fecharFerramentas(); abrirQuiz(); return; }
  fecharSeletor(); if(stopTool) stopTool(); stopTool=null; toolAtual=k;
  $('tlNav').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.t===k));
  const B=$('tlBody');
  if(k==='inicio'){ B.innerHTML=`<h2 class="tl-title">${ic('grid')} Ferramentas</h2>`+GRUPOS.map(([g,ks])=>`<h3>${g}</h3><div class="tl-cards">${ks.map(x=>{ const [,tt,i,d]=TOOLS.find(y=>y[0]===x); return `<button class="tl-card" data-t="${x}">${ic(i)}<span><b>${tt}</b><small>${d}</small></span></button>`; }).join('')}</div>`).join('');
    B.querySelectorAll('.tl-card').forEach(b=>b.onclick=()=>mostrar(b.dataset.t)); B.scrollTop=0; history.replaceState(null,'','#ferramentas'); return; }
  const T=TOOLS.find(t=>t[0]===k);
  B.innerHTML=`<h2 class="tl-title">${ic(T[2])} ${T[1]}</h2><div id="tlc"></div>`; B.scrollTop=0;
  history.replaceState(null,'','#ferramentas/'+k);
  stopTool = (IMPL[k]||(()=>{}))($('tlc')) || null;
  ligarSeletores($('tlc'));
}

// ---------- Seletor de elementos pela tabela ----------
let pkPop=null, pkFechar=null;
function fecharSeletor(){ if(pkPop){ pkPop.remove(); pkPop=null; } if(pkFechar){ document.removeEventListener('pointerdown',pkFechar,true); document.removeEventListener('keydown',pkFechar,true); pkFechar=null; } }
function abrirSeletor(alvo, modo){
  fecharSeletor();
  const atualEl=modo==='el'?acharEl(alvo.value):null;
  const p=document.createElement('div'); p.className='pkpop'; p.setAttribute('role','dialog');
  p.innerHTML=`<div class="pk-top"><span>${modo==='el'?'Escolha um elemento':'Toque nos elementos para inserir na fórmula'}</span><button class="pk-x" aria-label="Fechar">${ic('x')}</button></div>
    <div class="pk-grid">${EL.map(e=>{ const [c,r]=pos(e.Z); return `<button data-z="${e.Z}" title="${e.n}" class="${atualEl===e?'on':''}" style="grid-column:${c};grid-row:${r};--c:var(${CATS[e.c][1]})"><i>${e.Z}</i>${e.s}</button>`; }).join('')}<div class="pk-gap" style="grid-row:8"></div></div>`;
  document.body.appendChild(p); pkPop=p;
  // posição: abaixo do campo (ou acima, se não couber); no celular, folha fixa no rodapé
  if(innerWidth>760){ const r=alvo.getBoundingClientRect(), w=Math.min(640,innerWidth-24); p.style.width=w+'px';
    const h=p.offsetHeight; let top=r.bottom+6; if(top+h>innerHeight-8) top=Math.max(8,r.top-h-6);
    p.style.left=Math.max(12,Math.min(r.left,innerWidth-w-12))+'px'; p.style.top=top+'px'; }
  else p.classList.add('pk-mob');
  p.querySelector('.pk-x').onclick=fecharSeletor;
  p.querySelectorAll('.pk-grid button').forEach(b=>b.onclick=()=>{ const e=EL[b.dataset.z-1];
    if(modo==='el'){ alvo.value=`${e.s} — ${e.n}`; fecharSeletor(); }
    else { const i=alvo.selectionStart??alvo.value.length, j=alvo.selectionEnd??i; alvo.value=alvo.value.slice(0,i)+e.s+alvo.value.slice(j); const k=i+e.s.length; if(innerWidth>760) alvo.focus(); alvo.setSelectionRange(k,k); }
    alvo.dispatchEvent(new Event('input',{bubbles:true})); alvo.dispatchEvent(new Event('change',{bubbles:true})); });
  pkFechar=ev=>{ if(ev.type==='keydown'){ if(ev.key==='Escape'){ ev.stopPropagation(); fecharSeletor(); } else if(modo==='el' && ev.target===alvo) fecharSeletor(); return; }
    if(!p.contains(ev.target) && ev.target!==alvo && !(alvo._pkBtn&&alvo._pkBtn.contains(ev.target))) fecharSeletor(); };
  setTimeout(()=>{ document.addEventListener('pointerdown',pkFechar,true); document.addEventListener('keydown',pkFechar,true); },0);
}
function ligarSeletores(R){
  if(!R) return;
  R.querySelectorAll('.cmpIn,#lgA,#lgB,#qrE').forEach(i=>{ i.classList.add('pk-in'); i.title='Clique para escolher na tabela ou digite';
    i.addEventListener('click',()=>{ if(pkPop) return; abrirSeletor(i,'el'); }); });
  R.querySelectorAll('#mmIn,#bqIn,#stIn,#ehIn').forEach(i=>{ if(i._pkBtn) return;
    const b=document.createElement('button'); b.type='button'; b.className='btn pk-btn'; b.innerHTML=`${ic('grid')} Tabela`; b.title='Inserir elementos clicando na tabela';
    i.insertAdjacentElement('afterend',b); i._pkBtn=b;
    b.onclick=()=>{ if(pkPop){ fecharSeletor(); return; } i.focus(); abrirSeletor(i,'f'); }; });
}
window.abrirFerramentas=abrirFerramentas;
$('toolsBtn').onclick=()=>abrirFerramentas(toolAtual);
$('expBtn').onclick=()=>abrirFerramentas('experimentos');
$('bbTools').onclick=()=>{ document.body.classList.remove('sheet-open'); abrirFerramentas(toolAtual); };
$('tfechar').onclick=fecharFerramentas;
tov.onclick=ev=>{ if(ev.target===tov) fecharFerramentas(); };
document.addEventListener('keydown',ev=>{ if(ev.key==='Escape' && tov.classList.contains('open')) fecharFerramentas(); });
const verEl=Z=>{ fecharFerramentas(); abrir(Z); };

const IMPL={};

// ---------- 1. Comparar ----------
IMPL.comparar=function(B){
  const ini = atual ? [atual, EL[atual.Z] , EL[atual.Z+1]].filter(Boolean) : [EL[10],EL[18],EL[36]];
  B.innerHTML=`<p class="muted">Escolha até três elementos: clique no campo e toque na tabela, ou digite o nome, símbolo ou número atômico.</p>
    <div class="cmp-pick">${[0,1,2].map(i=>`<input list="dlEl" class="cmpIn" value="${ini[i]?ini[i].s+' — '+ini[i].n:''}" placeholder="Elemento ${i+1}" aria-label="Elemento ${i+1}">`).join('')}</div>
    <datalist id="dlEl">${EL.map(e=>`<option value="${e.s} — ${e.n}">`).join('')}</datalist><div id="cmpOut"></div>`;
  const ROWS=[
    ['Número atômico',e=>e.Z,v=>v],['Massa atômica (u)',e=>massNum(e),v=>fmtN(v,3)],['Raio atômico (pm)',e=>e.X.r,v=>fmtN(v,0)],
    ['Eletronegatividade',e=>enNum(e),v=>fmtN(v,2)],['1ª energia de ionização (kJ/mol)',e=>e.X.ie,v=>fmtN(v,1)],
    ['Afinidade eletrônica (kJ/mol)',e=>e.X.ea,v=>fmtN(v,1)],['Densidade (g/cm³)',e=>dens(e),v=>v<.01?fmtN(v,5):fmtN(v,3)],
    ['Ponto de fusão (°C)',e=>e.X.mp,v=>fmtN(v,1)],['Ponto de ebulição (°C)',e=>e.X.bp,v=>fmtN(v,1)]];
  const draw=()=>{
    const els=[...B.querySelectorAll('.cmpIn')].map(i=>acharEl(i.value)).filter(Boolean);
    if(!els.length){ $('cmpOut').innerHTML='<p class="muted">Nenhum elemento encontrado.</p>'; return; }
    const head=`<tr><th></th>${els.map(e=>`<th><button class="cmp-tile" style="--c:var(${CATS[e.c][1]})" data-z="${e.Z}"><span>${e.Z}</span><b>${e.s}</b><span>${e.n}</span></button></th>`).join('')}</tr>`;
    const txt=[['Categoria',e=>CATS[e.c][0]],['Estado a 25 °C',e=>STATES[e.state][0]],['Configuração',e=>`<span class="mono">${nobleCfg(e.Z).txt}</span>`],['Forma estável',e=>`${e.formula} — ${STRUCT[e.st].name.toLowerCase()}`],['Descoberta',e=>e.X.yr||'Antiguidade']]
      .map(([l,f])=>`<tr><td class="muted">${l}</td>${els.map(e=>`<td>${f(e)}</td>`).join('')}</tr>`).join('');
    const num=ROWS.map(([l,f,fm])=>{ const vs=els.map(f); const ok=vs.filter(v=>v!=null&&!isNaN(v)); const mx=Math.max(...ok.map(Math.abs),1e-9);
      return `<tr><td class="muted">${l}</td>${vs.map(v=>`<td>${v==null||isNaN(v)?'—':`<div class="cmp-v">${fm(v)}</div><div class="cmp-bar"><i style="width:${Math.max(2,Math.abs(v)/mx*100)}%"></i></div>`}</td>`).join('')}</tr>`; }).join('');
    $('cmpOut').innerHTML=`<div class="tblwrap"><table class="cmp">${head}${txt}${num}</table></div>`;
    $('cmpOut').querySelectorAll('.cmp-tile').forEach(b=>b.onclick=()=>verEl(+b.dataset.z));
  };
  B.querySelectorAll('.cmpIn').forEach(i=>{ i.oninput=draw; i.onfocus=()=>i.select(); });
  draw();
};

// ---------- 2. Gráficos ----------
IMPL.graficos=function(B){
  B.innerHTML=`<div class="row" style="margin-top:0"><label class="sel">Propriedade <select id="gProp">
    <option value="ie">1ª energia de ionização</option><option value="r">Raio atômico</option><option value="en">Eletronegatividade</option><option value="d">Densidade</option><option value="mp">Ponto de fusão</option><option value="bp">Ponto de ebulição</option></select></label>
    <label class="sel">Até <select id="gMax"><option value="20">Z = 20</option><option value="36">Z = 36</option><option value="56" selected>Z = 56</option><option value="86">Z = 86</option><option value="103">Z = 103</option></select></label></div>
    <div class="chartbox"><canvas id="gCv"></canvas><div class="tip" id="gTip" hidden></div></div>
    <p class="muted small">Os picos e vales se repetem a cada período: é a periodicidade que dá nome à tabela. Gases nobres (◆) e metais alcalinos (●) estão marcados. Toque em um ponto para abrir o elemento.</p>`;
  const cv=$('gCv'), ctx=cv.getContext('2d'); let pts=[];
  const draw=()=>{
    const k=$('gProp').value, max=+$('gMax').value, T=TR[k];
    const dpr=devicePixelRatio||1, W=cv.clientWidth, H=cv.clientHeight; cv.width=W*dpr; cv.height=H*dpr; ctx.setTransform(dpr,0,0,dpr,0,0); ctx.clearRect(0,0,W,H);
    const data=EL.filter(e=>e.Z<=max).map(e=>[e,T.get(e)]).filter(([,v])=>v!=null&&!isNaN(v));
    const L=52,R=14,Tp=16,Bt=34; const vs=data.map(d=>d[1]); const lg=!!T.log; const tf=v=>lg?Math.log10(v):v;
    let lo=Math.min(...vs.map(tf)), hi=Math.max(...vs.map(tf)); const pad=(hi-lo)*.08; lo-=pad; hi+=pad;
    const X=z=>L+(z-1)/(max-1)*(W-L-R), Y=v=>Tp+(1-(tf(v)-lo)/(hi-lo))*(H-Tp-Bt);
    const css=getComputedStyle(document.documentElement), line=css.getPropertyValue('--line'), mut=css.getPropertyValue('--mut'), acc=css.getPropertyValue('--accent');
    ctx.strokeStyle=line; ctx.lineWidth=1; ctx.fillStyle=mut; ctx.font='11px Inter,system-ui';
    for(let i=0;i<=4;i++){ const y=Tp+i*(H-Tp-Bt)/4; ctx.beginPath(); ctx.moveTo(L,y); ctx.lineTo(W-R,y); ctx.stroke(); const v=hi-(hi-lo)*i/4; ctx.textAlign='right'; ctx.fillText(lg?fmtN(10**v,3):fmtN(v,v<10?2:0),L-6,y+4); }
    [2,10,18,36,54,86].filter(z=>z<=max).forEach(z=>{ ctx.setLineDash([3,4]); ctx.beginPath(); ctx.moveTo(X(z),Tp); ctx.lineTo(X(z),H-Bt); ctx.stroke(); ctx.setLineDash([]); });
    ctx.textAlign='center'; for(let z=10;z<=max;z+=10) ctx.fillText(z,X(z),H-Bt+16); ctx.fillText('Z (número atômico)',(L+W)/2,H-4);
    ctx.save(); ctx.translate(12,(Tp+H-Bt)/2); ctx.rotate(-Math.PI/2); ctx.fillText(T.u,0,0); ctx.restore();
    ctx.strokeStyle=acc; ctx.lineWidth=2; ctx.beginPath(); data.forEach(([e,v],i)=>{ const x=X(e.Z),y=Y(v); i?ctx.lineTo(x,y):ctx.moveTo(x,y); }); ctx.stroke();
    pts=data.map(([e,v])=>{ const x=X(e.Z),y=Y(v); const c=cssVar(CATS[e.c][1]); ctx.fillStyle=c;
      if(e.c==='gn'){ ctx.beginPath(); ctx.moveTo(x,y-6); ctx.lineTo(x+6,y); ctx.lineTo(x,y+6); ctx.lineTo(x-6,y); ctx.fill(); ctx.fillStyle=css.getPropertyValue('--txt'); ctx.fillText(e.s,x,y-10); }
      else if(e.c==='am'){ ctx.beginPath(); ctx.arc(x,y,5,0,7); ctx.fill(); ctx.fillStyle=css.getPropertyValue('--txt'); ctx.fillText(e.s,x,y+17); }
      else { ctx.beginPath(); ctx.arc(x,y,2.6,0,7); ctx.fill(); }
      return {e,v,x,y}; });
  };
  const tip=$('gTip');
  const near=ev=>{ const r=cv.getBoundingClientRect(), x=ev.clientX-r.left; let best=null,d=1e9; pts.forEach(p=>{ const dd=Math.abs(p.x-x); if(dd<d){d=dd;best=p;} }); return best; };
  cv.onpointermove=ev=>{ const p=near(ev); if(!p) return; const T=TR[$('gProp').value]; tip.hidden=false; tip.style.left=Math.min(p.x+10,cv.clientWidth-150)+'px'; tip.style.top=Math.max(0,p.y-40)+'px'; tip.innerHTML=`<b>${p.e.s}</b> ${p.e.n} (Z=${p.e.Z})<br>${T.f(p.v)} ${T.u.split(' (')[0]}`; };
  cv.onpointerleave=()=>tip.hidden=true;
  cv.onclick=ev=>{ const p=near(ev); if(p) verEl(p.e.Z); };
  $('gProp').onchange=draw; $('gMax').onchange=draw;
  const ro=new ResizeObserver(draw); ro.observe(cv); draw();
  return ()=>ro.disconnect();
};

// ---------- 3. Teste de chama ----------
const FLAME={Li:['#e0243a','vermelho-carmim'],Na:['#ffb000','amarelo-alaranjado intenso'],K:['#b48cff','lilás'],Rb:['#d6336c','vermelho-violeta'],Cs:['#7b6cff','azul-violeta'],
  Ca:['#ff6a1f','vermelho-alaranjado'],Sr:['#ff1744','vermelho intenso'],Ba:['#a8e05f','verde-claro (verde-maçã)'],Ra:['#ff3355','vermelho-carmim'],Cu:['#1fd1a5','verde-azulado'],
  B:['#4cdd6b','verde vivo'],Tl:['#5ef05e','verde puro'],In:['#5b4dff','anil'],Pb:['#c8d6ff','azul-pálido'],As:['#b7cdff','azul-pálido'],Se:['#7fbfff','azul-celeste'],Fe:['#ffb347','dourado'],Mo:['#d4f08a','verde-amarelado']};
IMPL.chama=function(B){
  const ks=Object.keys(FLAME);
  B.innerHTML=`<p class="muted">Toque em um elemento para levá-lo à chama do bico de Bunsen.</p>
    <div class="chips-el">${ks.map(s=>`<button data-s="${s}" style="--c:${FLAME[s][0]}">${s}</button>`).join('')}</div>
    <div class="flamewrap"><canvas id="fCv"></canvas><div><div class="formula" id="fNome"></div><div class="muted" id="fTxt"></div>
    <div class="lbl" style="margin-top:12px">O que o espectroscópio mostra</div><canvas id="fSp" height="70"></canvas><div class="muted small" id="fSpN"></div></div></div>
    <p class="muted small">A chama excita os elétrons; ao voltarem aos níveis mais baixos eles emitem luz em comprimentos de onda bem definidos (ΔE = h·f). A cor que vemos é a mistura dessas linhas. O lilás do potássio costuma ser encoberto pelo amarelo do sódio, por isso se usa um vidro de cobalto azul.</p>`;
  const cv=$('fCv'), ctx=cv.getContext('2d'); let cor=null, parts=[], raf=null;
  const sel=s=>{ cor=s?FLAME[s][0]:null; B.querySelectorAll('.chips-el button').forEach(b=>b.classList.toggle('on',b.dataset.s===s));
    const e=bySymExact[s]; $('fNome').textContent=`${e.n} (${s})`; $('fTxt').innerHTML=`Cor da chama: <b>${FLAME[s][1]}</b>.`;
    const sp=(window.SPEC||{})[s]; const c2=$('fSp'), x2=c2.getContext('2d'); const dpr=devicePixelRatio||1, W=c2.clientWidth||300, H=70; c2.width=W*dpr; c2.height=H*dpr; x2.setTransform(dpr,0,0,dpr,0,0);
    x2.fillStyle='#05060a'; x2.fillRect(0,0,W,H); const xx=w=>(w-380)/420*W;
    if(sp){ sp.l.forEach(([w,r])=>{ const c=wl2rgb(w); x2.globalAlpha=.25+.75*Math.sqrt(r); x2.shadowColor=c; x2.shadowBlur=6; x2.fillStyle=c; const lw=1.2+2*r; x2.fillRect(xx(w)-lw/2,4,lw,H-8); }); x2.globalAlpha=1; x2.shadowBlur=0; $('fSpN').textContent='Linhas do NIST; o brilho indica a intensidade relativa.'; }
    else $('fSpN').textContent='Espectro não disponível para este elemento.';
  };
  B.querySelectorAll('.chips-el button').forEach(b=>b.onclick=()=>sel(b.dataset.s));
  const loop=()=>{
    const dpr=devicePixelRatio||1, W=cv.clientWidth, H=cv.clientHeight; if(W){ if(cv.width!==W*dpr){cv.width=W*dpr;cv.height=H*dpr;} ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.fillStyle='#07080d'; ctx.fillRect(0,0,W,H); const bx=W/2, by=H-60;
    ctx.fillStyle='#5a5f6e'; ctx.fillRect(bx-14,by,28,60); ctx.fillStyle='#3d414c'; ctx.fillRect(bx-22,H-10,44,10);
    for(let i=0;i<(cor?6:3);i++) parts.push({x:bx+(Math.random()-.5)*14,y:by,vx:(Math.random()-.5)*.6,vy:-1.5-Math.random()*2.2,l:1,s:6+Math.random()*10,blue:Math.random()<(cor?.25:1)});
    ctx.globalCompositeOperation='lighter';
    parts.forEach(p=>{ p.x+=p.vx+(bx-p.x)*.012; p.y+=p.vy; p.l-=.016; p.s*=.992;
      const c=p.blue?'#3d6bff':cor; const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.s*2); g.addColorStop(0,c); g.addColorStop(1,'transparent');
      ctx.globalAlpha=Math.max(0,p.l)*.5; ctx.fillStyle=g; ctx.beginPath(); ctx.arc(p.x,p.y,p.s*2,0,7); ctx.fill(); });
    ctx.globalAlpha=1; ctx.globalCompositeOperation='source-over'; parts=parts.filter(p=>p.l>0); }
    raf=requestAnimationFrame(loop);
  };
  sel('Na'); loop();
  return ()=>cancelAnimationFrame(raf);
};

// ---------- 4. Hidrogênio ----------
IMPL.hidrogenio=function(B){
  B.innerHTML=`<div class="hwrap"><svg id="hSvg" viewBox="0 0 360 420" role="img" aria-label="Níveis de energia do hidrogênio"></svg>
    <div><div class="row" style="margin-top:0"><label class="sel">De n = <select id="hI">${[2,3,4,5,6,7].map(n=>`<option ${n===3?'selected':''}>${n}</option>`).join('')}</select></label>
    <label class="sel">para n = <select id="hF">${[1,2,3,4,5,6].map(n=>`<option ${n===2?'selected':''}>${n}</option>`).join('')}</select></label></div>
    <div class="row"><button class="btn small" data-s="1">Série de Lyman</button><button class="btn small" data-s="2">Série de Balmer</button><button class="btn small" data-s="3">Série de Paschen</button></div>
    <div id="hOut" class="hout"></div>
    <p class="muted small">Eₙ = −13,6 eV / n² (comprimentos de onda no vácuo). Quando o elétron desce de um nível mais alto para um mais baixo, emite um fóton com ΔE = h·f = h·c/λ. A série de Balmer (n → 2) é a única com linhas visíveis. Escala de energia do desenho não é linear.</p></div></div>`;
  const E=n=>-13.5984/(n*n); const y=n=>375-335*(1-1/Math.sqrt(n));
  const svg=$('hSvg'); let serie=null;
  const draw=()=>{
    const ni=+$('hI').value, nf=+$('hF').value;
    let h=''; for(let n=1;n<=7;n++){ h+=`<line x1="40" x2="250" y1="${y(n)}" y2="${y(n)}" stroke="var(--mut)" stroke-width="${n===1?2:1.2}"/><text x="258" y="${y(n)+4}" font-size="12" fill="var(--txt)">n=${n}</text><text x="300" y="${y(n)+4}" font-size="11" fill="var(--mut)">${fmtN(E(n),2)} eV</text>`; }
    h+=`<line x1="40" x2="250" y1="40" y2="40" stroke="var(--mut)" stroke-dasharray="4 4"/><text x="258" y="44" font-size="11" fill="var(--mut)">n=∞ (0 eV)</text><text x="40" y="24" font-size="11" fill="var(--mut)">energia ↑ (escala não linear)</text>`;
    const arrows=[]; if(serie) for(let a=serie+1;a<=7;a++) arrows.push([a,serie]); else if(ni>nf) arrows.push([ni,nf]);
    arrows.forEach(([a,b],i)=>{ const lam=1239.84198/(E(a)-E(b)); const c=lam>=380&&lam<=780?wl2rgb(lam):'var(--mut)'; const x=60+i*28;
      h+=`<line x1="${x}" x2="${x}" y1="${y(a)}" y2="${y(b)-8}" stroke="${c}" stroke-width="3"/><path d="M${x-6} ${y(b)-10} L${x} ${y(b)} L${x+6} ${y(b)-10}z" fill="${c}"/>`; });
    h+=`<circle cx="${60}" cy="${y(serie?serie+1:ni)}" r="6" fill="var(--electron)"/>`;
    svg.innerHTML=h;
    const out=$('hOut');
    if(serie){ out.innerHTML=`<table class="isot"><tr><th>Transição</th><th>λ (nm)</th><th>Região</th></tr>${arrows.map(([a,b])=>{ const l=1239.84198/(E(a)-E(b)); return `<tr><td>${a} → ${b}</td><td>${fmtN(l,1)}</td><td>${reg(l)}</td></tr>`; }).join('')}</table>`; return; }
    if(ni<=nf){ out.innerHTML='<p class="note">O nível inicial precisa ser maior que o final para haver emissão.</p>'; return; }
    const dE=E(ni)-E(nf), lam=1239.84198/dE, f=dE*1.602176634e-19/6.62607015e-34;
    out.innerHTML=`<div class="hres"><div class="swatch" style="background:${lam>=380&&lam<=780?wl2rgb(lam):'repeating-linear-gradient(45deg,var(--panel2),var(--panel2) 6px,var(--line) 6px,var(--line) 12px)'}"></div>
      <dl class="props"><dt>Energia do fóton</dt><dd>${fmtN(dE,3)} eV</dd><dt>Frequência</dt><dd>${(f/1e14).toLocaleString('pt-BR',{maximumFractionDigits:3})} × 10¹⁴ Hz</dd><dt>Comprimento de onda</dt><dd>${fmtN(lam,1)} nm</dd><dt>Região</dt><dd>${reg(lam)}</dd><dt>Série</dt><dd>${['Lyman','Balmer','Paschen','Brackett','Pfund','Humphreys'][nf-1]}</dd></dl></div>`;
  };
  const reg=l=>l<380?'ultravioleta':l<=780?'visível':'infravermelho';
  $('hI').onchange=$('hF').onchange=()=>{ serie=null; draw(); };
  B.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{ serie=+b.dataset.s; draw(); });
  draw();
};

// ---------- 5. Energia de ligação ----------
IMPL.ligacao=function(B){
  B.innerHTML=`<div class="chartbox"><canvas id="bCv"></canvas><div class="tip" id="bTip" hidden></div></div>
    <p class="muted small">Energia de ligação por núcleon dos isótopos naturais, calculada a partir das massas atômicas (NIST): B = (Z·m<sub>H</sub> + N·m<sub>n</sub> − M)·c². Quanto mais alto, mais estável o núcleo. Unir núcleos leves (fusão) ou partir núcleos pesados (fissão) aproxima os produtos do pico, perto do Fe-56 e do Ni-62, e libera energia.</p>`;
  const cv=$('bCv'), ctx=cv.getContext('2d'); let pts=[];
  const LAB={'1,2':'²H','2,4':'⁴He','3,6':'⁶Li','6,12':'¹²C','8,16':'¹⁶O','26,56':'⁵⁶Fe','28,62':'⁶²Ni','50,120':'¹²⁰Sn','82,208':'²⁰⁸Pb','92,235':'²³⁵U','92,238':'²³⁸U'};
  const draw=()=>{
    const dpr=devicePixelRatio||1, W=cv.clientWidth, H=cv.clientHeight; cv.width=W*dpr; cv.height=H*dpr; ctx.setTransform(dpr,0,0,dpr,0,0); ctx.clearRect(0,0,W,H);
    const css=getComputedStyle(document.documentElement), mut=css.getPropertyValue('--mut'), line=css.getPropertyValue('--line'), txt=css.getPropertyValue('--txt');
    const L=46,R=14,T=16,Bt=34, X=a=>L+a/240*(W-L-R), Y=v=>T+(1-(v-0)/9.2)*(H-T-Bt);
    ctx.fillStyle='rgba(255,146,43,.08)'; ctx.fillRect(X(0),T,X(56)-X(0),H-T-Bt); ctx.fillStyle='rgba(76,110,245,.08)'; ctx.fillRect(X(56),T,X(240)-X(56),H-T-Bt);
    ctx.font='12px Inter,system-ui'; ctx.fillStyle=mut; ctx.textAlign='left'; ctx.fillText('← fusão libera energia',X(70)<W/2?X(8):X(8),H-Bt-10); ctx.textAlign='right'; ctx.fillText('fissão libera energia →',X(236),H-Bt-10);
    ctx.strokeStyle=line; ctx.lineWidth=1; ctx.textAlign='right'; ctx.font='11px Inter,system-ui';
    for(let v=0;v<=9;v+=1){ const y=Y(v); ctx.beginPath(); ctx.moveTo(L,y); ctx.lineTo(W-R,y); ctx.stroke(); if(v%2===0||v===9) ctx.fillText(v,L-6,y+4); }
    ctx.textAlign='center'; for(let a=0;a<=240;a+=40) ctx.fillText(a,X(a),H-Bt+16); ctx.fillText('número de massa A',(L+W)/2,H-4);
    ctx.save(); ctx.translate(12,(T+H-Bt)/2); ctx.rotate(-Math.PI/2); ctx.fillText('B/A (MeV por núcleon)',0,0); ctx.restore();
    pts=(window.BA||[]).map(([z,a,v,nat])=>{ const x=X(a),y=Y(v); ctx.fillStyle=nat?css.getPropertyValue('--accent'):'#ff922b'; ctx.beginPath(); ctx.arc(x,y,nat?2.8:3.4,0,7); ctx.fill();
      const lb=LAB[z+','+a]; if(lb){ ctx.fillStyle=txt; ctx.font='600 12px Inter,system-ui'; ctx.textAlign='center'; ctx.fillText(lb,x,y-9); }
      return {z,a,v,x,y,nat}; });
  };
  const tip=$('bTip');
  cv.onpointermove=ev=>{ const r=cv.getBoundingClientRect(), x=ev.clientX-r.left, y=ev.clientY-r.top; let b=null,d=1e9; pts.forEach(p=>{ const dd=Math.hypot(p.x-x,p.y-y); if(dd<d){d=dd;b=p;} }); if(!b||d>40){tip.hidden=true;return;}
    const e=EL[b.z-1]; tip.hidden=false; tip.style.left=Math.min(b.x+10,cv.clientWidth-170)+'px'; tip.style.top=Math.max(0,b.y-50)+'px';
    tip.innerHTML=`<b>${supN(b.a)}${e.s}</b> ${e.n}<br>${b.z} prótons + ${b.a-b.z} nêutrons<br>B/A = ${fmtN(b.v,3)} MeV · B = ${fmtN(b.v*b.a,1)} MeV${b.nat?'':'<br>(radioativo)'}`; };
  cv.onpointerleave=()=>tip.hidden=true;
  const ro=new ResizeObserver(draw); ro.observe(cv); draw();
  return ()=>ro.disconnect();
};

// ---------- 6. Decaimento ----------
const CHAINS={
  'U-238':[['U',238,'α',1.41e17,'4,47 bilhões de anos'],['Th',234,'β⁻',2.08e6,'24,1 dias'],['Pa',234,'β⁻',70.2,'1,17 min'],['U',234,'α',7.75e12,'245 mil anos'],['Th',230,'α',2.38e12,'75,4 mil anos'],['Ra',226,'α',5.05e10,'1 600 anos'],['Rn',222,'α',3.30e5,'3,82 dias'],['Po',218,'α',186,'3,10 min'],['Pb',214,'β⁻',1608,'26,8 min'],['Bi',214,'β⁻',1194,'19,9 min'],['Po',214,'α',1.64e-4,'164 µs'],['Pb',210,'β⁻',7.0e8,'22,2 anos'],['Bi',210,'β⁻',4.33e5,'5,01 dias'],['Po',210,'α',1.20e7,'138 dias'],['Pb',206,null,null,'estável']],
  'U-235':[['U',235,'α',2.22e16,'704 milhões de anos'],['Th',231,'β⁻',9.19e4,'25,5 h'],['Pa',231,'α',1.03e12,'32,8 mil anos'],['Ac',227,'β⁻',6.87e8,'21,8 anos'],['Th',227,'α',1.62e6,'18,7 dias'],['Ra',223,'α',9.88e5,'11,4 dias'],['Rn',219,'α',3.96,'3,96 s'],['Po',215,'α',1.78e-3,'1,78 ms'],['Pb',211,'β⁻',2166,'36,1 min'],['Bi',211,'α',128,'2,14 min'],['Tl',207,'β⁻',286,'4,77 min'],['Pb',207,null,null,'estável']],
  'Th-232':[['Th',232,'α',4.42e17,'14 bilhões de anos'],['Ra',228,'β⁻',1.81e8,'5,75 anos'],['Ac',228,'β⁻',2.21e4,'6,15 h'],['Th',228,'α',6.03e7,'1,91 ano'],['Ra',224,'α',3.16e5,'3,66 dias'],['Rn',220,'α',55.6,'55,6 s'],['Po',216,'α',.145,'0,145 s'],['Pb',212,'β⁻',3.83e4,'10,6 h'],['Bi',212,'β⁻',3633,'60,6 min'],['Po',212,'α',2.99e-7,'0,3 µs'],['Pb',208,null,null,'estável']]
};
function tempoHumano(s){ if(s<1e-3) return fmtN(s*1e6,1)+' µs'; if(s<1) return fmtN(s*1e3,1)+' ms'; if(s<120) return fmtN(s,1)+' s'; if(s<7200) return fmtN(s/60,1)+' min'; if(s<172800) return fmtN(s/3600,1)+' h'; if(s<3.156e7*2) return fmtN(s/86400,1)+' dias'; const a=s/3.156e7; return a<1e6?fmtN(a,0)+' anos':a<1e9?fmtN(a/1e6,2)+' milhões de anos':fmtN(a/1e9,2)+' bilhões de anos'; }
IMPL.decaimento=function(B){
  B.innerHTML=`<div class="row" style="margin-top:0"><label class="sel">Série <select id="dCh">${Object.keys(CHAINS).map(k=>`<option>${k}</option>`).join('')}</select></label></div>
    <div class="decwrap"><svg id="dSvg" viewBox="0 0 360 300" role="img" aria-label="Série radioativa no gráfico N por Z"></svg><div id="dList" class="dlist"></div></div>
    <h3 style="margin-top:18px">Simulação de meia-vida</h3>
    <div class="row" style="margin-top:0"><label class="sel">Núcleo <select id="dNuc"></select></label><button class="btn small" id="dPlay">${ic('play')} Iniciar</button><button class="btn small" id="dReset">${ic('rotate')} Reiniciar</button></div>
    <div class="simwrap"><canvas id="dAt" width="300" height="300"></canvas><canvas id="dGr"></canvas></div>
    <div class="muted small" id="dInfo"></div>
    <p class="muted small">No decaimento α o núcleo perde 2 prótons e 2 nêutrons (Z−2, A−4); no β⁻ um nêutron vira próton (Z+1, A igual). Cada núcleo decai ao acaso, mas a cada meia-vida sobra, em média, metade.</p>`;
  let raf=null;
  const drawChain=()=>{
    const ch=CHAINS[$('dCh').value];
    const zs=ch.map(c=>bySymExact[c[0]].Z), ns=ch.map((c,i)=>c[1]-zs[i]);
    const zmin=Math.min(...zs)-1, zmax=Math.max(...zs)+1, nmin=Math.min(...ns)-2, nmax=Math.max(...ns)+2;
    const X=z=>40+(z-zmin)/(zmax-zmin)*300, Y=n=>20+(1-(n-nmin)/(nmax-nmin))*250;
    let h=`<text x="190" y="296" text-anchor="middle" font-size="11" fill="var(--mut)">Z (prótons)</text><text x="12" y="150" font-size="11" fill="var(--mut)" transform="rotate(-90 12 150)" text-anchor="middle">N (nêutrons)</text>`;
    for(let z=zmin+1;z<zmax;z++) h+=`<text x="${X(z)}" y="282" text-anchor="middle" font-size="10" fill="var(--mut)">${EL[z-1].s}</text>`;
    ch.forEach((c,i)=>{ if(i<ch.length-1){ const col=c[2]==='α'?'#ff6b6b':'#4dabf7'; h+=`<line x1="${X(zs[i])}" y1="${Y(ns[i])}" x2="${X(zs[i+1])}" y2="${Y(ns[i+1])}" stroke="${col}" stroke-width="2.5" marker-end="url(#ar${c[2]==='α'?'a':'b'})"/>`; } });
    ch.forEach((c,i)=>{ h+=`<g><rect x="${X(zs[i])-17}" y="${Y(ns[i])-10}" width="34" height="20" rx="5" fill="${c[2]?'var(--panel2)':'var(--accent)'}" stroke="var(--line)"/><text x="${X(zs[i])}" y="${Y(ns[i])+4}" text-anchor="middle" font-size="10" fill="${c[2]?'var(--txt)':'#fff'}">${supN(c[1])}${c[0]}</text></g>`; });
    $('dSvg').innerHTML=`<defs><marker id="ara" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#ff6b6b"/></marker><marker id="arb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#4dabf7"/></marker></defs>`+h;
    $('dList').innerHTML=`<table class="isot"><tr><th>Núcleo</th><th>Decaimento</th><th>Meia-vida</th></tr>${ch.map(c=>`<tr><td><b>${supN(c[1])}${c[0]}</b></td><td>${c[2]?`<span class="pill ${c[2]==='α'?'pa':'pb'}">${c[2]}</span>`:'—'}</td><td>${c[4]}</td></tr>`).join('')}</table>`;
    $('dNuc').innerHTML=ch.filter(c=>c[3]).map((c,i)=>`<option value="${i}">${supN(c[1])}${c[0]} — ${c[4]}</option>`).join('');
    reset();
  };
  const NAT=400; let atoms=[], t=0, run=false, hist=[];
  const reset=()=>{ atoms=Array.from({length:NAT},()=>true); t=0; hist=[[0,NAT]]; run=false; $('dPlay').innerHTML=ic('play')+' Iniciar'; paint(); };
  const paint=()=>{
    const c=$('dAt'), x=c.getContext('2d'); const css=getComputedStyle(document.documentElement); x.clearRect(0,0,300,300);
    atoms.forEach((a,i)=>{ x.fillStyle=a?'#ff922b':css.getPropertyValue('--line'); x.beginPath(); x.arc(8+(i%20)*14.6,8+Math.floor(i/20)*14.6,5.2,0,7); x.fill(); });
    const g=$('dGr'), gx=g.getContext('2d'), dpr=devicePixelRatio||1, W=g.clientWidth||300, H=g.clientHeight||300; g.width=W*dpr; g.height=H*dpr; gx.setTransform(dpr,0,0,dpr,0,0);
    const L=36,Bt=26, X=v=>L+v/6*(W-L-8), Y=n=>8+(1-n/NAT)*(H-8-Bt);
    gx.strokeStyle=css.getPropertyValue('--line'); gx.fillStyle=css.getPropertyValue('--mut'); gx.font='11px Inter,system-ui'; gx.textAlign='center';
    for(let k=0;k<=6;k++){ gx.beginPath(); gx.moveTo(X(k),8); gx.lineTo(X(k),H-Bt); gx.stroke(); gx.fillText(k+' T½',X(k),H-Bt+15); }
    gx.textAlign='right'; [NAT,NAT/2,NAT/4,NAT/8].forEach(n=>{ gx.fillText(n,L-4,Y(n)+4); gx.beginPath(); gx.moveTo(L,Y(n)); gx.lineTo(W-8,Y(n)); gx.stroke(); });
    gx.strokeStyle=css.getPropertyValue('--mut'); gx.setLineDash([4,4]); gx.beginPath(); for(let v=0;v<=6;v+=.05){ const y=Y(NAT*2**-v); v?gx.lineTo(X(v),y):gx.moveTo(X(v),y); } gx.stroke(); gx.setLineDash([]);
    gx.strokeStyle='#ff922b'; gx.lineWidth=2.5; gx.beginPath(); hist.forEach(([v,n],i)=>i?gx.lineTo(X(v),Y(n)):gx.moveTo(X(v),Y(n))); gx.stroke(); gx.lineWidth=1;
    const ch=CHAINS[$('dCh').value].filter(c=>c[3]); const nuc=ch[+$('dNuc').value||0]; const vivos=atoms.filter(Boolean).length;
    $('dInfo').innerHTML=nuc?`t = ${fmtN(t,2)} T½ ≈ ${tempoHumano(t*nuc[3])} · restam <b>${vivos}</b> de ${NAT} núcleos de ${supN(nuc[1])}${nuc[0]} (esperado: ${fmtN(NAT*2**-t,0)})`:'';
  };
  const step=()=>{ if(run){ const dt=.02, p=1-2**-dt; atoms=atoms.map(a=>a&&Math.random()>p); t+=dt; hist.push([t,atoms.filter(Boolean).length]); if(t>=6){ run=false; $('dPlay').innerHTML=ic('play')+' Iniciar'; } paint(); } raf=requestAnimationFrame(step); };
  $('dPlay').onclick=()=>{ if(t>=6) reset(); run=!run; $('dPlay').innerHTML=run?ic('pause')+' Pausar':ic('play')+' Continuar'; };
  $('dReset').onclick=reset; $('dNuc').onchange=reset; $('dCh').onchange=drawChain;
  drawChain(); step();
  return ()=>cancelAnimationFrame(raf);
};

// ---------- 7. Moléculas ----------
const CPK={H:['#f2f2f2',.3],C:['#3a3a3a',.45,1],N:['#3050f8',.45,1],O:['#ff2b2b',.45],F:['#90e050',.4],Cl:['#1ff01f',.5],S:['#ffd92e',.5],P:['#ff8000',.5],B:['#ffb5b5',.42],Na:['#ab5cf2',.55,1]};
const dirs={lin:[[1,0,0],[-1,0,0]],tri:[[1,0,0],[-.5,.866,0],[-.5,-.866,0]],tet:[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]].map(v=>v.map(x=>x/Math.sqrt(3)))};
const ang=(deg)=>{ const a=deg*Math.PI/360; return [[Math.sin(a),-Math.cos(a),0],[-Math.sin(a),-Math.cos(a),0]]; };
const pyr=(deg)=>{ const t=deg*Math.PI/180; const c=Math.cos(t); const r=Math.sqrt(2*(1-c)/3); const z=-Math.sqrt(Math.max(0,1-r*r)); return [0,1,2].map(k=>[r*Math.cos(k*2.0944),r*Math.sin(k*2.0944),z]); };
function central(c,ligs,dirv,bl=1.1,orders){ const atoms=[{e:c,p:[0,0,0]}]; const bonds=[]; ligs.forEach((l,i)=>{ const d=dirv[i]; const L=l==='H'?bl*.85:bl; atoms.push({e:l,p:d.map(x=>x*L)}); bonds.push([0,i+1,(orders&&orders[i])||1]); }); return {atoms,bonds}; }
const MOLS=[
  ['H2','Hidrogênio (H₂)',()=>central('H',['H'],[[1,0,0]],.8),'Linear','—','Apolar','Ligação simples. Combustível do futuro e das estrelas.'],
  ['O2','Oxigênio (O₂)',()=>central('O',['O'],[[1,0,0]],1.2,[2]),'Linear','—','Apolar','Ligação dupla. 21% do ar.'],
  ['N2','Nitrogênio (N₂)',()=>central('N',['N'],[[1,0,0]],1.1,[3]),'Linear','—','Apolar','Ligação tripla, muito forte: por isso o N₂ é pouco reativo.'],
  ['Cl2','Cloro (Cl₂)',()=>central('Cl',['Cl'],[[1,0,0]],1.5),'Linear','—','Apolar','Gás amarelo-esverdeado tóxico.'],
  ['F2','Flúor (F₂)',()=>central('F',['F'],[[1,0,0]],1.1),'Linear','—','Apolar','O elemento mais reativo.'],
  ['HCl','Cloreto de hidrogênio',()=>central('Cl',['H'],[[1,0,0]],1.4),'Linear','—','Polar','Em água forma o ácido clorídrico.'],
  ['HF','Fluoreto de hidrogênio',()=>central('F',['H'],[[1,0,0]],1.1),'Linear','—','Polar','Ligação muito polar; corrói vidro.'],
  ['H2O','Água',()=>central('O',['H','H'],ang(104.5)),'Angular','104,5°','Polar','Dois pares de elétrons livres no oxigênio "fecham" o ângulo.'],
  ['H2S','Sulfeto de hidrogênio',()=>central('S',['H','H'],ang(92),1.4),'Angular','92°','Polar','Cheiro de ovo podre.'],
  ['CO2','Dióxido de carbono',()=>central('C',['O','O'],dirs.lin,1.2,[2,2]),'Linear','180°','Apolar','Os dois dipolos C=O se cancelam.'],
  ['SO2','Dióxido de enxofre',()=>central('S',['O','O'],ang(119),1.4,[2,2]),'Angular','119°','Polar','Um par livre no enxofre; causa chuva ácida.'],
  ['SO3','Trióxido de enxofre',()=>central('S',['O','O','O'],dirs.tri,1.4,[2,2,2]),'Trigonal plana','120°','Apolar','Forma o ácido sulfúrico com água.'],
  ['O3','Ozônio',()=>central('O',['O','O'],ang(117),1.25,[2,1]),'Angular','117°','Polar','Ressonância: as duas ligações são equivalentes.'],
  ['NH3','Amônia',()=>central('N',['H','H','H'],pyr(107)),'Piramidal','107°','Polar','Um par livre no nitrogênio.'],
  ['PH3','Fosfina',()=>central('P',['H','H','H'],pyr(93.5),1.4),'Piramidal','93,5°','Polar','Gás tóxico.'],
  ['BF3','Trifluoreto de boro',()=>central('B',['F','F','F'],dirs.tri,1.3),'Trigonal plana','120°','Apolar','O boro fica com apenas 6 elétrons (exceção ao octeto).'],
  ['CH4','Metano',()=>central('C',['H','H','H','H'],dirs.tet),'Tetraédrica','109,5°','Apolar','Principal componente do gás natural.'],
  ['CCl4','Tetracloreto de carbono',()=>central('C',['Cl','Cl','Cl','Cl'],dirs.tet,1.5),'Tetraédrica','109,5°','Apolar','Dipolos simétricos se cancelam.'],
  ['CH3Cl','Clorometano',()=>central('C',['Cl','H','H','H'],dirs.tet,1.25),'Tetraédrica','≈109,5°','Polar','Um ligante diferente quebra a simetria.'],
  ['HCN','Ácido cianídrico',()=>{ const m=central('C',['H','N'],dirs.lin,1.1,[1,3]); return m; },'Linear','180°','Polar','Ligação tripla C≡N.'],
  ['CH2O','Formaldeído',()=>central('C',['O','H','H'],dirs.tri,1.15,[2,1,1]),'Trigonal plana','≈120°','Polar','Base do formol.'],
  ['C2H2','Etino (acetileno)',()=>({atoms:[{e:'C',p:[-.6,0,0]},{e:'C',p:[.6,0,0]},{e:'H',p:[-1.55,0,0]},{e:'H',p:[1.55,0,0]}],bonds:[[0,1,3],[0,2],[1,3]]}),'Linear','180°','Apolar','Usado em maçaricos de solda.'],
  ['C2H4','Eteno (etileno)',()=>({atoms:[{e:'C',p:[-.67,0,0]},{e:'C',p:[.67,0,0]},{e:'H',p:[-1.2,.9,0]},{e:'H',p:[-1.2,-.9,0]},{e:'H',p:[1.2,.9,0]},{e:'H',p:[1.2,-.9,0]}],bonds:[[0,1,2],[0,2],[0,3],[1,4],[1,5]]}),'Trigonal plana','≈120°','Apolar','Hormônio que amadurece frutas.'],
  ['C2H6','Etano',()=>{ const a=[{e:'C',p:[-.77,0,0]},{e:'C',p:[.77,0,0]}]; const b=[[0,1]]; for(let k=0;k<3;k++){ const t=k*2.094; a.push({e:'H',p:[-1.15,.95*Math.cos(t),.95*Math.sin(t)]}); b.push([0,a.length-1]); a.push({e:'H',p:[1.15,.95*Math.cos(t+1.047),.95*Math.sin(t+1.047)]}); b.push([1,a.length-1]); } return {atoms:a,bonds:b}; },'Tetraédrica (em cada C)','≈109,5°','Apolar','Componente do gás natural.'],
  ['NaCl','Cloreto de sódio (sal de cozinha)',()=>{ const a=[]; for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++) a.push({e:(i+j+k)%2?'Cl':'Na',p:[i-1,j-1,k-1].map(x=>x*1.3)}); return {atoms:a,bonds:[],ionic:true}; },'Retículo cúbico','90°','Iônico','Não forma moléculas: íons Na⁺ e Cl⁻ se alternam num cristal.']
];
const VAL={H:1,C:4,N:5,O:6,F:7,Cl:7,S:6,P:5,B:3,Na:1};
IMPL.moleculas=function(B){
  const keys=Object.keys(CPK); const cnt=Object.fromEntries(keys.map(k=>[k,0])); cnt.H=2; cnt.O=1;
  B.innerHTML=`<p class="muted">Adicione átomos. Quando a combinação formar uma substância conhecida, ela aparece em 3D.</p>
    <div class="molpal">${keys.map(k=>`<div class="mp"><span class="dot" style="background:${CPK[k][0]}"></span><b>${k}</b><button class="btn icon" data-k="${k}" data-d="-1" aria-label="Remover ${k}">${ic('minus')}</button><span class="n" id="mc_${k}">0</span><button class="btn icon" data-k="${k}" data-d="1" aria-label="Adicionar ${k}">${ic('plus')}</button></div>`).join('')}</div>
    <div class="row"><span class="muted small">Exemplos:</span>${['H2O','CO2','NH3','CH4','O3','C2H4','NaCl','SO2'].map(f=>`<button class="btn small" data-ex="${f}">${f.replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d])}</button>`).join('')}<button class="btn small" id="mZero">Limpar</button></div>
    <div class="molwrap"><canvas id="mCv"></canvas><div id="mInfo"></div></div>`;
  let stop=null;
  const key=c=>{ const order=['C','H',...keys.filter(k=>k!=='C'&&k!=='H')]; return order.filter(k=>c[k]).map(k=>k+(c[k]>1?c[k]:'')).join(''); };
  const fkey=f=>{ const m={}; f.replace(/([A-Z][a-z]?)(\d*)/g,(_,e,n)=>{ m[e]=(m[e]||0)+(+n||1); }); return m; };
  const same=(a,b)=>keys.every(k=>(a[k]||0)===(b[k]||0));
  const upd=()=>{
    keys.forEach(k=>$('mc_'+k).textContent=cnt[k]);
    const found=MOLS.find(m=>same(fkey(m[0]),cnt));
    const formula=Object.keys(cnt).filter(k=>cnt[k]).length? (found?found[0]:key(cnt)).replace(/\d+/g,d=>subN(d)) : '—';
    if(stop) stop(); stop=null;
    const cv=$('mCv'); cv.getContext('2d').clearRect(0,0,cv.width,cv.height);
    if(found){
      const m=found[2](); const model={atoms:m.atoms.map(a=>({p:a.p,c:CPK[a.e][0],r:CPK[a.e][1]*(m.ionic?.9:1),l:a.e,dark:!!CPK[a.e][2]})),bonds:m.bonds};
      stop=render3D(cv,model);
      $('mInfo').innerHTML=`<div class="formula">${formula}</div><div style="font-weight:600">${found[1]}</div>
        <dl class="props" style="margin-top:8px"><dt>Geometria</dt><dd>${found[3]}</dd><dt>Ângulo</dt><dd>${found[4]}</dd><dt>Polaridade</dt><dd>${found[5]}</dd></dl><p class="muted">${found[6]}</p>`;
    } else {
      const ve=keys.reduce((s,k)=>s+cnt[k]*VAL[k],0);
      $('mInfo').innerHTML=`<div class="formula">${formula}</div><p class="muted">${ve?`Essa combinação não está na biblioteca. Total de elétrons de valência: <b>${ve}</b>${ve%2?' (número ímpar: não dá para todos ficarem emparelhados)':''}.`:'Adicione átomos para começar.'}</p><p class="muted small">Dica: o carbono faz 4 ligações, o nitrogênio 3, o oxigênio 2 e o hidrogênio e os halogênios 1.</p>`;
    }
  };
  B.querySelectorAll('.molpal button').forEach(b=>b.onclick=()=>{ const k=b.dataset.k; cnt[k]=Math.max(0,Math.min(9,cnt[k]+(+b.dataset.d))); upd(); });
  B.querySelectorAll('[data-ex]').forEach(b=>b.onclick=()=>{ keys.forEach(k=>cnt[k]=0); Object.assign(cnt,fkey(b.dataset.ex)); upd(); });
  $('mZero').onclick=()=>{ keys.forEach(k=>cnt[k]=0); upd(); };
  upd();
  return ()=>{ if(stop) stop(); };
};

// ---------- 8. Massa molar ----------
function parseFormula(f){
  f=f.replace(/\s/g,'').replace(/[₀-₉]/g,c=>'0123456789'['₀₁₂₃₄₅₆₇₈₉'.indexOf(c)]);
  const parts=f.split(/[·•*.]/); const tot={};
  parts.forEach(p=>{ let i=0; const mult=(p.match(/^\d+/)||['1'])[0]; i=mult===p.slice(0,mult.length)&&/^\d/.test(p)?mult.length:0; const k=/^\d/.test(p)?+mult:1;
    const parse=()=>{ const m={}; while(i<p.length){ const ch=p[i];
      if(ch==='('||ch==='['){ i++; const inner=parse(); if(p[i]!==')'&&p[i]!==']') throw new Error('Parêntese não fechado'); i++; let n=''; while(/\d/.test(p[i]||'')) n+=p[i++]; for(const e in inner) m[e]=(m[e]||0)+inner[e]*(+n||1); }
      else if(ch===')'||ch===']') return m;
      else if(/[A-Z]/.test(ch)){ let s=ch; i++; if(/[a-z]/.test(p[i]||'')) s+=p[i++]; if(!bySymExact[s]) throw new Error(`Elemento desconhecido: ${s}`); let n=''; while(/\d/.test(p[i]||'')) n+=p[i++]; m[s]=(m[s]||0)+(+n||1); }
      else throw new Error(`Caractere inesperado: ${ch}`); } return m; };
    const m=parse(); for(const e in m) tot[e]=(tot[e]||0)+m[e]*k; });
  if(!Object.keys(tot).length) throw new Error('Digite uma fórmula');
  return tot;
}
IMPL.massa=function(B){
  B.innerHTML=`<div class="row" style="margin-top:0"><input id="mmIn" type="text" value="C6H12O6" aria-label="Fórmula química" style="flex:1;min-width:200px;font:1.1rem var(--fm);padding:10px 12px;border-radius:10px;border:1px solid var(--line);background:var(--panel);color:var(--txt)"></div>
    <div class="row"><span class="muted small">Exemplos:</span>${['H2O','NaCl','CO2','H2SO4','Ca(OH)2','C6H12O6','Al2(SO4)3','CuSO4·5H2O','C2H5OH'].map(f=>`<button class="btn small" data-f="${f}">${f.replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d])}</button>`).join('')}</div>
    <div id="mmOut"></div><p class="muted small">Use parênteses para grupos e · para hidratos. Massas atômicas da IUPAC (para elementos radioativos, o número de massa do isótopo mais estável).</p>`;
  const go=()=>{ const out=$('mmOut');
    try{ const t=parseFormula($('mmIn').value); const rows=Object.entries(t).map(([s,n])=>{ const m=massNum(bySymExact[s]); return [s,n,m,n*m]; }); const M=rows.reduce((a,r)=>a+r[3],0);
      out.innerHTML=`<div class="mmres"><span class="muted">Massa molar</span><b>${fmtN(M,3)} g/mol</b></div>
      <table class="isot"><tr><th>Elemento</th><th>Átomos</th><th>Massa atômica</th><th>Contribuição</th><th style="width:30%">% em massa</th></tr>
      ${rows.map(([s,n,m,c])=>`<tr><td><b>${s}</b> ${bySymExact[s].n}</td><td>${n}</td><td>${fmtN(m,3)}</td><td>${fmtN(c,3)}</td><td><div class="cmp-v">${fmtN(c/M*100,2)}%</div><div class="cmp-bar"><i style="width:${c/M*100}%;background:var(${CATS[bySymExact[s].c][1]})"></i></div></td></tr>`).join('')}</table>
      <p class="muted small">1 mol de ${esc($('mmIn').value)} tem ${fmtN(M,2)} g e contém 6,022 × 10²³ entidades.</p>`;
    }catch(err){ out.innerHTML=`<p class="note">${esc(err.message)}</p>`; } };
  $('mmIn').oninput=go; B.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{ $('mmIn').value=b.dataset.f; go(); }); go();
};

// ---------- 9. Desafio ----------
IMPL.desafio=function(B){
  B.innerHTML=`<div class="row" style="margin-top:0"><label class="sel">Modo <select id="dzM"><option value="ns">Nome → símbolo</option><option value="sn">Símbolo → nome</option><option value="zs">Número atômico → símbolo</option></select></label>
    <label class="sel">Elementos <select id="dzN"><option value="20">Z ≤ 20</option><option value="36" selected>Z ≤ 36</option><option value="56">Z ≤ 56</option><option value="86">Z ≤ 86</option></select></label></div>
    <div class="dz"><div class="dz-top"><div class="dz-time" id="dzT">60</div><div class="dz-score">Pontos: <b id="dzP">0</b></div></div>
    <div class="dz-q" id="dzQ">Acerte o máximo possível em 60 segundos.</div><div class="qopts" id="dzO"></div>
    <div class="row" style="justify-content:center"><button class="btn primary" id="dzGo">${ic('play')} Começar</button></div></div>
    <h3 style="margin-top:16px">Melhores pontuações neste aparelho</h3><div id="dzR"></div>`;
  let timer=null, left=60, pts=0, erros=0, cur=null, deck=[];
  // Baralho sem repetição: só volta a sortear um elemento depois que todos do nível saíram
  const proximo=pool=>{ if(!deck.length) deck=shuffle([...pool]); return deck.pop(); };
  const ini=s=>norm(s)[0];
  // Alternativas parecidas com a resposta, para gerar dúvida
  const semelhanca=(e,x,m)=>{ const [ce,re]=pos(e.Z), [cx,rx]=pos(x.Z); let s=0;
    if(m==='ns'){ if(ini(x.s)===ini(e.n)) s+=3; if(ini(x.s)===ini(e.s)) s+=2; if(x.s.length>1&&norm(e.n).includes(x.s.toLowerCase())) s+=2; }
    else if(m==='sn'){ if(ini(x.n)===ini(e.s)) s+=3; if(ini(x.s)===ini(e.s)) s+=2; if(ini(x.n)===ini(e.n)) s+=1; }
    else { const d=Math.abs(x.Z-e.Z); if(d<=2) s+=3; else if(d<=5) s+=1.5; if(ini(x.s)===ini(e.s)) s+=1; }
    if(ce===cx && re<9) s+=1; if(re===rx && Math.abs(ce-cx)<=2) s+=1;
    return s+Math.random()*1.8; };
  const rk=()=>{ let r=[]; try{ r=JSON.parse(store.get('ranking')||'[]'); }catch(e){} return r; };
  const showR=()=>{ const r=rk(); $('dzR').innerHTML=r.length?`<ol class="rank">${r.map(x=>`<li><b>${x.p}</b> pontos <span class="muted small">· ${x.m} · ${x.d}</span></li>`).join('')}</ol>`:'<p class="muted">Nenhuma partida ainda.</p>'; };
  const ask=()=>{ if(!$('dzN')) return; const max=+$('dzN').value, m=$('dzM').value; const pool=EL.filter(e=>e.Z<=max); const e=proximo(pool); cur=e;
    const cand=EL.filter(x=>x!==e && x.Z<=Math.max(max,e.Z+6)).map(x=>[x,semelhanca(e,x,m)]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
    const opts=shuffle([e,...cand.slice(0,3)]);
    $('dzQ').innerHTML= m==='ns'?`<b>${e.n}</b>`: m==='sn'?`<b style="font-family:var(--fh);font-size:2rem">${e.s}</b>`:`<b>Z = ${e.Z}</b>`;
    $('dzO').innerHTML=opts.map(o=>`<button data-z="${o.Z}">${m==='sn'?o.n:o.s}</button>`).join('');
    $('dzO').querySelectorAll('button').forEach(b=>b.onclick=()=>{ const ok=+b.dataset.z===cur.Z; b.classList.add(ok?'ok':'bad'); if(ok) pts++; else { erros++; $('dzO').querySelector(`[data-z="${cur.Z}"]`).classList.add('ok'); } $('dzP').textContent=pts; setTimeout(()=>{ if(left>0) ask(); }, ok?150:600); }); };
  const fim=()=>{ clearInterval(timer); timer=null; $('dzO').innerHTML=''; $('dzQ').innerHTML=`Fim! Você fez <b>${pts}</b> pontos (${erros} erro${erros===1?'':'s'}).`;
    const r=rk(); r.push({p:pts,m:$('dzM').selectedOptions[0].text+', '+$('dzN').selectedOptions[0].text,d:new Date().toLocaleDateString('pt-BR')}); r.sort((a,b)=>b.p-a.p); store.set('ranking',JSON.stringify(r.slice(0,5))); showR();
    $('dzGo').hidden=false; $('dzGo').innerHTML=ic('rotate')+' Jogar de novo'; };
  $('dzM').onchange=$('dzN').onchange=()=>{ deck=[]; };
  $('dzGo').onclick=()=>{ pts=0; erros=0; left=60; deck=[]; $('dzP').textContent=0; $('dzT').textContent=60; $('dzGo').hidden=true; ask();
    timer=setInterval(()=>{ left--; $('dzT').textContent=left; $('dzT').classList.toggle('low',left<=10); if(left<=0) fim(); },1000); };
  showR();
  return ()=>{ clearInterval(timer); left=0; };
};

// ---------- 10. Atividade para imprimir ----------
IMPL.atividade=function(B){
  B.innerHTML=`<p class="muted">Monte uma tabela para os alunos completarem e imprima (ou salve em PDF).</p>
    <div class="opts">
      <label class="sel">Título <input id="atT" type="text" value="Complete a tabela periódica" style="padding:7px 10px;border-radius:8px;border:1px solid var(--line);background:var(--panel);color:var(--txt);min-width:240px"></label>
      <label class="sel">Mostrar em cada casa <select id="atS"><option value="z">Só o número atômico</option><option value="s">Só o símbolo</option><option value="vazio">Nada (casas em branco)</option><option value="todos">Tudo (gabarito)</option></select></label>
      <label class="sel">Elementos <select id="atR"><option value="86">Z ≤ 86</option><option value="36">Z ≤ 36</option><option value="20">Z ≤ 20</option><option value="118">Todos</option></select></label>
      <label class="sel"><input type="checkbox" id="atC"> Colorir por categoria</label>
      <label class="sel"><input type="checkbox" id="atG" checked> Numerar grupos e períodos</label>
    </div>
    <div class="row"><button class="btn primary" id="atP">${ic('print')} Imprimir</button></div>
    <div class="printprev" id="atPrev"></div>`;
  const build=()=>{
    const s=$('atS').value, max=+$('atR').value, cor=$('atC').checked, gp=$('atG').checked;
    let cells='';
    if(gp){ for(let g=1;g<=18;g++) cells+=`<div class="pg" style="grid-column:${g+1};grid-row:1">${g}</div>`; for(let p=1;p<=7;p++) cells+=`<div class="pg" style="grid-column:1;grid-row:${p+1}">${p}</div>`; }
    EL.forEach(e=>{ const [c,r]=pos(e.Z); const vis=e.Z<=max;
      const txt = !vis?'' : s==='z'?`<span class="pz">${e.Z}</span>` : s==='s'?`<b>${e.s}</b>` : s==='todos'?`<span class="pz">${e.Z}</span><b>${e.s}</b><span class="pn">${e.n}</span>`:'';
      cells+=`<div class="pc" style="grid-column:${c+1};grid-row:${r+1};${cor&&vis?`background:color-mix(in srgb,${cssVar(CATS[e.c][1])} 30%,#fff)`:''}">${txt}</div>`; });
    const html=`<div class="ptitle">${esc($('atT').value)}</div><div class="pline">Nome: ________________________________ Turma: ________ Data: ___/___/_____</div><div class="pgrid">${cells}</div>${cor?`<div class="pleg">${Object.values(CATS).map(([n,v])=>`<span><i style="background:color-mix(in srgb,${cssVar(v)} 30%,#fff)"></i>${n}</span>`).join('')}</div>`:''}`;
    $('atPrev').innerHTML=html; $('printArea').innerHTML=html;
  };
  B.querySelectorAll('input,select').forEach(x=>x.oninput=x.onchange=build);
  $('atP').onclick=()=>{ build(); window.print(); };
  build();
};

// ---------- 11. QR code ----------
IMPL.qr=function(B){
  const base=location.origin+location.pathname;
  B.innerHTML=`<div class="row" style="margin-top:0"><label class="sel">Link para <select id="qrW"><option value="">Página inicial</option><option value="#quiz">Quiz</option><option value="#ferramentas/desafio">Desafio de 60 s</option>${atual?`<option value="#${atual.s}" selected>Elemento aberto: ${atual.n}</option>`:''}<option value="el">Escolher elemento…</option></select></label>
    <input list="dlEl2" id="qrE" placeholder="Elemento" hidden style="padding:7px 10px;border-radius:8px;border:1px solid var(--line);background:var(--panel);color:var(--txt)"><datalist id="dlEl2">${EL.map(e=>`<option value="${e.s} — ${e.n}">`).join('')}</datalist>
    <button class="btn small" id="qrBig">${ic('monitor')} Ampliar para projetar</button></div>
    <div class="qrbox" id="qrBox"></div><div class="qrurl" id="qrU"></div>
    <p class="muted small">Projete o código e peça aos alunos para apontarem a câmera do celular. O site pode ser instalado ("Adicionar à tela inicial") e funciona sem internet depois da primeira visita.</p>`;
  const draw=()=>{ let w=$('qrW').value; $('qrE').hidden=w!=='el'; if(w==='el'){ const e=acharEl($('qrE').value); w=e?'#'+e.s:''; }
    const url=base+w; const q=qrcode(0,'M'); q.addData(url); q.make(); $('qrBox').innerHTML=q.createSvgTag({cellSize:8,margin:2,scalable:true}); $('qrU').textContent=url; };
  $('qrW').onchange=draw; $('qrE').oninput=draw; $('qrBig').onclick=()=>$('qrBox').classList.toggle('big');
  draw();
};


// ---------- 12. Balanceamento ----------
const gcd=(a,b)=>{ a=Math.abs(a); b=Math.abs(b); while(b){ [a,b]=[b,a%b]; } return a; };
const lcm=(a,b)=>a/gcd(a,b)*b;
// fração simples {n,d}
const F=(n,d=1)=>{ if(d<0){n=-n;d=-d;} const g=gcd(n,d)||1; return {n:n/g,d:d/g}; };
const fadd=(a,b)=>F(a.n*b.d+b.n*a.d,a.d*b.d), fmul=(a,b)=>F(a.n*b.n,a.d*b.d), fdiv=(a,b)=>F(a.n*b.d,a.d*b.n), fneg=a=>F(-a.n,a.d);
function balancear(txt){
  const lados=txt.replace(/\s+/g,' ').split(/\s*(?:->|→|⟶|=|⇌)\s*/);
  if(lados.length!==2) throw new Error('Separe reagentes e produtos com "->" (ou "=")');
  const parse=l=>l.split(/\s+\+\s+|\s*\+\s*(?=[A-Z(\[])/).map(x=>x.trim()).filter(Boolean).map(x=>x.replace(/^\d+\s*/,''));
  const R=parse(lados[0]), P=parse(lados[1]);
  if(!R.length||!P.length) throw new Error('Faltam reagentes ou produtos');
  const comps=[...R,...P], comp=comps.map(c=>parseFormula(c));
  const els=[...new Set(comp.flatMap(o=>Object.keys(o)))];
  const sR=new Set(R.flatMap(c=>Object.keys(parseFormula(c)))), sP=new Set(P.flatMap(c=>Object.keys(parseFormula(c))));
  const falta=els.filter(e=>!sR.has(e)||!sP.has(e));
  if(falta.length) throw new Error(`O elemento ${falta.join(', ')} aparece só de um lado: confira a equação`);
  const n=comps.length; const M=els.map(e=>comp.map((o,j)=>F((o[e]||0)*(j<R.length?1:-1))));
  // eliminação de Gauss-Jordan
  let row=0; const piv=[];
  for(let col=0;col<n&&row<M.length;col++){
    let p=M.findIndex((r,i)=>i>=row&&r[col].n!==0); if(p<0) continue;
    [M[row],M[p]]=[M[p],M[row]]; const pv=M[row][col]; M[row]=M[row].map(x=>fdiv(x,pv));
    for(let i=0;i<M.length;i++) if(i!==row&&M[i][col].n!==0){ const f=M[i][col]; M[i]=M[i].map((x,k)=>fadd(x,fneg(fmul(f,M[row][k])))); }
    piv.push(col); row++;
  }
  const livres=[...Array(n).keys()].filter(c=>!piv.includes(c));
  if(livres.length!==1) throw new Error(livres.length?'Essa equação admite mais de um balanceamento independente (combine duas reações ou confira as fórmulas)':'Não há como balancear essa equação: confira as fórmulas');
  const fr=livres[0]; const sol=Array(n).fill(null); sol[fr]=F(1);
  piv.forEach((c,i)=>{ sol[c]=fneg(M[i][fr]); });
  const L=sol.reduce((a,x)=>lcm(a,x.d),1); let co=sol.map(x=>x.n*L/x.d);
  if(co.some(x=>x<=0)){ if(co.every(x=>x<0)) co=co.map(x=>-x); else throw new Error('Não há balanceamento com coeficientes positivos: confira os lados da equação'); }
  const g=co.reduce((a,x)=>gcd(a,x)); co=co.map(x=>x/g);
  return {R,P,co,comp,els};
}
const fmtSub=f=>esc(f).replace(/(\d+)/g,(m,d,off,str)=>{ return '<sub>'+d+'</sub>'; }).replace(/[·•*.]<sub>(\d+)<\/sub>/g,'·$1');
function eqHTML(b){ const t=(arr,off)=>arr.map((c,i)=>`${b.co[off+i]>1?`<b class="coef">${b.co[off+i]}</b>`:''}${fmtSub(c)}`).join(' + '); return `${t(b.R,0)} → ${t(b.P,b.R.length)}`; }
window.eqAtual=null;
IMPL.balancear=function(B){
  B.innerHTML=`<div class="row" style="margin-top:0"><input id="bqIn" type="text" value="${esc(window.eqTxt||'Fe + O2 -> Fe2O3')}" aria-label="Equação química" class="bigin"></div>
    <div class="row"><span class="muted small">Exemplos:</span>${['H2 + O2 -> H2O','CH4 + O2 -> CO2 + H2O','Al + HCl -> AlCl3 + H2','C3H8 + O2 -> CO2 + H2O','Fe2O3 + CO -> Fe + CO2','KMnO4 + HCl -> KCl + MnCl2 + H2O + Cl2','C6H12O6 + O2 -> CO2 + H2O'].map(x=>`<button class="btn small" data-q="${x}">${x.replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d]).replace('->','→')}</button>`).join('')}</div>
    <div id="bqOut"></div>
    <p class="muted small">Separe as substâncias com + e os lados com -&gt; (ou =). O balanceamento resolve um sistema linear: para cada elemento, o número de átomos nos reagentes tem de ser igual ao dos produtos (Lei de Lavoisier).</p>`;
  const go=()=>{ const out=$('bqOut'); window.eqTxt=$('bqIn').value;
    try{ const b=balancear($('bqIn').value); window.eqAtual=b;
      const cnt=(lado)=>Object.fromEntries(b.els.map(e=>[e,(lado==='R'?b.R:b.P).reduce((s,c,i)=>s+(b.comp[(lado==='R'?0:b.R.length)+i][e]||0)*b.co[(lado==='R'?0:b.R.length)+i],0)]));
      const r=cnt('R'), p=cnt('P');
      out.innerHTML=`<div class="eqres">${eqHTML(b)}</div>
        <table class="isot" style="max-width:520px"><tr><th>Elemento</th><th>Reagentes</th><th>Produtos</th><th></th></tr>${b.els.map(e=>`<tr><td><b>${e}</b> ${bySymExact[e].n}</td><td>${r[e]}</td><td>${p[e]}</td><td>${r[e]===p[e]?`<span class="okc">${ic('check')}</span>`:''}</td></tr>`).join('')}</table>
        <div class="row"><button class="btn primary" id="bqEst">${ic('flask')} Calcular quantidades (estequiometria)</button></div>`;
      $('bqEst').onclick=()=>mostrar('esteq');
    }catch(err){ window.eqAtual=null; out.innerHTML=`<p class="note">${esc(err.message)}</p>`; } };
  $('bqIn').oninput=go; B.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{ $('bqIn').value=b.dataset.q; go(); }); go();
};

// ---------- 13. Estequiometria ----------
const NA=6.02214076e23;
const fmtSci=v=>{ if(!isFinite(v)) return '—'; if(v===0) return '0'; const e=Math.floor(Math.log10(Math.abs(v))); if(e>=-2&&e<6) return fmtN(v,3); const m=v/10**e; return `${fmtN(m,3)} × 10${String(e).replace('-','⁻').replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d])}`; };
IMPL.esteq=function(B){
  B.innerHTML=`<div class="row" style="margin-top:0"><input id="stIn" type="text" value="${esc(window.eqTxt||'N2 + H2 -> NH3')}" aria-label="Equação química" class="bigin"></div>
    <div class="row"><span class="muted small">Exemplos:</span>${['N2 + H2 -> NH3','CH4 + O2 -> CO2 + H2O','Fe2O3 + CO -> Fe + CO2','C6H12O6 + O2 -> CO2 + H2O','Zn + HCl -> ZnCl2 + H2'].map(x=>`<button class="btn small" data-q="${x}">${x.replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d]).replace('->','→')}</button>`).join('')}</div>
    <div id="stEq" class="eqres"></div>
    <p class="muted">Digite a massa (g) ou a quantidade (mol) de um ou mais <b>reagentes</b>. Se informar mais de um, o site encontra o reagente limitante.</p>
    <div id="stTab"></div>
    <div class="row"><label class="sel">Rendimento da reação <input id="stRend" type="number" min="1" max="100" value="100" style="width:80px;padding:6px 8px;border-radius:8px;border:1px solid var(--line);background:var(--panel);color:var(--txt)"> %</label></div>
    <div id="stOut"></div>
    <p class="muted small">1 mol = 6,022 × 10²³ entidades. Volume de gás ideal: 22,4 L/mol na CNTP (0 °C e 1 atm) e 24,5 L/mol a 25 °C e 1 atm.</p>`;
  let b=null; const vals={};
  const montar=()=>{ window.eqTxt=$('stIn').value;
    try{ b=balancear($('stIn').value); }catch(err){ b=null; $('stEq').innerHTML=`<span class="note">${esc(err.message)}</span>`; $('stTab').innerHTML=''; $('stOut').innerHTML=''; return; }
    $('stEq').innerHTML=eqHTML(b);
    const comps=[...b.R,...b.P];
    $('stTab').innerHTML=`<div class="tblwrap"><table class="isot st"><tr><th>Substância</th><th>Coef.</th><th>M (g/mol)</th><th>Massa (g)</th><th>ou mol</th></tr>${b.R.map((c,i)=>{ const M=massaM(b.comp[i]); return `<tr><td><b>${fmtSub(c)}</b></td><td>${b.co[i]}</td><td>${fmtN(M,2)}</td><td><input type="number" min="0" step="any" data-i="${i}" data-k="g" placeholder="—"></td><td><input type="number" min="0" step="any" data-i="${i}" data-k="mol" placeholder="—"></td></tr>`; }).join('')}</table></div>`;
    $('stTab').querySelectorAll('input').forEach(inp=>inp.oninput=()=>{ const i=+inp.dataset.i; const other=$('stTab').querySelector(`input[data-i="${i}"][data-k="${inp.dataset.k==='g'?'mol':'g'}"]`);
      const M=massaM(b.comp[i]); const v=parseFloat(inp.value);
      if(inp.value===''||isNaN(v)){ other.value=''; delete vals[i]; } else { const mol=inp.dataset.k==='g'?v/M:v; vals[i]=mol; other.value=+(inp.dataset.k==='g'?mol:mol*M).toPrecision(4); }
      calc(); });
    for(const k in vals) delete vals[k];
    calc();
  };
  const massaM=o=>Object.entries(o).reduce((s,[e,n])=>s+n*massNum(bySymExact[e]),0);
  const calc=()=>{ const out=$('stOut'); if(!b){ out.innerHTML=''; return; }
    const dados=Object.keys(vals).map(Number);
    if(!dados.length){ out.innerHTML='<p class="muted">Informe a quantidade de pelo menos um reagente.</p>'; return; }
    const ext=dados.map(i=>vals[i]/b.co[i]); const xi=Math.min(...ext); const lim=dados[ext.indexOf(xi)];
    const rend=Math.max(0,Math.min(100,+$('stRend').value||100))/100;
    const comps=[...b.R,...b.P];
    const rows=comps.map((c,i)=>{ const M=massaM(b.comp[i]); const reag=i<b.R.length;
      const mol= reag ? xi*b.co[i] : xi*b.co[i]*rend; const sobra = reag && vals[i]!=null ? vals[i]-xi*b.co[i] : null;
      return `<tr class="${i===b.R.length?'sep':''}"><td><b>${fmtSub(c)}</b>${reag&&dados.length>1&&i===lim?' <span class="pill pa">limitante</span>':''}${reag&&sobra>1e-9?' <span class="pill pb">em excesso</span>':''}</td><td>${reag?'consome':'forma'}</td><td>${fmtSci(mol)}</td><td>${fmtSci(mol*M)}</td><td>${fmtSci(mol*NA)}</td><td>${fmtSci(mol*22.4)}</td></tr>${sobra>1e-9?`<tr class="muted small"><td colspan="6">Sobram ${fmtSci(sobra)} mol (${fmtSci(sobra*M)} g) de ${esc(c)}</td></tr>`:''}`; }).join('');
    out.innerHTML=`<div class="tblwrap"><table class="isot st"><tr><th>Substância</th><th></th><th>mol</th><th>massa (g)</th><th>partículas</th><th>volume se gás, CNTP (L)</th></tr>${rows}</table></div>
      ${dados.length>1?`<p class="muted">O <b>${esc(comps[lim])}</b> acaba primeiro e limita a reação.</p>`:''}
      <p class="muted small">Conferência (Lei de Lavoisier): massa consumida = ${fmtN(b.R.reduce((s,c,i)=>s+xi*b.co[i]*massaM(b.comp[i]),0),3)} g; massa formada (100% de rendimento) = ${fmtN(b.P.reduce((s,c,j)=>s+xi*b.co[b.R.length+j]*massaM(b.comp[b.R.length+j]),0),3)} g.</p>`;
  };
  $('stIn').oninput=montar; $('stRend').oninput=calc;
  B.querySelectorAll('[data-q]').forEach(x=>x.onclick=()=>{ $('stIn').value=x.dataset.q; montar(); });
  montar();
};

// ---------- 14. Tipos de ligação ----------
const VALENCIA={H:1,B:3,C:4,N:3,O:2,F:1,Si:4,P:3,S:2,Cl:1,Se:2,Br:1,I:1,As:3,Te:2,Ge:4};
IMPL.ligacoes=function(B){
  B.innerHTML=`<p class="muted">Escolha dois elementos (podem ser iguais): clique no campo e toque na tabela, ou digite.</p>
    <div class="cmp-pick"><input list="dlEl3" id="lgA" value="Na — Sódio" aria-label="Primeiro elemento"><input list="dlEl3" id="lgB" value="Cl — Cloro" aria-label="Segundo elemento"></div>
    <datalist id="dlEl3">${EL.map(e=>`<option value="${e.s} — ${e.n}">`).join('')}</datalist>
    <div class="row" style="margin-top:0"><span class="muted small">Exemplos:</span>${[['Na','Cl'],['H','H'],['H','O'],['C','O'],['Mg','O'],['Fe','Fe'],['H','Cl'],['Al','O'],['N','H'],['Cu','Zn']].map(([a,c])=>`<button class="btn small" data-a="${a}" data-b="${c}">${a}–${c}</button>`).join('')}</div>
    <div id="lgOut"></div>
    <p class="muted small">Regra prática usada no ensino médio: Δχ ≥ 1,7 → iônica; 0,4 ≤ Δχ &lt; 1,7 → covalente polar; Δχ &lt; 0,4 → covalente apolar; dois metais → ligação metálica. É uma aproximação: o caráter iônico varia de forma contínua (estimativa de Pauling: 1 − e^(−Δχ²/4)).</p>`;
  const metal=e=>['am','ate','mt','mp','la','ac'].includes(e.c);
  const go=()=>{ const a=acharEl($('lgA').value), c=acharEl($('lgB').value), out=$('lgOut');
    if(!a||!c){ out.innerHTML='<p class="note">Elemento não encontrado.</p>'; return; }
    const ea=enNum(a), ec=enNum(c);
    let tipo, cls, expl, formula='';
    if(a.c==='gn'||c.c==='gn'){ tipo='Praticamente não forma ligações'; cls='o-hs'; expl='Gases nobres já têm a camada de valência completa. Só os mais pesados (como o xenônio) formam alguns compostos com flúor e oxigênio.'; }
    else if(metal(a)&&metal(c)){ tipo='Ligação metálica'; cls='o-ms'; expl='Os dois são metais: os elétrons de valência ficam deslocalizados num "mar de elétrons" que mantém os cátions unidos. '+(a===c?`É assim que o ${a.n.toLowerCase()} se mantém sólido.`:'Metais diferentes formam ligas, como o latão (Cu + Zn).'); }
    else if(ea==null||ec==null){ tipo='Sem dados de eletronegatividade'; cls='o-hs'; expl='Não há valor de eletronegatividade para pelo menos um dos elementos.'; }
    else { const d=Math.abs(ea-ec);
      if(d>=1.7){ tipo='Ligação iônica'; cls='o-cr'; const [m,nm]=ea<ec?[a,c]:[c,a]; expl=`O ${nm.n.toLowerCase()} é bem mais eletronegativo e arranca elétron(s) do ${m.n.toLowerCase()}: formam-se íons de cargas opostas que se atraem e montam um retículo cristalino.`;
        const qm=(COMMON[m.Z]||[]).find(q=>q>0), qn=(COMMON[nm.Z]||[]).find(q=>q<0);
        if(qm&&qn){ const L=lcm(qm,-qn); const x=L/qm, y=L/-qn; formula=`${m.s}${x>1?subN(x):''}${nm.s}${y>1?subN(y):''}`; expl+=` Íons: ${m.s}${qm>1?supN(qm):''}⁺ e ${nm.s}${-qn>1?supN(-qn):''}⁻.`; } }
      else if(d>=0.4){ tipo='Ligação covalente polar'; cls='o-ms'; const [p,q]=ea>ec?[a,c]:[c,a]; expl=`Os átomos compartilham elétrons, mas o par fica mais perto do ${p.n.toLowerCase()} (mais eletronegativo), que adquire carga parcial negativa (δ−).`; }
      else { tipo='Ligação covalente apolar'; cls='o-bb'; expl='Os átomos compartilham elétrons de forma praticamente igual: não há polo positivo nem negativo.'; }
      if(!formula && VALENCIA[a.s] && VALENCIA[c.s]){ const va=VALENCIA[a.s], vc=VALENCIA[c.s]; if(a===c){ formula=`${a.s}₂`; } else { const L=lcm(va,vc); let [x,y]=[L/va,L/vc]; let [p1,p2,n1,n2]= (ea||0)<=(ec||0)?[a,c,x,y]:[c,a,y,x]; const hEl=[a,c].find(e=>e.s==='H'), oEl=[a,c].find(e=>e.s!=='H'); if(hEl&&oEl){ const nH=hEl===a?x:y, nO=hEl===a?y:x; const grp=pos(oEl.Z)[0]; [p1,p2,n1,n2]= grp>=16?[hEl,oEl,nH,nO]:[oEl,hEl,nO,nH]; } formula=`${p1.s}${n1>1?subN(n1):''}${p2.s}${n2>1?subN(n2):''}`; } }
      const pct=Math.round((1-Math.exp(-((ea-ec)**2)/4))*100);
      out.innerHTML=`<div class="lgres"><div class="lgpair">${[a,c].map(e=>`<button class="cmp-tile" style="--c:var(${CATS[e.c][1]})" data-z="${e.Z}"><span>χ = ${e.en||'—'}</span><b>${e.s}</b><span>${e.n}</span></button>`).join('<span class="lgplus">+</span>')}</div>
        <div><div class="formula" style="color:var(--${cls})">${tipo}</div><div class="muted">Δχ = |${fmtN(ea,2)} − ${fmtN(ec,2)}| = <b>${fmtN(d,2)}</b> · caráter iônico estimado ≈ ${pct}%</div>${formula?`<div style="margin-top:6px">Fórmula provável: <b class="mono">${formula}</b></div>`:''}</div></div>
        <div class="lgscale"><div class="lgbar"><span style="flex:.4">apolar</span><span style="flex:1.3">covalente polar</span><span style="flex:1.6">iônica</span></div><i style="left:${Math.min(100,d/3.3*100)}%"></i><div class="lgticks"><span style="left:0">0</span><span style="left:${.4/3.3*100}%">0,4</span><span style="left:${1.7/3.3*100}%">1,7</span><span style="left:100%">3,3</span></div></div>
        <p class="muted">${expl}</p>`;
      out.querySelectorAll('.cmp-tile').forEach(x=>x.onclick=()=>verEl(+x.dataset.z)); return; }
    out.innerHTML=`<div class="lgres"><div class="lgpair">${[a,c].map(e=>`<button class="cmp-tile" style="--c:var(${CATS[e.c][1]})" data-z="${e.Z}"><span>χ = ${e.en||'—'}</span><b>${e.s}</b><span>${e.n}</span></button>`).join('<span class="lgplus">+</span>')}</div><div><div class="formula" style="color:var(--${cls})">${tipo}</div></div></div><p class="muted">${expl}</p>`;
    out.querySelectorAll('.cmp-tile').forEach(x=>x.onclick=()=>verEl(+x.dataset.z));
  };
  $('lgA').oninput=$('lgB').oninput=go; [$('lgA'),$('lgB')].forEach(i=>i.onfocus=()=>i.select());
  B.querySelectorAll('[data-a]').forEach(x=>x.onclick=()=>{ const A=bySymExact[x.dataset.a], C=bySymExact[x.dataset.b]; $('lgA').value=`${A.s} — ${A.n}`; $('lgB').value=`${C.s} — ${C.n}`; go(); });
  go();
};


// ---------- 15. Efeito fotoelétrico ----------
const PHI=[['Cs','Césio',2.1],['K','Potássio',2.3],['Na','Sódio',2.3],['Li','Lítio',2.9],['Ca','Cálcio',2.9],['Mg','Magnésio',3.7],['Al','Alumínio',4.1],['Zn','Zinco',4.3],['Fe','Ferro',4.5],['Cu','Cobre',4.7],['Ag','Prata',4.7],['Au','Ouro',5.1],['Pt','Platina',5.6]];
const HC=1239.84198, H_EV=4.135667696e-15, ME=9.1093837e-31, QE=1.602176634e-19;
IMPL.fotoeletrico=function(B){
  B.innerHTML=`<div class="row" style="margin-top:0"><label class="sel">Metal <select id="feM">${PHI.map(([s,n,p],i)=>`<option value="${i}" ${s==='Zn'?'selected':''}>${n} (φ ≈ ${fmtN(p,1)} eV)</option>`).join('')}</select></label></div>
    <div class="row"><label class="sel" style="flex:1;min-width:240px">Comprimento de onda <input type="range" id="feL" min="150" max="750" value="450" style="flex:1"> <b id="feLv"></b></label>
      <label class="sel" style="flex:1;min-width:200px">Intensidade <input type="range" id="feI" min="0" max="100" value="60" style="flex:1"> <b id="feIv"></b></label></div>
    <div class="fewrap"><canvas id="feCv"></canvas><div><div id="feOut"></div><canvas id="feGr"></canvas></div></div>
    <p class="muted small">Einstein (1905): a luz chega em pacotes, os fótons, com energia E = h·f = h·c/λ. Um elétron só escapa se um único fóton tiver energia maior que a função trabalho φ do metal; o que sobra vira energia cinética: K<sub>máx</sub> = h·f − φ. A intensidade muda só a quantidade de elétrons, nunca a energia de cada um. Funções trabalho são valores típicos: variam com o estado da superfície.</p>`;
  const cv=$('feCv'), ctx=cv.getContext('2d'); let fot=[], ele=[], raf=null, acc=0;
  const st=()=>{ const [s,n,phi]=PHI[+$('feM').value]; const lam=+$('feL').value, I=+$('feI').value; const E=HC/lam, K=E-phi; return {s,n,phi,lam,I,E,K}; };
  const info=()=>{ const o=st(); $('feLv').textContent=`${o.lam} nm`; $('feIv').textContent=`${o.I}%`;
    const reg=o.lam<380?'ultravioleta':o.lam<=780?'visível':'infravermelho'; const f=o.E/H_EV;
    const sai=o.K>0;
    $('feOut').innerHTML=`<dl class="props"><dt>Luz</dt><dd>${o.lam} nm (${reg}) · f = ${fmtN(f/1e14,2)} × 10¹⁴ Hz</dd><dt>Energia do fóton</dt><dd>${fmtN(o.E,2)} eV</dd><dt>Função trabalho</dt><dd>${fmtN(o.phi,1)} eV (${o.n})</dd>
      <dt>Frequência de corte</dt><dd>${fmtN(o.phi/H_EV/1e14,2)} × 10¹⁴ Hz (λ = ${fmtN(HC/o.phi,0)} nm)</dd>
      <dt>Elétrons</dt><dd class="${sai?'okc':'badc'}">${sai?'são emitidos':'não são emitidos'}</dd>
      ${sai?`<dt>K<sub>máx</sub></dt><dd>${fmtN(o.K,2)} eV</dd><dt>Velocidade máx.</dt><dd>${fmtN(Math.sqrt(2*o.K*QE/ME)/1e3,0)} km/s</dd><dt>Potencial de corte</dt><dd>${fmtN(o.K,2)} V</dd>`:''}</dl>`;
    // gráfico K × f
    const g=$('feGr'), x=g.getContext('2d'), dpr=devicePixelRatio||1, W=g.clientWidth||320, H=170; g.width=W*dpr; g.height=H*dpr; x.setTransform(dpr,0,0,dpr,0,0); x.clearRect(0,0,W,H);
    const css=getComputedStyle(document.documentElement); const L=34,Bt=26, X=v=>L+v/20*(W-L-8), Y=k=>8+(1-k/6)*(H-8-Bt);
    x.strokeStyle=css.getPropertyValue('--line'); x.fillStyle=css.getPropertyValue('--mut'); x.font='11px Inter,system-ui'; x.textAlign='center';
    for(let v=0;v<=20;v+=5){ x.beginPath(); x.moveTo(X(v),8); x.lineTo(X(v),H-Bt); x.stroke(); x.fillText(v,X(v),H-Bt+13); } x.fillText('f (10¹⁴ Hz)',(L+W)/2,H-2);
    x.textAlign='right'; for(let k=0;k<=6;k+=2){ x.fillText(k,L-4,Y(k)+4); }
    const f0=o.phi/H_EV/1e14; x.strokeStyle=css.getPropertyValue('--accent'); x.lineWidth=2.5; x.beginPath(); x.moveTo(X(f0),Y(0)); x.lineTo(X(20),Y(Math.min(6,(20e14*H_EV)-o.phi))); x.stroke(); x.lineWidth=1;
    x.fillStyle=css.getPropertyValue('--txt'); x.textAlign='left'; x.fillText('K = h·f − φ',X(f0)+6,Y(0)-6);
    const fc=f/1e14; if(fc<=20){ x.fillStyle=o.K>0?'#2f9e44':'#e03131'; x.beginPath(); x.arc(X(fc),Y(Math.max(0,Math.min(6,o.K))),5,0,7); x.fill(); }
  };
  const loop=()=>{
    const dpr=devicePixelRatio||1, W=cv.clientWidth, H=cv.clientHeight; if(W){ if(cv.width!==W*dpr){cv.width=W*dpr;cv.height=H*dpr;} ctx.setTransform(dpr,0,0,dpr,0,0);
      const o=st(); const cor=o.lam>=380?wl2rgb(o.lam):'#b197fc';
      ctx.fillStyle='#07080d'; ctx.fillRect(0,0,W,H);
      const px=W*0.3, cx=W*0.85;
      ctx.fillStyle='#8a8f9c'; ctx.fillRect(px-8,40,16,H-80); ctx.fillStyle='#c9cdd6'; ctx.font='600 12px Inter,system-ui'; ctx.textAlign='center'; ctx.fillText(o.n,px,32);
      ctx.fillStyle='#565b67'; ctx.fillRect(cx-5,40,10,H-80); ctx.fillStyle='#9aa1ab'; ctx.fillText('coletor',cx,32);
      ctx.fillStyle='#ffd43b'; ctx.beginPath(); ctx.arc(30,30,12,0,7); ctx.fill();
      acc+=o.I/100*0.9; while(acc>=1){ acc--; fot.push({x:40,y:36,tx:px-8,ty:60+Math.random()*(H-120),t:0}); }
      fot.forEach(p=>{ p.t+=0.02; const xx=p.x+(p.tx-p.x)*p.t, yy=p.y+(p.ty-p.y)*p.t; const ang=Math.atan2(p.ty-p.y,p.tx-p.x);
        ctx.strokeStyle=cor; ctx.lineWidth=2; ctx.beginPath(); for(let k=0;k<14;k++){ const d=k*1.6; const wx=xx-Math.cos(ang)*d - Math.sin(ang)*Math.sin(k*1.1)*3, wy=yy-Math.sin(ang)*d + Math.cos(ang)*Math.sin(k*1.1)*3; k?ctx.lineTo(wx,wy):ctx.moveTo(wx,wy); } ctx.stroke();
        if(p.t>=1 && o.K>0){ const v=0.8+Math.sqrt(o.K)*1.6*Math.random(); ele.push({x:px+10,y:p.ty,vx:v,vy:(Math.random()-.5)*.6}); } });
      fot=fot.filter(p=>p.t<1);
      ctx.fillStyle='#74c0fc'; ele.forEach(e=>{ e.x+=e.vx; e.y+=e.vy; ctx.beginPath(); ctx.arc(e.x,e.y,3.5,0,7); ctx.fill(); }); ele=ele.filter(e=>e.x<cx-6);
      ctx.fillStyle='rgba(255,255,255,.7)'; ctx.font='11px Inter,system-ui'; ctx.textAlign='left'; ctx.fillText(o.K>0?'elétrons emitidos':'nenhum elétron: fótons com pouca energia',px+16,H-14);
    }
    raf=requestAnimationFrame(loop);
  };
  ['feM','feL','feI'].forEach(id=>$(id).oninput=info);
  info(); loop();
  return ()=>cancelAnimationFrame(raf);
};

// ---------- 16. Modelo de Bohr animado ----------
IMPL.bohr=function(B){
  B.innerHTML=`<div class="row" style="margin-top:0"><span class="muted small">Excitar até:</span>${[2,3,4,5,6].map(n=>`<button class="btn small" data-n="${n}">n = ${n}</button>`).join('')}
    <button class="btn small" id="bhDown">${ic('arrow')} Emitir (descer)</button><button class="btn small" id="bhAuto">${ic('play')} Automático</button><button class="btn small" id="bhLimpa">${ic('rotate')} Limpar espectro</button></div>
    <div class="bhwrap"><canvas id="bhCv"></canvas><div><div id="bhOut" class="muted"></div></div></div>
    <div class="lbl">Espectro de emissão observado (as linhas se acumulam)</div><canvas id="bhSp" height="70"></canvas><div class="muted small" id="bhCnt"></div>
    <p class="muted small">No modelo de Bohr (1913) o elétron só ocupa órbitas permitidas, com raio rₙ = n²·a₀ e energia Eₙ = −13,6/n² eV. Ao absorver um fóton com a energia exata ele sobe; ao descer, emite um fóton com ΔE = h·f. As quedas para n = 2 (série de Balmer) dão as linhas visíveis do hidrogênio; para n = 1 (Lyman) são ultravioleta e para n = 3 (Paschen), infravermelho.</p>`;
  const cv=$('bhCv'), ctx=cv.getContext('2d'); let n=1, ang=0, alvo=null, fotons=[], linhas=[], auto=false, raf=null, espera=0, cont={uv:0,vis:0,ir:0};
  const E=k=>-13.5984/(k*k), R=k=>16+k*k*3.6;
  const reg=l=>l<380?'uv':l<=780?'vis':'ir';
  const emitir=(a,b)=>{ const lam=HC/(E(a)-E(b)); fotons.push({a:ang,r:R(a),lam,t:0}); linhas.push(lam); cont[reg(lam)]++; desenhaSp();
    $('bhOut').innerHTML=`Emissão <b>n = ${a} → ${b}</b>: ΔE = ${fmtN(E(a)-E(b),2)} eV, λ = ${fmtN(lam,1)} nm (${{uv:'ultravioleta',vis:'visível',ir:'infravermelho'}[reg(lam)]}).`; };
  const desce=()=>{ if(n<=1) return; const b=auto?1+Math.floor(Math.random()*(n-1)):n-1; emitir(n,b); n=b; };
  const sobe=k=>{ if(k<=n) return; $('bhOut').innerHTML=`Absorção <b>n = ${n} → ${k}</b>: o átomo absorve um fóton de ${fmtN(E(k)-E(n),2)} eV (λ = ${fmtN(HC/(E(k)-E(n)),1)} nm).`; n=k; };
  const desenhaSp=()=>{ const c=$('bhSp'), x=c.getContext('2d'), dpr=devicePixelRatio||1, W=c.clientWidth||400, H=70; c.width=W*dpr; c.height=H*dpr; x.setTransform(dpr,0,0,dpr,0,0);
    x.fillStyle='#05060a'; x.fillRect(0,0,W,H); const X=l=>(l-380)/400*W;
    linhas.filter(l=>l>=380&&l<=780).forEach(l=>{ const c2=wl2rgb(l); x.globalAlpha=.85; x.shadowColor=c2; x.shadowBlur=8; x.fillStyle=c2; x.fillRect(X(l)-1.5,4,3,H-20); });
    x.globalAlpha=1; x.shadowBlur=0; x.fillStyle='rgba(255,255,255,.7)'; x.font='10px Inter,system-ui'; x.textAlign='center'; [400,500,600,700].forEach(l=>x.fillText(l+' nm',X(l),H-3));
    $('bhCnt').textContent=`Fótons emitidos: ${cont.vis} visíveis · ${cont.uv} ultravioleta (não vistos) · ${cont.ir} infravermelho (não vistos)`; };
  const loop=()=>{
    const dpr=devicePixelRatio||1, W=cv.clientWidth, H=cv.clientHeight; if(W){ if(cv.width!==W*dpr){cv.width=W*dpr;cv.height=H*dpr;} ctx.setTransform(dpr,0,0,dpr,0,0);
      const css=getComputedStyle(document.documentElement); ctx.clearRect(0,0,W,H); const cx=W/2, cy=H/2, s=Math.min(W,H)/2/(R(6)+10);
      for(let k=1;k<=6;k++){ ctx.strokeStyle=k===n?css.getPropertyValue('--accent'):css.getPropertyValue('--line'); ctx.lineWidth=k===n?2:1; ctx.beginPath(); ctx.arc(cx,cy,R(k)*s,0,7); ctx.stroke();
        ctx.fillStyle=css.getPropertyValue('--mut'); ctx.font='11px Inter,system-ui'; ctx.fillText('n='+k,cx+R(k)*s*0.71+3,cy-R(k)*s*0.71-3); }
      ctx.fillStyle='#ff6b6b'; ctx.beginPath(); ctx.arc(cx,cy,7,0,7); ctx.fill();
      ang+=0.05/(n*n*0.6); const ex=cx+Math.cos(ang)*R(n)*s, ey=cy+Math.sin(ang)*R(n)*s;
      ctx.fillStyle='#74c0fc'; ctx.beginPath(); ctx.arc(ex,ey,6,0,7); ctx.fill();
      fotons.forEach(f=>{ f.t+=0.012; const d=(f.r*s)+f.t*Math.max(W,H); const a=f.a; const c=f.lam>=380&&f.lam<=780?wl2rgb(f.lam):(f.lam<380?'#b197fc':'#ff8787');
        ctx.strokeStyle=c; ctx.lineWidth=2.5; ctx.beginPath(); for(let k=0;k<26;k++){ const dd=d-k*2.2; const px=cx+Math.cos(a)*dd - Math.sin(a)*Math.sin(k*.9)*4, py=cy+Math.sin(a)*dd + Math.cos(a)*Math.sin(k*.9)*4; k?ctx.lineTo(px,py):ctx.moveTo(px,py); } ctx.stroke(); });
      fotons=fotons.filter(f=>f.t<1);
      if(auto){ espera--; if(espera<=0){ if(n===1) sobe(2+Math.floor(Math.random()*5)); else desce(); espera=60; } }
    }
    raf=requestAnimationFrame(loop);
  };
  B.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>sobe(+b.dataset.n));
  $('bhDown').onclick=desce;
  $('bhAuto').onclick=()=>{ auto=!auto; $('bhAuto').innerHTML=auto?ic('pause')+' Pausar':ic('play')+' Automático'; espera=0; };
  $('bhLimpa').onclick=()=>{ linhas=[]; cont={uv:0,vis:0,ir:0}; desenhaSp(); };
  $('bhOut').textContent='O elétron está no estado fundamental (n = 1). Escolha um nível para excitá-lo.';
  desenhaSp(); loop();
  return ()=>cancelAnimationFrame(raf);
};

// ---------- 17. Entalpia de reação ----------
// Entalpias padrão de formação (kJ/mol, 25 °C e 1 bar), valores de tabelas termodinâmicas usuais, arredondados.
const DHF={H2O:[['líquida',-285.8],['gasosa',-241.8]],CO2:[['gasoso',-393.5]],CO:[['gasoso',-110.5]],CH4:[['gasoso',-74.8]],C2H6:[['gasoso',-84.0]],C3H8:[['gasoso',-103.8]],C4H10:[['gasoso',-125.6]],
  C2H4:[['gasoso',52.4]],C2H2:[['gasoso',226.7]],C6H6:[['líquido',49.0]],CH3OH:[['líquido',-238.7]],CH4O:[['líquido',-238.7]],C2H5OH:[['líquido',-277.7]],C2H6O:[['líquido',-277.7]],C6H12O6:[['sólida',-1273.3]],
  NH3:[['gasosa',-46.1]],NO:[['gasoso',90.3]],NO2:[['gasoso',33.2]],N2O4:[['gasoso',9.2]],SO2:[['gasoso',-296.8]],SO3:[['gasoso',-395.7]],H2S:[['gasoso',-20.6]],HCl:[['gasoso',-92.3]],HF:[['gasoso',-271.1]],
  NaCl:[['sólido',-411.2]],NaOH:[['sólido',-425.6]],CaCO3:[['sólido',-1206.9]],CaO:[['sólido',-635.1]],'Ca(OH)2':[['sólido',-986.1]],Fe2O3:[['sólido',-824.2]],Al2O3:[['sólido',-1675.7]],MgO:[['sólido',-601.6]],
  H2SO4:[['líquido',-814.0]],HNO3:[['líquido',-174.1]],O3:[['gasoso',142.7]],KCl:[['sólido',-436.5]],KClO3:[['sólido',-397.7]],CuO:[['sólido',-157.3]],ZnO:[['sólido',-350.5]],H2O2:[['líquida',-187.8]]};
const BE={'H–H':436,'O=O':498,'N≡N':945,'F–F':158,'Cl–Cl':243,'Br–Br':193,'I–I':151,'H–F':567,'H–Cl':432,'H–Br':366,'H–I':298,'O–H':463,'N–H':391,'C–H':413,'C–C':348,'C=C':614,'C≡C':839,'C–O':358,'C=O':799,'C–Cl':328,'O–O':146,'C≡N':891};
const LIG={H2:{'H–H':1},O2:{'O=O':1},N2:{'N≡N':1},F2:{'F–F':1},Cl2:{'Cl–Cl':1},Br2:{'Br–Br':1},I2:{'I–I':1},HF:{'H–F':1},HCl:{'H–Cl':1},HBr:{'H–Br':1},HI:{'H–I':1},
  H2O:{'O–H':2},NH3:{'N–H':3},CH4:{'C–H':4},CO2:{'C=O':2},C2H6:{'C–C':1,'C–H':6},C2H4:{'C=C':1,'C–H':4},C2H2:{'C≡C':1,'C–H':2},C3H8:{'C–C':2,'C–H':8},
  CH3OH:{'C–H':3,'C–O':1,'O–H':1},CH4O:{'C–H':3,'C–O':1,'O–H':1},C2H5OH:{'C–C':1,'C–H':5,'C–O':1,'O–H':1},C2H6O:{'C–C':1,'C–H':5,'C–O':1,'O–H':1},H2O2:{'O–O':1,'O–H':2},CH3Cl:{'C–H':3,'C–Cl':1},CCl4:{'C–Cl':4},HCN:{'C–H':1,'C≡N':1}};
IMPL.entalpia=function(B){
  B.innerHTML=`<div class="row" style="margin-top:0"><input id="ehIn" type="text" value="${esc(window.eqTxt&&/->|→|=/.test(window.eqTxt)?window.eqTxt:'CH4 + O2 -> CO2 + H2O')}" class="bigin" aria-label="Equação química"></div>
    <div class="row"><span class="muted small">Exemplos:</span>${['CH4 + O2 -> CO2 + H2O','C2H5OH + O2 -> CO2 + H2O','H2 + Cl2 -> HCl','N2 + H2 -> NH3','C3H8 + O2 -> CO2 + H2O','CaCO3 -> CaO + CO2','Fe2O3 + Al -> Al2O3 + Fe','C2H4 + H2 -> C2H6'].map(x=>`<button class="btn small" data-q="${x}">${x.replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d]).replace('->','→')}</button>`).join('')}</div>
    <div class="seg" style="margin:10px 0" role="tablist"><button class="on" data-m="hess">Entalpias de formação (Hess)</button><button data-m="lig">Energias de ligação</button></div>
    <div id="ehEq" class="eqres"></div><div id="ehTab"></div><div class="ehwrap"><div id="ehRes"></div><svg id="ehSvg" viewBox="0 0 320 240" role="img" aria-label="Diagrama de energia"></svg></div>
    <p class="muted small" id="ehNota"></p>`;
  let modoE='hess', b=null; const val={}, est={};
  const fk=f=>f.replace(/\s/g,'');
  const simples=i=>Object.keys(b.comp[i]).length===1 && !DHF[fk([...b.R,...b.P][i])];
  const montar=()=>{ window.eqTxt=$('ehIn').value;
    try{ b=balancear($('ehIn').value); }catch(err){ b=null; $('ehEq').innerHTML=`<span class="note">${esc(err.message)}</span>`; $('ehTab').innerHTML=$('ehRes').innerHTML=$('ehSvg').innerHTML=''; return; }
    $('ehEq').innerHTML=eqHTML(b); for(const k in val) delete val[k];
    const comps=[...b.R,...b.P];
    if(modoE==='hess'){
      $('ehTab').innerHTML=`<div class="tblwrap"><table class="isot st"><tr><th>Substância</th><th>Coef.</th><th>Estado</th><th>ΔH<sub>f</sub>° (kJ/mol)</th></tr>${comps.map((c,i)=>{ const d=DHF[fk(c)]; const s=simples(i);
        return `<tr class="${i===b.R.length?'sep':''}"><td><b>${fmtSub(c)}</b> <span class="muted small">${i<b.R.length?'reagente':'produto'}</span></td><td>${b.co[i]}</td><td>${d&&d.length>1?`<select data-i="${i}" class="ehS">${d.map((x,k)=>`<option value="${k}">${x[0]}</option>`).join('')}</select>`:(d?d[0][0]:(s?'padrão':'—'))}</td>
          <td><input type="number" step="any" data-i="${i}" class="ehV" value="${d?d[0][1]:(s?0:'')}" placeholder="digite"></td></tr>`; }).join('')}</table></div>`;
      $('ehNota').innerHTML='ΔH = Σ ΔH<sub>f</sub>°(produtos) − Σ ΔH<sub>f</sub>°(reagentes), cada um multiplicado pelo coeficiente. Substâncias simples no estado padrão (O₂, H₂, N₂, C grafite, metais) têm ΔH<sub>f</sub>° = 0. Valores tabelados a 25 °C e 1 bar; você pode editar qualquer valor.';
      $('ehTab').querySelectorAll('.ehS').forEach(s=>s.onchange=()=>{ const i=+s.dataset.i; $('ehTab').querySelector(`.ehV[data-i="${i}"]`).value=DHF[fk(comps[i])][+s.value][1]; calc(); });
      $('ehTab').querySelectorAll('.ehV').forEach(x=>x.oninput=calc);
    } else {
      const falta=comps.filter(c=>!LIG[fk(c)]);
      if(falta.length){ $('ehTab').innerHTML=`<p class="note">Sem dados de ligações para: ${falta.map(esc).join(', ')}. Este modo funciona com moléculas simples (H₂, O₂, N₂, halogênios, HX, H₂O, NH₃, CH₄, CO₂, hidrocarbonetos pequenos, metanol, etanol, H₂O₂).</p>`; $('ehRes').innerHTML=$('ehSvg').innerHTML=''; return; }
      const soma=arr=>{ const m={}; arr.forEach(i=>{ for(const [l,n] of Object.entries(LIG[fk(comps[i])])) m[l]=(m[l]||0)+n*b.co[i]; }); return m; };
      const rq=soma(b.R.map((_,i)=>i)), pq=soma(b.P.map((_,j)=>b.R.length+j));
      const tot=m=>Object.entries(m).reduce((s,[l,n])=>s+n*BE[l],0);
      const qb=tot(rq), qf=tot(pq);
      $('ehTab').innerHTML=`<div class="tblwrap"><table class="isot"><tr><th>Ligações rompidas (reagentes)</th><th>Ligações formadas (produtos)</th></tr><tr><td>${Object.entries(rq).map(([l,n])=>`${n} × ${l} (${BE[l]})`).join('<br>')}<br><b>+${fmtN(qb,0)} kJ absorvidos</b></td><td>${Object.entries(pq).map(([l,n])=>`${n} × ${l} (${BE[l]})`).join('<br>')}<br><b>−${fmtN(qf,0)} kJ liberados</b></td></tr></table></div>`;
      $('ehNota').innerHTML='ΔH ≈ Σ energia das ligações rompidas − Σ energia das ligações formadas. Romper ligações absorve energia; formar ligações libera. As energias são médias tabeladas (kJ/mol) e o resultado é uma estimativa, que pode diferir do valor pelas entalpias de formação, principalmente quando há água líquida (o método considera tudo gasoso).';
      mostrar(qb-qf); return;
    }
    calc();
  };
  const calc=()=>{ if(!b||modoE!=='hess') return; const comps=[...b.R,...b.P]; let r=0,p=0,ok=true;
    comps.forEach((c,i)=>{ const v=parseFloat($('ehTab').querySelector(`.ehV[data-i="${i}"]`).value); if(isNaN(v)) ok=false; else if(i<b.R.length) r+=v*b.co[i]; else p+=v*b.co[i]; });
    if(!ok){ $('ehRes').innerHTML='<p class="muted">Preencha o ΔH<sub>f</sub>° de todas as substâncias.</p>'; $('ehSvg').innerHTML=''; return; }
    mostrar(p-r, r, p);
  };
  const mostrar=(dH,hr,hp)=>{
    const exo=dH<0;
    $('ehRes').innerHTML=`<div class="mmres"><span class="muted">ΔH</span><b class="${exo?'badc':'okc'}" style="color:${exo?'#e8590c':'#1c7ed6'}">${dH>0?'+':''}${fmtN(dH,1)} kJ</b></div>
      <p><b>${exo?'Reação exotérmica':'Reação endotérmica'}</b>: ${exo?'libera':'absorve'} ${fmtN(Math.abs(dH),1)} kJ para as quantidades da equação balanceada.</p>
      ${hr!=null?`<p class="muted small">Σ reagentes = ${fmtN(hr,1)} kJ · Σ produtos = ${fmtN(hp,1)} kJ</p>`:''}`;
    const css=getComputedStyle(document.documentElement); const yR=exo?70:160, yP=exo?160:70, txt=css.getPropertyValue('--txt'), mut=css.getPropertyValue('--mut');
    const ca=exo?'#e8590c':'#1c7ed6';
    $('ehSvg').innerHTML=`<defs><marker id="ehA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="${ca}"/></marker></defs>
      <line x1="30" y1="20" x2="30" y2="220" stroke="${mut}"/><text x="14" y="120" fill="${mut}" font-size="11" transform="rotate(-90 14 120)" text-anchor="middle">entalpia (H)</text>
      <path d="M40 ${yR} H110 C150 ${yR} 150 30 180 30 C210 30 210 ${yP} 250 ${yP} H310" fill="none" stroke="${mut}" stroke-dasharray="4 4"/>
      <line x1="40" y1="${yR}" x2="110" y2="${yR}" stroke="${txt}" stroke-width="3"/><text x="75" y="${yR-8}" text-anchor="middle" font-size="12" fill="${txt}">reagentes</text>
      <line x1="250" y1="${yP}" x2="310" y2="${yP}" stroke="${txt}" stroke-width="3"/><text x="280" y="${yP-8}" text-anchor="middle" font-size="12" fill="${txt}">produtos</text>
      <line x1="230" y1="${yR}" x2="230" y2="${yP+(exo?-4:4)}" stroke="${ca}" stroke-width="3" marker-end="url(#ehA)"/><text x="${exo?222:238}" y="${(yR+yP)/2+4}" text-anchor="${exo?'end':'start'}" font-size="13" font-weight="700" fill="${ca}">ΔH ${dH>0?'> 0':'< 0'}</text>
      <text x="180" y="22" text-anchor="middle" font-size="10" fill="${mut}">complexo ativado</text>`;
  };
  $('ehIn').oninput=montar;
  B.querySelectorAll('[data-q]').forEach(x=>x.onclick=()=>{ $('ehIn').value=x.dataset.q; montar(); });
  B.querySelectorAll('.seg button').forEach(x=>x.onclick=()=>{ modoE=x.dataset.m; B.querySelectorAll('.seg button').forEach(y=>y.classList.toggle('on',y===x)); montar(); });
  montar();
};

// ---------- 18. Questões no estilo do Enem ----------
// Questões originais, escritas para este site no formato do Enem (não são questões oficiais).
const ENEM=[
 ['Química','O selênio (Z = 34) é um micronutriente presente na castanha-do-pará. A distribuição dos elétrons da camada de valência do selênio é:',['4s² 4p⁴','4s² 4p⁶','3d¹⁰ 4s²','4s² 4p²','3s² 3p⁴'],0,'Se: [Ar] 3d¹⁰ 4s² 4p⁴. A camada de valência é a 4ª (N), com 2 + 4 = 6 elétrons, típico do grupo 16.',['el','Se']],
 ['Química','Entre sódio (Na), magnésio (Mg) e potássio (K), o elemento com a MENOR primeira energia de ionização é:',['Na, por ter menos prótons que o Mg','Mg, por ter dois elétrons de valência','K, porque seu elétron de valência está mais afastado do núcleo','os três têm o mesmo valor, por serem metais','depende da temperatura do ambiente'],2,'O potássio tem uma camada a mais: o elétron de valência fica mais longe do núcleo e mais blindado, sendo mais fácil de remover. A energia de ionização diminui ao descer num grupo.',['t','graficos']],
 ['Química','Cálcio (eletronegatividade 1,00) e cloro (3,16) reagem formando um sal usado para secar ambientes. A fórmula e o tipo de ligação desse composto são:',['CaCl, covalente','CaCl₂, iônica','Ca₂Cl, iônica','CaCl₂, covalente apolar','CaCl₂, metálica'],1,'A diferença de eletronegatividade (2,16) indica ligação iônica. O cálcio forma Ca²⁺ e o cloro Cl⁻: são necessários dois cloretos para cada cálcio, CaCl₂.',['t','ligacoes']],
 ['Química','Na combustão completa do metano, CH₄ + 2 O₂ → CO₂ + 2 H₂O, a massa de CO₂ produzida a partir de 32 g de CH₄ é (massas molares: C = 12, H = 1, O = 16 g/mol):',['44 g','64 g','88 g','132 g','176 g'],2,'32 g de CH₄ (16 g/mol) = 2 mol. A proporção é 1 : 1, então formam-se 2 mol de CO₂ × 44 g/mol = 88 g.',['t','esteq']],
 ['Física','O iodo-131, usado no tratamento de doenças da tireoide, tem meia-vida de aproximadamente 8 dias. De uma amostra de 80 mg, após 24 dias restarão cerca de:',['40 mg','26,7 mg','20 mg','10 mg','0 mg'],3,'24 dias = 3 meias-vidas. 80 → 40 → 20 → 10 mg. A massa cai pela metade a cada meia-vida; ela não se divide igualmente pelo tempo.',['t','decaimento']],
 ['Física','Ao cair sal de cozinha na chama do fogão, a chama fica amarelo-alaranjada. Esse fenômeno ocorre porque:',['o sal entra em combustão','elétrons do sódio, excitados pelo calor, emitem luz ao voltar para níveis de menor energia','o cloro reage com o oxigênio do ar e produz luz amarela','a chama reflete a cor branca dos cristais de sal','o núcleo do sódio emite radiação ao ser aquecido'],1,'O calor excita elétrons do sódio para níveis mais altos; ao retornarem, emitem fótons de energia bem definida (589 nm, amarelo). É a base do teste de chama e dos fogos de artifício.',['t','chama']],
 ['Física','No átomo de hidrogênio, qual das transições do elétron emite o fóton de MAIOR energia?',['n = 3 → n = 2','n = 4 → n = 2','n = 2 → n = 1','n = 5 → n = 3','n = 6 → n = 5'],2,'Eₙ = −13,6/n² eV. Para 2 → 1: ΔE = 13,6 × (1 − 1/4) ≈ 10,2 eV, bem maior que as outras (3 → 2 dá 1,9 eV). Os níveis ficam cada vez mais próximos à medida que n aumenta.',['t','hidrogenio']],
 ['Física','Uma placa de zinco não emite elétrons quando iluminada por uma lâmpada vermelha muito intensa, mas emite quando recebe luz ultravioleta fraca. Esse resultado mostra que:',['a emissão de elétrons depende da intensidade da luz','a energia de cada fóton depende da frequência da luz','a luz vermelha é absorvida pelo ar antes de chegar à placa','o zinco só reage com luz de baixa intensidade','a luz se comporta apenas como onda'],1,'Cada elétron é arrancado por um único fóton, com energia E = h·f. Fótons vermelhos têm energia menor que a função trabalho do zinco, não importa quantos sejam. A explicação valeu o Nobel a Einstein.',['t','fotoeletrico']],
 ['Química','Dadas as entalpias de formação ΔHf°(CO₂) = −394 kJ/mol, ΔHf°(H₂O, l) = −286 kJ/mol e ΔHf°(CH₄) = −75 kJ/mol, a variação de entalpia da combustão CH₄ + 2 O₂ → CO₂ + 2 H₂O(l) é aproximadamente:',['−605 kJ','−891 kJ','−966 kJ','+891 kJ','−755 kJ'],1,'ΔH = [−394 + 2 × (−286)] − [−75 + 0] = −966 + 75 = −891 kJ. O O₂ é substância simples (ΔHf° = 0). O sinal negativo indica reação exotérmica.',['t','entalpia']],
 ['Química','O carbono-14, usado na datação de fósseis, e o carbono-12 diferem no número de:',['prótons','elétrons','nêutrons','camadas eletrônicas','ligações que fazem'],2,'Isótopos têm o mesmo número de prótons (Z = 6 no carbono) e diferente número de nêutrons: 8 no C-14 e 6 no C-12.',['el','C']],
 ['Física','Tanto na fissão do urânio-235 nas usinas nucleares quanto na fusão do hidrogênio no Sol há liberação de energia porque, nos dois casos, os núcleos produzidos:',['têm mais massa que os reagentes','têm maior energia de ligação por núcleon','têm mais elétrons','são todos radioativos','ficam mais distantes do ferro na curva de estabilidade'],1,'Núcleos leves (fusão) e pesados (fissão) se aproximam do pico da curva, perto do Fe-56. Mais energia de ligação por núcleon significa núcleos mais estáveis; a diferença é liberada (E = Δm·c²).',['t','ligacao']],
 ['Química','A glicose, C₆H₁₂O₆, principal combustível das células, tem massa molar de (C = 12, H = 1, O = 16 g/mol):',['96 g/mol','120 g/mol','168 g/mol','180 g/mol','192 g/mol'],3,'6 × 12 + 12 × 1 + 6 × 16 = 72 + 12 + 96 = 180 g/mol.',['t','massa']],
 ['Química','Na formação da camada protetora do alumínio, Al + O₂ → Al₂O₃, os menores coeficientes inteiros que balanceiam a equação são, na ordem:',['2, 3 e 1','4, 3 e 2','2, 1 e 1','4, 6 e 2','3, 2 e 1'],1,'4 Al + 3 O₂ → 2 Al₂O₃: há 4 Al e 6 O em cada lado.',['t','balancear']],
 ['Física','O gálio funde a 29,8 °C e ferve a cerca de 2 400 °C. Numa sala de aula a 35 °C, uma amostra de gálio estará no estado:',['sólido','líquido','gasoso','de plasma','sólido e gasoso ao mesmo tempo'],1,'35 °C está acima da fusão e muito abaixo da ebulição: o gálio é líquido. É por isso que ele derrete na palma da mão.',['el','Ga']],
 ['Química','Qual das moléculas abaixo é apolar, apesar de ter ligações polares?',['H₂O','NH₃','CO₂','HCl','H₂S'],2,'O CO₂ é linear: os dois dipolos C=O têm a mesma intensidade e sentidos opostos, e se cancelam. Água, amônia e H₂S são angulares ou piramidais e não cancelam os dipolos.',['t','moleculas']]
];
IMPL.enem=function(B){
  B.innerHTML=`<p class="muted">Questões originais escritas no formato do Enem, com resolução comentada e link para a ferramenta que explica o assunto. Não são questões oficiais do exame.</p>
    <div class="row" style="margin-top:0"><label class="sel">Área <select id="enA"><option value="">Todas</option><option>Física</option><option>Química</option></select></label><span class="muted small" id="enP"></span></div>
    <div class="dz" style="max-width:760px"><div class="qprog"><span id="enN"></span><span id="enS"></span></div><div class="qq" id="enQ"></div><div class="enopts" id="enO"></div><div class="qfb" id="enF"></div>
    <div class="row"><button class="btn small" id="enAnt">Anterior</button><button class="btn primary" id="enProx">Próxima ${ic('arrow')}</button></div></div>`;
  let lista=[], i=0; const resp={};
  const filtra=()=>{ const a=$('enA').value; lista=ENEM.map((q,k)=>k).filter(k=>!a||ENEM[k][0]===a); i=0; show(); };
  const show=()=>{ const k=lista[i], q=ENEM[k];
    $('enN').textContent=`Questão ${i+1} de ${lista.length} · ${q[0]}`; const ok=lista.filter(x=>resp[x]===ENEM[x][3]).length, feitas=lista.filter(x=>resp[x]!=null).length; $('enS').textContent=`Acertos: ${ok} de ${feitas}`;
    $('enQ').innerHTML=q[1];
    $('enO').innerHTML=q[2].map((o,j)=>`<button data-j="${j}"><b>${'ABCDE'[j]}</b> ${o}</button>`).join('');
    const marca=()=>{ const r=resp[k]; if(r==null){ $('enF').innerHTML=''; return; }
      $('enO').querySelectorAll('button').forEach(b=>{ b.disabled=true; const j=+b.dataset.j; if(j===q[3]) b.classList.add('ok'); else if(j===r) b.classList.add('bad'); });
      const [tp,alvo]=q[5]; const lnk=tp==='t'?`<button class="btn small" id="enVer">${ic(TOOLS.find(x=>x[0]===alvo)[2])} Abrir ${TOOLS.find(x=>x[0]===alvo)[1].toLowerCase()}</button>`:`<button class="btn small" id="enVer">Ver ${bySymExact[alvo].n.toLowerCase()} na tabela</button>`;
      $('enF').innerHTML=`<b class="${r===q[3]?'okc':'badc'}">${r===q[3]?ic('check')+' Correto!':ic('xc')+` Resposta correta: ${'ABCDE'[q[3]]}.`}</b> ${q[4]}<div class="row">${lnk}</div>`;
      $('enVer').onclick=()=>tp==='t'?mostrar(alvo):verEl(bySymExact[alvo].Z); };
    $('enO').querySelectorAll('button').forEach(b=>b.onclick=()=>{ resp[k]=+b.dataset.j; show(); });
    marca();
    $('enAnt').disabled=i===0; $('enProx').disabled=i===lista.length-1;
  };
  $('enAnt').onclick=()=>{ if(i>0){ i--; show(); } }; $('enProx').onclick=()=>{ if(i<lista.length-1){ i++; show(); } };
  $('enA').onchange=filtra; filtra();
};


// ---------- 19. Experimentos ----------
const NIV={dif:['','Fácil','Média','Difícil'],perigo:['','Baixo','Médio','Alto']};
const nivel=(tipo,n)=>`<span class="lvl ${tipo} n${n}" title="${tipo==='dif'?'Dificuldade':'Perigo'}: ${NIV[tipo][n]}">${tipo==='dif'?'Dificuldade':'Perigo'}: <b>${NIV[tipo][n]}</b> <i>${[1,2,3].map(k=>`<s class="${k<=n?'on':''}"></s>`).join('')}</i></span>`;
function roteiroHTML(x,imp){
  return `<h2 class="${imp?'pr-t':'tl-title'}">${imp?'':ic('beaker')+' '}${x.t}</h2>
    <div class="exp-meta">${nivel('dif',x.dif)}${nivel('perigo',x.perigo)}<span class="lvl">${x.quem==='professor'?'Demonstração pelo professor':'Alunos em grupo'}</span><span class="lvl">≈ ${x.min} min</span><span class="lvl">${x.c}</span></div>
    <h3>Objetivo</h3><p>${x.obj}</p>
    <div class="exp-cols"><div><h3>Materiais</h3><ul>${x.mat.map(m=>`<li>${m}</li>`).join('')}</ul></div>
    <div><h3>Procedimento</h3><ol>${x.proc.map(m=>`<li>${m}</li>`).join('')}</ol></div></div>
    <h3>O que acontece</h3><p>${x.exp}</p><div class="eqres exp-eq">${x.eq}</div>
    <div class="exp-seg"><h3>${imp?'':ic('alert')+' '}Segurança</h3><ul>${x.seg.map(m=>`<li>${m}</li>`).join('')}</ul></div>`;
}
// Equação do experimento em texto simples (para abrir nas ferramentas). Sem coeficientes, para o aluno balancear.
function eqDoExp(x){
  const parte=x.eq.split(/ {2,}·? *| · /).find(p=>p.includes('→')); if(!parte) return null;
  let s=parte.replace(/^[^:→]*:\s*/,'').replace(/[₀-₉]/g,d=>'₀₁₂₃₄₅₆₇₈₉'.indexOf(d)).replace(/[↓↑]/g,'').replace(/\(([slgaq]+)\)/g,'');
  s=s.replace(/\s+\([^)]*[a-zà-ú ]{3,}[^)]*\)\s*$/,'');
  if(/[⁺⁻·⇌=°]/.test(s) || !/^[A-Za-z0-9()\s+→]+$/.test(s)) return null;
  const [r,p]=s.split('→'); const lado=l=>l.split('+').map(c=>c.trim().replace(/^\d+\s*/,'')).join(' + ');
  return lado(r)+' -> '+lado(p);
}
function rotuloTool(x){ const ok=eqDoExp(x);
  if(x.tool==='balancear' && ok) return 'Balancear esta equação';
  if(x.tool==='esteq' && ok) return 'Fazer cálculos com esta reação';
  return 'Ver também: '+TOOLS.find(y=>y[0]===x.tool)[1]; }
// Folha do roteiro: A4 em pé com margens de 18 mm (a regra @page entra só durante esta impressão)
function imprimirRoteiro(x){
  $('printArea').innerHTML=`<div class="proteiro">${roteiroHTML(x,true)}<p class="pr-rod">Tabela Periódica Interativa · gustavoverneck.github.io/tabela-periodica</p></div>`;
  const st=document.createElement('style'); st.id='pgRoteiro'; st.textContent='@page{size:A4 portrait;margin:18mm 16mm}'; document.head.appendChild(st);
  const limpar=()=>{ st.remove(); window.removeEventListener('afterprint',limpar); };
  window.addEventListener('afterprint',limpar); window.print(); setTimeout(()=>{ if(document.getElementById('pgRoteiro')) limpar(); },1500);
}
IMPL.experimentos=function(B){
  const X=window.EXPERIMENTOS||[]; const conts=[...new Set(X.map(x=>x.c))];
  B.innerHTML=`<div class="exp-aviso">${ic('alert')}<div><b>Antes de qualquer experimento:</b> teste o roteiro sozinho antes da aula, siga as normas de segurança da escola, use óculos de proteção, trabalhe em local ventilado, mantenha um balde de areia ou extintor por perto e use sempre as menores quantidades possíveis. Os níveis de perigo são uma orientação, não substituem a avaliação do professor.</div></div>
    <div class="row" style="margin-top:0">
      <label class="sel">Conteúdo <select id="exC"><option value="">Todos</option>${conts.map(c=>`<option>${c}</option>`).join('')}</select></label>
      <label class="sel">Dificuldade <select id="exD"><option value="">Qualquer</option><option value="1">Fácil</option><option value="2">Média</option><option value="3">Difícil</option></select></label>
      <label class="sel">Perigo até <select id="exP"><option value="3">Qualquer</option><option value="1">Baixo</option><option value="2">Médio</option></select></label>
      <label class="sel">Quem faz <select id="exQ"><option value="">Todos</option><option value="alunos">Alunos</option><option value="professor">Professor</option></select></label>
    </div><div id="exLista"></div>`;
  const lista=()=>{
    const c=$('exC').value, d=$('exD').value, p=+$('exP').value, q=$('exQ').value;
    const f=X.filter(x=>(!c||x.c===c)&&(!d||x.dif===+d)&&x.perigo<=p&&(!q||x.quem===q));
    const grupos=[...new Set(f.map(x=>x.c))];
    $('exLista').innerHTML=f.length?grupos.map(g=>`<h3 class="exp-g">${g}</h3><div class="exp-cards">${f.filter(x=>x.c===g).map(x=>`<button class="exp-card" data-id="${x.id}"><b>${x.t}</b><span class="muted small">${x.obj}</span><span class="exp-meta">${nivel('dif',x.dif)}${nivel('perigo',x.perigo)}</span><span class="muted small">${x.quem==='professor'?'Demonstração pelo professor':'Alunos em grupo'} · ≈ ${x.min} min</span></button>`).join('')}</div>`).join(''):'<p class="muted">Nenhum experimento com esses filtros.</p>';
    $('exLista').querySelectorAll('.exp-card').forEach(b=>b.onclick=()=>detalhe(b.dataset.id));
  };
  const detalhe=id=>{ const x=X.find(y=>y.id===id); B.scrollTop=0; $('tlBody').scrollTop=0;
    B.innerHTML=`<div class="row" style="margin-top:0"><button class="btn small" id="exVolta">${ic('arrow')} Voltar à lista</button><button class="btn small" id="exImp">${ic('print')} Imprimir roteiro</button>${x.tool?`<button class="btn small" id="exTool" title="Abre a ferramenta já com a reação deste experimento">${ic(TOOLS.find(y=>y[0]===x.tool)[2])} ${rotuloTool(x)}</button>`:''}</div>
      <div class="exp-det">${roteiroHTML(x,false)}<h3>Elementos envolvidos</h3><div class="chips-el">${x.el.map(s=>`<button data-s="${s}" style="--c:var(${CATS[bySymExact[s].c][1]})">${s}</button>`).join('')}</div></div>`;
    $('exVolta').querySelector('.ic').style.transform='rotate(180deg)';
    $('exVolta').onclick=()=>{ IMPL.experimentos(B); };
    $('exImp').onclick=()=>imprimirRoteiro(x);
    if(x.tool) $('exTool').onclick=()=>{ const r=eqDoExp(x); if(r && ['balancear','esteq'].includes(x.tool)) window.eqTxt=r; mostrar(x.tool); };
    B.querySelectorAll('.chips-el button').forEach(b=>b.onclick=()=>verEl(bySymExact[b.dataset.s].Z));
    history.replaceState(null,'','#ferramentas/experimentos/'+id);
  };
  ['exC','exD','exP','exQ'].forEach(id=>$(id).onchange=lista);
  lista();
  const sub=window._expSub; window._expSub=null; if(sub && X.some(x=>x.id===sub)) detalhe(sub);
  window._expDetalhe=detalhe;
};
window.experimentosDoElemento=s=>(window.EXPERIMENTOS||[]).filter(x=>x.el.includes(s));
window.fecharFerramentas=fecharFerramentas;
window.abrirExperimento=id=>{ abrirFerramentas('experimentos'); setTimeout(()=>window._expDetalhe&&window._expDetalhe(id),0); };

previewInicial();
// abre direto se a página carregar com #ferramentas/...
const h=decodeURIComponent(location.hash.slice(1));
if(h.startsWith('ferramentas')){ window._expSub=h.split('/')[2]||null; abrirFerramentas(h.split('/')[1]); }
})();
