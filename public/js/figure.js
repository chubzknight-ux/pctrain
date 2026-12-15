// Figur gerakan: kerangka sederhana dari sudut sendi, digambar sebagai SVG.
import {BL,EX} from './data.js';

const LEN={t:70,th:50,sh:48,ua:32,fa:30,ft:11};
const rad=a=>a*Math.PI/180,dv=a=>[Math.sin(rad(a)),Math.cos(rad(a))];
const mvp=(p,a,l)=>{const d=dv(a);return [p[0]+d[0]*l,p[1]+d[1]*l]};
const PD={h:[0,-7],t:180,L1:[0,0],L2:[0,0],A1:[6,10],A2:[-4,8],g:'a',fv:0};
const PO=o=>Object.assign({},PD,o);
function res(p){
  const q=Object.assign({},p);q.L1=p.L1.slice();q.L2=p.L2.slice();q.A1=p.A1.slice();q.A2=p.A2.slice();
  if(q.L2[0]==='fit'){const sg=q.L2[1],d=LEN.th*Math.cos(rad(q.L1[0]))+LEN.sh*Math.cos(rad(q.L1[1])),a=Math.acos(Math.max(-1,Math.min(1,d/(LEN.th+LEN.sh))))*180/Math.PI*sg;q.L2=[a,a]}
  ['L1','L2'].forEach(k=>{if(q[k].length<3)q[k][2]=q[k][1]+90});
  return q}
const lr=(a,b,q)=>a+(b-a)*q,lra=(A,B,q)=>A.map((v,i)=>lr(v,B[i],q));
const mix=(A,B,q)=>({h:lra(A.h,B.h,q),t:lr(A.t,B.t,q),L1:lra(A.L1,B.L1,q),L2:lra(A.L2,B.L2,q),A1:lra(A.A1,B.A1,q),A2:lra(A.A2,B.A2,q),g:A.g,fv:A.fv});
function skel(p){
  const bd=p=>{const h=p.h,f=p.fv,s=mvp(h,p.t,LEN.t);
    const leg=(L,dx)=>{const hp=[h[0]+(f?dx:0),h[1]],k=mvp(hp,L[0],LEN.th),a=mvp(k,L[1],LEN.sh);return [hp,k,a,f?a:mvp(a,L[2],LEN.ft)]};
    const arm=(A,dx)=>{const sp=[s[0]+(f?dx:0),s[1]],e=mvp(sp,A[0],LEN.ua);return [sp,e,mvp(e,A[1],LEN.fa)]};
    return {T:[h,mvp(s,p.t,8)],hd:mvp(s,p.t,23),L1:leg(p.L1,8),L2:leg(p.L2,-8),A1:arm(p.A1,11),A2:arm(p.A2,-11)}};
  let S=bd(p);const g=p.g||'';
  if(g){const pts=[];if(g.includes('a'))pts.push(S.L1[2],S.L1[3],S.L2[2],S.L2[3]);if(g.includes('k'))pts.push(S.L1[1],S.L2[1]);if(g.includes('h'))pts.push(S.A1[2],S.A2[2]);if(g.includes('e'))pts.push(S.A1[1],S.A2[1]);
    const m=Math.max(...pts.map(x=>x[1]));S=bd(Object.assign({},p,{h:[p.h[0],p.h[1]-5.5-m]}))}
  return S}
