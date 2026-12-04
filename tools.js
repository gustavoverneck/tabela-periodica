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
  ['desafio','Desafio de 60 segundos','timer','Quantos você acerta?'],
  ['atividade','Atividade para imprimir','print','Tabela para completar'],
  ['qr','QR code para a turma','qr','Abra o site no celular'],
  ['quiz','Quiz','help','Perguntas com explicação']
];
const GRUPOS=[['Física',['hidrogenio','ligacao','decaimento','chama','graficos']],['Química',['comparar','moleculas','ligacoes','massa','balancear','esteq']],['Sala de aula',['desafio','quiz','atividade','qr']]];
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
function fecharFerramentas(){ if(stopTool) stopTool(); stopTool=null; tov.classList.remove('open'); document.body.style.overflow=''; if(location.hash.startsWith('#ferramentas')) history.replaceState(null,'',location.pathname); }
function mostrar(k){
  if(k==='quiz'){ fecharFerramentas(); abrirQuiz(); return; }
  if(stopTool) stopTool(); stopTool=null; toolAtual=k;
  $('tlNav').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.t===k));
  const B=$('tlBody');
  if(k==='inicio'){ B.innerHTML=`<h2 class="tl-title">${ic('grid')} Ferramentas</h2>`+GRUPOS.map(([g,ks])=>`<h3>${g}</h3><div class="tl-cards">${ks.map(x=>{ const [,tt,i,d]=TOOLS.find(y=>y[0]===x); return `<button class="tl-card" data-t="${x}">${ic(i)}<span><b>${tt}</b><small>${d}</small></span></button>`; }).join('')}</div>`).join('');
    B.querySelectorAll('.tl-card').forEach(b=>b.onclick=()=>mostrar(b.dataset.t)); B.scrollTop=0; history.replaceState(null,'','#ferramentas'); return; }
  const T=TOOLS.find(t=>t[0]===k);
  B.innerHTML=`<h2 class="tl-title">${ic(T[2])} ${T[1]}</h2><div id="tlc"></div>`; B.scrollTop=0;
  history.replaceState(null,'','#ferramentas/'+k);
  stopTool = (IMPL[k]||(()=>{}))($('tlc')) || null;
}
window.abrirFerramentas=abrirFerramentas;
$('toolsBtn').onclick=()=>abrirFerramentas(toolAtual);
$('bbTools').onclick=()=>{ document.body.classList.remove('sheet-open'); abrirFerramentas(toolAtual); };
$('tfechar').onclick=fecharFerramentas;
tov.onclick=ev=>{ if(ev.target===tov) fecharFerramentas(); };
document.addEventListener('keydown',ev=>{ if(ev.key==='Escape' && tov.classList.contains('open')) fecharFerramentas(); });
const verEl=Z=>{ fecharFerramentas(); abrir(Z); };

const IMPL={};

// ---------- 1. Comparar ----------
IMPL.comparar=function(B){
  const ini = atual ? [atual, EL[atual.Z] , EL[atual.Z+1]].filter(Boolean) : [EL[10],EL[18],EL[36]];
  B.innerHTML=`<p class="muted">Escolha até três elementos (nome, símbolo ou número atômico).</p>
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
  let timer=null, left=60, pts=0, erros=0, cur=null;
  const rk=()=>{ let r=[]; try{ r=JSON.parse(store.get('ranking')||'[]'); }catch(e){} return r; };
  const showR=()=>{ const r=rk(); $('dzR').innerHTML=r.length?`<ol class="rank">${r.map(x=>`<li><b>${x.p}</b> pontos <span class="muted small">· ${x.m} · ${x.d}</span></li>`).join('')}</ol>`:'<p class="muted">Nenhuma partida ainda.</p>'; };
  const ask=()=>{ if(!$('dzN')) return; const max=+$('dzN').value, m=$('dzM').value; const pool=EL.filter(e=>e.Z<=max); const e=pick(pool); cur=e;
    const opts=shuffle([e,...shuffle(pool.filter(x=>x!==e)).slice(0,3)]);
    $('dzQ').innerHTML= m==='ns'?`<b>${e.n}</b>`: m==='sn'?`<b style="font-family:var(--fh);font-size:2rem">${e.s}</b>`:`<b>Z = ${e.Z}</b>`;
    $('dzO').innerHTML=opts.map(o=>`<button data-z="${o.Z}">${m==='sn'?o.n:o.s}</button>`).join('');
    $('dzO').querySelectorAll('button').forEach(b=>b.onclick=()=>{ const ok=+b.dataset.z===cur.Z; b.classList.add(ok?'ok':'bad'); if(ok) pts++; else { erros++; $('dzO').querySelector(`[data-z="${cur.Z}"]`).classList.add('ok'); } $('dzP').textContent=pts; setTimeout(()=>{ if(left>0) ask(); }, ok?150:600); }); };
  const fim=()=>{ clearInterval(timer); timer=null; $('dzO').innerHTML=''; $('dzQ').innerHTML=`Fim! Você fez <b>${pts}</b> pontos (${erros} erro${erros===1?'':'s'}).`;
    const r=rk(); r.push({p:pts,m:$('dzM').selectedOptions[0].text+', '+$('dzN').selectedOptions[0].text,d:new Date().toLocaleDateString('pt-BR')}); r.sort((a,b)=>b.p-a.p); store.set('ranking',JSON.stringify(r.slice(0,5))); showR();
    $('dzGo').hidden=false; $('dzGo').innerHTML=ic('rotate')+' Jogar de novo'; };
  $('dzGo').onclick=()=>{ pts=0; erros=0; left=60; $('dzP').textContent=0; $('dzT').textContent=60; $('dzGo').hidden=true; ask();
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
  B.innerHTML=`<p class="muted">Escolha dois elementos (podem ser iguais).</p>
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

previewInicial();
// abre direto se a página carregar com #ferramentas/...
const h=decodeURIComponent(location.hash.slice(1));
if(h.startsWith('ferramentas')) abrirFerramentas(h.split('/')[1]);
})();