const MV={},mk=(A,B,hl,m)=>({A:res(A),B:res(B),hl:hl||[],mk:m||'hip'});
const FR={fv:1,A1:[25,-120],A2:[-25,120]};
const LIE=PO({h:[0,-7],t:-90,L1:[135,38],L2:[131,34],A1:[92,92],A2:[95,95],g:''});
const pfl=mk(LIE,LIE);
['pf_hold','pf_quick','pf_elev','pf_sub','pf_pyr','pf_combo','pf_relax'].forEach(k=>MV[k]=pfl);
MV.pf_breath=mk(LIE,LIE,[],'belly');
MV.pf_stand=mk(PO({}),PO({}));
MV.ad_squeeze=mk(LIE,LIE,['L1','L2'],'knee');
const SL=o=>PO({h:[0,-7],t:-90,L1:[150,25],A1:[150,60],A2:[-100,-100],g:'',...o});
MV.ad_side=mk(SL({L2:[90,90]}),SL({L2:[130,130]}),['L2']);
const SU=o=>PO({...FR,...o});
MV.ad_sumo=MV.ad_sumohold=mk(SU({L1:[24,20],L2:[-24,-20]}),SU({L1:[76,-13],L2:[-76,13]}),['L1','L2']);
MV.cd_squat=mk(SU({L1:[24,20],L2:[-24,-20]}),SU({L1:[84,-20],L2:[-84,20]}),['L1','L2']);
MV.ad_cross=mk(PO({fv:1,L1:[30,30],L2:[-3,-3],A1:[18,12],A2:[-18,-12]}),PO({fv:1,L1:[-16,-16],L2:[-3,-3],A1:[18,12],A2:[-18,-12]}),['L1']);
MV.ad_lateral=MV.cd_sidelunge=mk(SU({L1:[2,2],L2:[-2,-2]}),SU({L1:[68,-8],L2:['fit',-1]}),['L1','L2']);
MV.ad_cossack=mk(SU({L1:[20,18],L2:[-20,-18]}),SU({L1:[80,-20],L2:['fit',-1]}),['L1','L2']);
MV.ad_bridge=mk(LIE,PO({h:[-9.4,-42],t:-60,L1:[95,29],L2:[93,31],A1:[92,92],A2:[95,95],g:''}),['L1','L2'],'knee');
MV.hf_march=MV.hf_iso=mk(PO({}),PO({L1:[96,-5],A1:[-28,-18],A2:[38,52]}),['L1']);
const SP=o=>PO({h:[0,-7],t:-90,L2:[135,38],L1:[90,90],A1:[92,92],A2:[95,95],g:'',...o});
MV.hf_slr=mk(SP({}),SP({L1:[132,132]}),['L1']);
const DB=o=>PO({h:[0,-7],t:-90,L1:[180,90],L2:[182,92],A1:[180,180],A2:[182,182],g:'',...o});
MV.hf_deadbug=mk(DB({}),DB({L1:[100,94],A2:[260,262]}),['L1','A2']);
const SE=o=>PO({h:[0,-7],t:-160,L1:[90,90],L2:[92,92],A1:[-5,-5],A2:[-8,-8],g:'',...o});
MV.hf_tuck=mk(SE({}),SE({t:-168,L1:[145,40],L2:[150,45]}),['L1','L2']);
MV.hf_rev=mk(PO({h:[0,-7],t:-90,L1:[180,90],L2:[183,93],A1:[92,92],A2:[95,95],g:''}),PO({h:[-6,-20],t:-79,L1:[200,100],L2:[203,103],A1:[92,92],A2:[95,95],g:''}),['L1','L2']);
const PL=o=>PO({h:[0,-42],t:-111,L1:[69,69],L2:[72,72],A1:[0,0],A2:[3,3],g:'ah',...o});
MV.hf_mtn=mk(PL({}),PL({L1:[-60,95]}),['L1']);
const VS=o=>PO({h:[0,-7],t:-150,A1:[100,100],A2:[102,102],g:'',...o});
MV.hf_vsit=mk(VS({t:-160,L1:[145,40],L2:[150,45]}),VS({L1:[128,128],L2:[125,125]}),['L1','L2']);
const KN=o=>PO({h:[0,-57],t:180,L1:[85,0],L2:[-8,-90,-90],A1:[8,10],A2:[0,12],g:'ak',...o});
MV.cd_hf=mk(KN({}),KN({h:[2,-57],t:185,L1:[80,0],L2:[-22,-90,-90],A1:[170,172],A2:[165,168]}),['L2']);
const LG=o=>PO({t:180,L1:[85,0],L2:['fit',-1],A1:[8,10],A2:[0,12],g:'a',...o});
MV.cd_lunge=mk(LG({}),LG({L1:[100,-5],t:184,A1:[172,174],A2:[168,170]}),['L2']);
const CH=o=>PO({h:[0,-14],t:180,L1:[64,-92,-90],L2:[66,-92,-90],A1:[5,8],A2:[2,6],g:'ak',...o});
MV.cd_child=mk(CH({}),CH({t:88,A1:[98,100],A2:[100,102]}));
MV.cd_happy=mk(PO({h:[0,-7],t:-90,L1:[185,150],L2:[188,152],A1:[130,170],A2:[132,172],g:''}),PO({h:[0,-7],t:-90,L1:[225,180],L2:[228,184],A1:[130,170],A2:[132,172],g:''}),['L1','L2']);

function fitOf(ex){
  if(ex._f)return ex._f;const M=MV[ex.id];let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
  [0,.5,1].forEach(q=>{const S=skel(mix(M.A,M.B,q));
    [...S.T,...S.L1,...S.L2,...S.A1,...S.A2].forEach(p=>{x0=Math.min(x0,p[0]-7);x1=Math.max(x1,p[0]+7);y0=Math.min(y0,p[1]-7);y1=Math.max(y1,p[1]+7)});
    x0=Math.min(x0,S.hd[0]-14);x1=Math.max(x1,S.hd[0]+14);y0=Math.min(y0,S.hd[1]-14);y1=Math.max(y1,S.hd[1]+14)});
  y1=Math.max(y1,2);
  const w=x1-x0,h=y1-y0,s=Math.min(1.45,230/w,205/h),cx=(x0+x1)/2,cy=(y0+y1)/2;
  return ex._f={s,tx:150-s*cx,ty:150-s*cy,x0,x1}}
const KS=['L2','A2','T','L1','A1'];
export const figParts=()=>'<line class="fl"/>'+KS.map(k=>`<g class="pt" data-k="${k}"><path class="o"/><path class="f"/></g>`).join('')+'<g class="hd"><circle class="o" r="15.5"/><circle class="f" r="13"/></g><circle class="mh"/><circle class="md" r="4"/>';
export function setFig(g,ex,q,pulse){
  let c=g._c;
  if(!c){c={pt:{}};g.querySelectorAll('.pt').forEach(e=>c.pt[e.dataset.k]=[e.children[0],e.children[1]]);const hd=g.querySelector('.hd');c.hd=[hd.children[0],hd.children[1]];c.fl=g.querySelector('.fl');c.mh=g.querySelector('.mh');c.md=g.querySelector('.md');g._c=c}
  const M=MV[ex.id],ft=fitOf(ex),p=mix(M.A,M.B,q),S=skel(p),tf=`translate(${ft.tx.toFixed(1)} ${ft.ty.toFixed(1)}) scale(${ft.s.toFixed(3)})`;
  if(g._tf!==tf){g.setAttribute('transform',tf);g._tf=tf;c.fl.setAttribute('x1',ft.x0-12);c.fl.setAttribute('x2',ft.x1+12);c.fl.setAttribute('y1',0);c.fl.setAttribute('y2',0)}
  const ac=BL[ex.b].c,path=a=>'M'+a.map(x=>x[0].toFixed(1)+' '+x[1].toFixed(1)).join('L');
  KS.forEach(k=>{const d=path(S[k]),[o,f]=c.pt[k];o.setAttribute('d',d);f.setAttribute('d',d);f.style.stroke=M.hl.includes(k)?ac:(!p.fv&&(k=='L2'||k=='A2')?'#9db8b0':'var(--ink)')});
  c.hd.forEach(e=>{e.setAttribute('cx',S.hd[0].toFixed(1));e.setAttribute('cy',S.hd[1].toFixed(1))});
  const m=M.mk=='knee'?S.L1[1]:M.mk=='belly'?mvp(S.T[0],p.t,28):S.T[0];
  [c.mh,c.md].forEach(e=>{e.setAttribute('cx',m[0].toFixed(1));e.setAttribute('cy',m[1].toFixed(1));e.style.fill=ac});
  c.mh.setAttribute('r',(9+15*Math.max(0,q)+(pulse||0)*20).toFixed(1))}
const RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
export const ease=x=>x<.5?2*x*x:1-((-2*x+2)**2)/2;
export const loopQ=t=>{const p=(t%4.4)/4.4;return p<.15?0:p<.5?ease((p-.15)/.35):p<.65?1:1-ease((p-.65)/.35)};
export const figSVG=(id,ph)=>`<svg class="fig" viewBox="0 0 300 300" data-ex="${id}" data-ph="${ph||0}" aria-hidden="true"><circle cx="150" cy="150" r="146" fill="#0f3236"/><g class="fg">${figParts()}</g></svg>`;

// Animasi kartu: hanya figur yang sedang terlihat di layar yang digambar (hemat baterai)
const seen=new Set();let raf=0,lastT=0;
const paint=(s,q)=>setFig(s.querySelector('.fg'),EX[s.dataset.ex],q);
const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?seen.add(e.target):seen.delete(e.target)),{rootMargin:'60px'}):null;
function tick(ts){
  raf=requestAnimationFrame(tick);if(ts-lastT<30)return;lastT=ts;
  seen.forEach(s=>paint(s,loopQ(ts/1000+(+s.dataset.ph))))}
// root = bagian halaman yang figurnya dianimasikan; null = berhenti
export function playFigs(root){
  cancelAnimationFrame(raf);raf=0;seen.clear();io&&io.disconnect();
  if(!root)return;
  const figs=root.querySelectorAll('svg.fig');figs.forEach(s=>paint(s,.9));
  if(RM||!figs.length)return;
  figs.forEach(s=>io?io.observe(s):seen.add(s));raf=requestAnimationFrame(tick)}
