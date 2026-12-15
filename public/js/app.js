// Latihan Inti Pria: tampilan & pemutar sesi. Data program ada di data.js, gambar gerakan di figure.js.
import {DAYS,MON,LVN,BL,EX,P0,key,fmt,plan,build,steps,mins} from './data.js';
import {figParts,setFig,figSVG,playFigs,loopQ,ease} from './figure.js';

const VERSION='v6';
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const today=()=>new Date();

/* ---------- data tersimpan (localStorage 'lip1') ---------- */
// level, lvCount = sesi penuh selesai di level ini, hist = {tanggal:{m:menit,t:tema}}, resume = sesi yang belum selesai
const load=()=>{try{return JSON.parse(localStorage.getItem('lip1'))||{}}catch(e){return{}}};
const S=Object.assign({level:1,lvCount:0,sound:true,voice:true,short:false,rem:'06:30',hist:{},resume:null},load());
const save=()=>{try{localStorage.setItem('lip1',JSON.stringify(S))}catch(e){}};
const stage=()=>Math.min(3,Math.floor((S.lvCount||0)/6));
const cfg=()=>({level:S.level,stage:stage(),short:S.short});
const planOf=d=>plan(d,cfg());

/* ---------- halaman ---------- */
let view=today(),curV='today';
const BLOCKS=Object.keys(BL);
const blockHTML=(b,n,cards)=>`<div class="block"><div class="bh"><i class="dot" style="background:${BL[b].c}"></i><h3>${BL[b].n}</h3><span>${n} gerakan</span></div><div class="cards">${cards}</div></div>`;
const cardHTML=(ex,P,ph,extra)=>`<article class="card" style="--c:${BL[ex.b].c}">${figSVG(ex.id,ph)}<div class="ct"><h4>${esc(ex.n)}</h4><div class="rx">${build(ex,P).txt}</div><p>${esc(ex.d)}</p></div><div class="cx">${extra}</div></article>`;
const howHTML=ex=>ex.how.map(x=>`<li>${esc(x)}</li>`).join('');
const toggle=(id,on,txt)=>`<label class="tog"><input type="checkbox" data-set="${id}" ${on?'checked':''}> ${txt}</label>`;

function heroArt(){
  const c=$('#art').cloneNode(true);c.querySelector('#gFig').remove();c.querySelector('#gPelvis').style.display='';c.removeAttribute('id');
  c.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));c.querySelectorAll('.sling').forEach(e=>e.setAttribute('d','M94 222 Q160 212 222 228'));
  c.querySelectorAll('circle')[2].setAttribute('stroke-dashoffset','240');return c.outerHTML}
function renderToday(){
  const pl=planOf(view),isT=key(view)==key(today()),done=S.hist[key(view)],p=stage(),rs=resumable();
  let h='';
  if(rs)h+=`<div class="notice">Sesi belum selesai: ${esc(rs.pl.t.n)}, gerakan ${rs.ei+1} dari ${rs.pl.items.length}<button class="btn small" id="resume">Lanjutkan</button></div>`;
  if(!isT)h+=`<div class="notice">Melihat program ${fmt(view)}<button class="btn small" id="backT">Kembali ke hari ini</button></div>`;
  if(p==3&&S.level<3)h+=`<div class="notice">Kamu sudah di tahap terakhir (4/4). Siap naik ke ${LVN[S.level+1]}?<button class="btn small" id="lvUp">Naik level</button></div>`;
  h+=`<section class="hero"><div><div class="date">${fmt(view)}${done?' · <span class="ok">Selesai</span>':''}</div><h2>${pl.t.n}</h2><p>${pl.t.d}</p>
  <div class="chips"><span class="chip">± ${mins(pl)} menit</span><span class="chip">${pl.items.length} gerakan</span><span class="chip">Tanpa alat</span><span class="chip">${LVN[S.level]} · tahap ${p+1}/4</span></div>
  <button class="btn go" data-start="0">${done?'Ulangi sesi':'Mulai sesi'}</button></div><div class="heroart">${heroArt()}</div></section>
  <div class="settings"><span>Level</span><div class="seg">${[1,2,3].map(l=>`<button data-lv="${l}" aria-pressed="${S.level==l}">${LVN[l]}</button>`).join('')}</div>
  ${toggle('short',S.short,'Versi singkat')}${toggle('sound',S.sound,'Bunyi')}${toggle('voice',S.voice,'Suara pemandu')}</div>`;
  BLOCKS.forEach(b=>{
    const its=pl.items.map((it,i)=>({...it,i})).filter(it=>it.ex.b==b);if(!its.length)return;
    h+=blockHTML(b,its.length,its.map((it,ix)=>cardHTML(it.ex,pl.P,ix*.7,`<details><summary>Cara melakukan</summary><ol>${howHTML(it.ex)}</ol></details><button class="btn ghost small" data-start="${it.i}">Mulai dari sini</button>`)).join(''))});
  $('#v-today').innerHTML=h;watchHero(done)}
// Tombol "Mulai sesi" mengambang muncul saat tombol utama di atas sudah tergulir keluar layar
let heroIO=null;
function watchHero(done){
  const fab=$('#fab'),btn=$('#v-today .hero .go');
  fab.textContent=done?'▶ Ulangi sesi':'▶ Mulai sesi';fab.hidden=true;
  if(heroIO)heroIO.disconnect();
  if(!btn||!('IntersectionObserver' in window))return;
  heroIO=new IntersectionObserver(es=>{fab.hidden=!(curV=='today'&&!run&&!es[0].isIntersecting)});heroIO.observe(btn)}
const monday=d=>{const m=new Date(d);m.setDate(d.getDate()-((d.getDay()+6)%7));return m};
const addDays=(d,n)=>{const x=new Date(d);x.setDate(d.getDate()+n);return x};
function renderWeek(){
  const t0=today(),mon=monday(t0);
  $('#v-week').innerHTML='<div class="week">'+[0,1,2,3,4,5,6].map(i=>{const d=addDays(mon,i),pl=planOf(d),k=key(d);
    return `<button class="wrow ${k==key(t0)?'today':''}" data-day="${k}"><div><b>${DAYS[d.getDay()]}</b><small>${d.getDate()} ${MON[d.getMonth()]}</small></div><div><b>${pl.t.n}</b><small>${pl.items.map(x=>x.ex.n).slice(0,4).join(' · ')}…</small></div><div>${S.hist[k]?'<span class="ok">✓ Selesai</span>':`<small>${mins(pl)} mnt</small>`}</div></button>`}).join('')+'</div><p class="fine">Ketuk satu hari untuk melihat atau memulai programnya.</p>'}
function streak(){let d=today(),n=0;if(!S.hist[key(d)])d=addDays(d,-1);while(S.hist[key(d)]){n++;d=addDays(d,-1)}return n}
function renderHist(){
  const ks=Object.keys(S.hist),tot=ks.reduce((a,k)=>a+(+S.hist[k].m||0),0),t0=today(),start=addDays(monday(t0),-28);
  let cal=['Sn','Sl','Rb','Km','Jm','Sb','Mg'].map(x=>`<div class="h">${x}</div>`).join('');
  for(let i=0;i<35;i++){const d=addDays(start,i),k=key(d);cal+=`<div class="${S.hist[k]?'on':''} ${k==key(t0)?'now':''}">${d>t0?'':d.getDate()}</div>`}
  const stat=(v,t)=>`<div class="stat"><b>${v}</b><span>${t}</span></div>`;
  $('#v-hist').innerHTML=`<div class="stats">${stat(streak(),'hari beruntun')}${stat(ks.length,'sesi selesai')}${stat(tot,'menit total')}${stat(stage()+1+'/4','tahap '+LVN[S.level])}</div><div class="cal">${cal}</div>`+
    (ks.length?'':'<div class="empty">Belum ada sesi. Selesaikan sesi pertamamu hari ini, kotak kalender akan terisi hijau.</div>')+
    `<div class="block"><div class="bh"><h3>Pengingat harian</h3></div><div class="settings"><input type="time" id="remT" value="${esc(S.rem)}" aria-label="Jam pengingat"><button class="btn ghost small" id="remBtn">Pasang di kalender HP</button></div><p class="fine">Kalender HP akan berbunyi tiap hari di jam ini. Untuk berhenti, hapus acara “Latihan Inti” di kalender.</p></div>`+
    `<div class="block"><div class="bh"><h3>Cadangan</h3></div><div class="settings"><button class="btn ghost small" id="bkOut">Simpan cadangan</button><button class="btn ghost small" id="bkIn">Pulihkan cadangan</button><button class="btn ghost small" id="reset">Hapus semua riwayat</button></div><p class="fine">Riwayat hanya ada di browser ini. Simpan cadangan sesekali supaya tidak hilang saat ganti HP atau data browser terhapus.</p></div>`}
function renderMove(){
  const P=P0(S.level,stage(),false,false);let n=0;
  $('#v-move').innerHTML='<p class="fine" style="margin:0 0 4px">Semua gerakan tanpa alat dan bisa dilakukan di mana saja, cukup lantai yang rata. Ketuk Latihan untuk mencoba satu gerakan saja.</p>'+
    BLOCKS.map(b=>{const xs=Object.values(EX).filter(x=>x.b===b);
      return blockHTML(b,xs.length,xs.map(ex=>cardHTML(ex,P,(n++)*.5,`<ol class="stp">${howHTML(ex)}</ol>${ex.min>1?`<span class="chip">Level ${LVN[ex.min]}+</span>`:''}<button class="btn ghost small" data-one="${ex.id}">Latihan gerakan ini</button>`)).join(''))}).join('')}

const RENDER={today:renderToday,week:renderWeek,move:renderMove,hist:renderHist};
function show(v){
  curV=v;$('#fab').hidden=true;
  document.querySelectorAll('.tab').forEach(b=>{const on=b.dataset.v==v;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;$('#v-'+b.dataset.v).hidden=!on});
  refresh();window.scrollTo(0,0)}
function refresh(){if(RENDER[curV])RENDER[curV]();playFigs(curV=='today'||curV=='move'?$('#v-'+curV):null)}

/* ---------- cadangan & pengingat ---------- */
function saveAs(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1e4)}
function backupOut(){saveAs(new Blob([JSON.stringify({app:'pctrain',v:1,at:new Date().toISOString(),data:{...S,resume:null}},null,1)],{type:'application/json'}),'latihan-inti-'+key(today())+'.json')}
function backupIn(){
  const i=document.createElement('input');i.type='file';i.accept='application/json,.json';
  i.onchange=()=>{const f=i.files&&i.files[0];if(!f)return;f.text().then(txt=>{
    const j=JSON.parse(txt),d=j&&j.app==='pctrain'?j.data:null;
    if(!d||!d.hist||typeof d.hist!=='object'||![1,2,3].includes(d.level))throw 0;
    // Gabung: riwayat dari cadangan ditambahkan, yang sudah ada di HP ini tetap disimpan
    const old={};for(const k in d.hist)if(/^\d{4}-\d\d-\d\d$/.test(k)&&d.hist[k])old[k]={m:Math.max(0,Math.round(+d.hist[k].m||0)),t:String(d.hist[k].t||'').slice(0,40),...(d.hist[k].s?{s:1}:{})};
    S.hist={...old,...S.hist};S.lvCount=Math.max(+d.lvCount||0,S.level==d.level?S.lvCount||0:0);S.level=d.level;
    save();refresh();alert('Cadangan dipulihkan: '+Object.keys(S.hist).length+' sesi.')
  }).catch(()=>alert('File cadangan tidak valid.'))};i.click()}
function addReminder(){
  const t=$('#remT').value;if(!/^\d\d:\d\d$/.test(t))return;S.rem=t;save();
  const d=today(),[h,m]=t.split(':').map(Number);d.setHours(h,m,0,0);if(d<=today())d.setDate(d.getDate()+1);
  const st=x=>key(x).replace(/-/g,'')+'T'+String(x.getHours()).padStart(2,'0')+String(x.getMinutes()).padStart(2,'0')+'00';
  const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Latihan Inti//ID','BEGIN:VEVENT','UID:latihan-inti-'+Date.now(),'DTSTAMP:'+new Date().toISOString().replace(/[-:]|\.\d{3}/g,''),
    'DTSTART:'+st(d),'DTEND:'+st(new Date(+d+9e5)),'RRULE:FREQ=DAILY','SUMMARY:Latihan Inti','BEGIN:VALARM','TRIGGER:PT0M','ACTION:DISPLAY','DESCRIPTION:Latihan Inti','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
  location.href='data:text/calendar;charset=utf-8,'+encodeURIComponent(ics)}

/* ---------- tombol ---------- */
const setLevel=L=>{if(L!=S.level){S.level=L;S.lvCount=0;save()}refresh()};
const ACT={
  fab:()=>startSession(0),resume:resumeSession,backT:()=>{view=today();refresh()},lvUp:()=>setLevel(S.level+1),
  bkOut:backupOut,bkIn:backupIn,remBtn:addReminder,
  reset:b=>{if(b.dataset.sure){S.hist={};S.lvCount=0;S.resume=null;save();refresh()}else{b.dataset.sure=1;b.textContent='Ketuk lagi untuk menghapus'}}};
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const D=b.dataset;
  if(D.v)show(D.v);
  else if(D.one)startOne(D.one);
  else if(D.start!=null)startSession(+D.start);
  else if(D.lv)setLevel(+D.lv);
  else if(D.day){const[y,m,d]=D.day.split('-').map(Number);view=new Date(y,m-1,d);show('today')}
  else if(ACT[b.id])ACT[b.id](b)});
document.addEventListener('change',e=>{const k=e.target.dataset.set;if(!k)return;S[k]=e.target.checked;save();if(k=='short')refresh()});
$('nav').addEventListener('keydown',e=>{
  const tabs=[...document.querySelectorAll('.tab')],i=tabs.indexOf(document.activeElement);if(i<0)return;
  const n={ArrowRight:(i+1)%tabs.length,ArrowLeft:(i+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1}[e.key];
  if(n==null)return;e.preventDefault();tabs[n].focus();show(tabs[n].dataset.v)});

/* ---------- bunyi, suara, layar ---------- */
let actx=null,wl=null,idVoice=null;
function beep(f,ms,v){if(!S.sound||!actx)return;try{const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=f;o.type='sine';g.gain.setValueAtTime(v||.18,actx.currentTime);g.gain.exponentialRampToValueAtTime(.001,actx.currentTime+ms/1000);o.connect(g).connect(actx.destination);o.start();o.stop(actx.currentTime+ms/1000)}catch(e){}}
const wakeAudio=()=>{try{actx=actx||new(window.AudioContext||window.webkitAudioContext)();actx.resume()}catch(e){}};
const hush=()=>{try{speechSynthesis.cancel()}catch(e){}};
function say(t){if(!S.voice||!window.speechSynthesis)return;try{hush();const u=new SpeechSynthesisUtterance(t);u.lang='id-ID';if(idVoice)u.voice=idVoice;u.rate=1.05;speechSynthesis.speak(u)}catch(e){}}
function pickVoice(){try{idVoice=speechSynthesis.getVoices().find(v=>/^id/i.test(v.lang))||null}catch(e){}}
if(window.speechSynthesis){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
const lockScreen=()=>{try{navigator.wakeLock&&navigator.wakeLock.request('screen').then(w=>wl=w).catch(()=>{})}catch(e){}};

/* ---------- pemutar sesi ---------- */
// run = {pl, st: semua langkah, cum: detik mulai tiap langkah, i: langkah sekarang, t: detik di langkah ini, act: detik yang benar-benar dijalani, one: latihan satu gerakan}
let run=null,raf=0,last=0,wasPlaying=false;
const cur=()=>run.st[run.i];
const icoPlay='<path d="M7 4l13 8-13 8z"/>',icoPause='<path d="M7 4h3v16H7zM14 4h3v16h-3z"/>';
function startSession(from,o={}){
  wakeAudio();
  const pl=o.pl||planOf(view),st=steps(pl);let tot=0;const cum=st.map(s=>{const c=tot;tot+=s.d;return c});
  run={pl,st,cum,tot,i:Math.max(0,st.findIndex(s=>s.ei>=from)),t:0,act:o.act||0,play:true,tick:-1,one:!!o.one,day:o.day||key(view),cfg:o.cfg||cfg()};
  playFigs(null);$('#fab').hidden=true;$('#quit').hidden=true;$('#player').classList.remove('fin');
  try{history.pushState({p:1},'')}catch(e){}
  $('#player').classList.add('open');$('#pMain').style.display='flex';$('#done').style.display='none';document.body.style.overflow='hidden';
  lockScreen();setTog();enter();last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)}
function startOne(id){const ex=EX[id];startSession(0,{one:true,pl:{t:{n:ex.n},P:P0(S.level,stage(),false,false),items:[{id,ex}]}})}
// Sesi yang ditinggal di tengah disimpan dan bisa dilanjutkan di hari yang sama
function keepResume(){if(!run||run.one||run.fin)return;S.resume=run.act>=20?{d:key(today()),day:run.day,cfg:run.cfg,ei:cur().ei,act:Math.round(run.act)}:null;save()}
function resumable(){
  const r=S.resume;if(!r||r.d!=key(today()))return null;
  try{const[y,m,d]=r.day.split('-').map(Number),pl=plan(new Date(y,m-1,d),r.cfg);return pl.items[r.ei]?{...r,pl}:null}catch(e){return null}}
function resumeSession(){const r=resumable();if(r)startSession(r.ei,r)}
function closeP(to){
  if(!run)return;keepResume();const back=typeof to=='string'?to:run.one?'move':'today';run=null;
  $('#quit').hidden=true;$('#player').classList.remove('paused','open');document.body.style.overflow='';
  if(history.state&&history.state.p){try{history.back()}catch(e){}}
  cancelAnimationFrame(raf);hush();try{wl&&wl.release();wl=null}catch(e){}show(back)}
function enter(){
  const s=cur(),ex=run.pl.items[s.ei].ex,bl=BL[ex.b],n=run.pl.items.length,pfw=ex.b==='pf'&&!s.prep,rest=s.lb.startsWith('Istirahat');run.tick=-1;
  $('#pBlk').textContent=bl.n;$('#pBlk').style.setProperty('--c',bl.c);$('#pStep').textContent='Gerakan '+(s.ei+1)+' dari '+n;
  $('#exName').textContent=ex.n;
  $('#repInfo').textContent=s.prep?build(ex,run.pl.P).txt:[s.rep?`Rep ${s.rep}/${s.reps}`:'',s.sets>1?`Set ${s.set}/${s.sets}`:'',s.side?`Sisi ${s.side.toLowerCase()}`:''].filter(Boolean).join(' · ');
  $('#cue').innerHTML=s.prep?`${esc(ex.d)}<ol>${howHTML(ex)}</ol>`:esc(s.cue);
  const nx=run.st[run.i+1];$('#next').textContent=nx?'Berikutnya: '+(nx.prep?run.pl.items[nx.ei].ex.n:nx.lb):'Terakhir';
  $('#gPelvis').style.display=pfw?'':'none';$('#gFig').style.display=pfw?'none':'';$('#meter').style.visibility=pfw?'visible':'hidden';
  const up=s.b>s.a||(s.a>=1.5&&s.a==s.b);
  $('#phase').textContent=s.lb.toUpperCase();$('#phase').style.color=s.prep?'var(--yel)':rest||s.lb=='Ganti sisi'?'var(--mute)':up?bl.c:'var(--ink)';$('#ring').style.stroke=s.prep?'var(--yel)':bl.c;
  if(s.prep){beep(660,160);say(ex.n)}
  else if(s.lb=='Ganti sisi'){beep(660,160);say('Ganti sisi kanan')}
  else{const fast=s.d<1.5;beep(s.b>s.a?880:s.b<s.a?520:rest?440:760,fast?70:160,fast?.12:.18);if(!fast)say(s.lb)}
  if(navigator.vibrate&&s.d>=1.5)try{navigator.vibrate(40)}catch(e){}}
function step(dir){
  if(!run)return;const ei=cur().ei,first=x=>run.st.findIndex(s=>s.ei==x);let to;
  if(dir>0)to=first(ei+1);else to=run.i-first(ei)<3&&ei>0?first(ei-1):first(ei);
  if(to<0)return finish();run.i=to;run.t=0;enter()}
function finish(){
  cancelAnimationFrame(raf);run.fin=true;$('#player').classList.add('fin');
  // Dicatat di tanggal sesi benar-benar dikerjakan; dihitung hanya kalau minimal separuh waktu sesi penuh dijalani.
  // Versi singkat mengisi kalender, tapi tahap hanya naik dari sesi penuh.
  const m=Math.max(1,Math.round(run.act/60)),k=key(today()),old=S.hist[k],ok=!run.one&&run.act>=run.tot*.5,full=!run.cfg.short;
  if(!run.one)S.resume=null;
  if(ok){if(full&&(!old||old.s))S.lvCount=(S.lvCount||0)+1;S.hist[k]={m:Math.max(m,(old&&old.m)||0),t:run.pl.t.n};if(!full&&(!old||old.s))S.hist[k].s=1}
  save();beep(880,200);setTimeout(()=>beep(1175,300),220);say('Sesi selesai. Kerja bagus.');
  $('#pMain').style.display='none';$('#done').style.display='block';$('#doneHist').hidden=!ok;
  $('#doneChips').innerHTML=`<span class="chip">${m} menit</span><span class="chip">${run.pl.items.length} gerakan</span>`+(ok?`<span class="chip">${streak()} hari beruntun</span>`:'');
  $('#doneTxt').textContent=run.one?`${run.pl.t.n} selesai. Ini latihan satu gerakan, tidak dihitung sebagai sesi harian.`:ok?`${run.pl.t.n}${full?'':' versi singkat'} · sekitar ${m} menit. Besok programnya berganti.`:`Sebagian besar sesi dilewati, jadi tidak dicatat sebagai sesi harian. Jalankan minimal separuhnya supaya terhitung.`}
function loop(ts){
  if(!run||run.fin)return;const dt=Math.min(.1,(ts-last)/1000);last=ts;
  if(run.play){run.t+=dt;run.act+=dt;while(run.t>=cur().d){run.t-=cur().d;if(++run.i>=run.st.length){run.i--;return finish()}enter()}}
  draw();raf=requestAnimationFrame(loop)}
const RING=829.4;
function draw(){
  const s=cur(),ex=run.pl.items[s.ei].ex,ri=Math.ceil(Math.max(0,s.d-run.t));
  const lv=s.a==s.b?s.a:s.a+(s.b-s.a)*ease(Math.min(1,run.t/(s.r||s.d)));
  $('#count').textContent=s.d<1.5?'':ri;
  if(s.d>=4&&ri<=3&&ri>0&&ri!=run.tick){run.tick=ri;beep(1200,40,.08)}
  $('#ring').setAttribute('stroke-dashoffset',(RING*(1-run.t/s.d)).toFixed(1));
  const done=run.cum[run.i]+run.t,lf=Math.max(0,Math.ceil(run.tot-done));
  $('#pProg').style.width=(done/run.tot*100).toFixed(1)+'%';$('#pLeft').textContent='sisa '+Math.floor(lf/60)+':'+String(lf%60).padStart(2,'0');
  if(ex.b==='pf'&&!s.prep){
    const y=(268-lv*19.3).toFixed(1),up=Math.max(0,lv)*2,d=`M94 ${222-up} Q160 ${y} 222 ${228-up}`;
    $('#sling').setAttribute('d',d);$('#sling2').setAttribute('d',d);$('#blad').setAttribute('transform',`translate(0 ${(-lv*5).toFixed(1)})`);$('#knob').style.bottom=Math.max(0,Math.min(100,(lv+1)/4*100))+'%'}
  else setFig($('#gFig'),ex,s.prep?loopQ(run.t):Math.max(0,Math.min(1,lv/3)),ex.k==='stretch'&&!s.prep?.12*Math.sin(run.t*1.6):0)}
function setTog(){$('#player').classList.toggle('paused',!!run&&!run.play&&$('#quit').hidden);$('#pSnd').classList.toggle('off',!S.sound);$('#pVoice').classList.toggle('off',!S.voice);$('#playIco').innerHTML=run&&run.play?icoPause:icoPlay}
function playPause(){if(!run)return;run.play=!run.play;wakeAudio();if(!run.play)hush();setTog()}
function askQuit(){if(!run||!$('#quit').hidden)return;wasPlaying=run.play;run.play=false;hush();$('#qP').textContent=run.one?'Latihan satu gerakan ini akan dihentikan.':'Sesi bisa dilanjutkan lagi hari ini dari gerakan yang sama.';$('#quit').hidden=false;setTog();$('#qStay').focus()}
function stay(){$('#quit').hidden=true;if(run){run.play=wasPlaying;last=performance.now();wakeAudio()}setTog()}

$('#pPlay').onclick=playPause;$('.stage').onclick=()=>{if($('#quit').hidden)playPause()};
$('#pNext').onclick=()=>step(1);$('#pPrev').onclick=()=>step(-1);
$('#pClose').onclick=()=>run&&!run.fin?askQuit():closeP();
$('#qStay').onclick=stay;$('#qLeave').onclick=closeP;$('#doneBtn').onclick=closeP;$('#doneHist').onclick=()=>closeP('hist');
$('#pSnd').onclick=()=>{S.sound=!S.sound;save();setTog()};
$('#pVoice').onclick=()=>{S.voice=!S.voice;save();if(!S.voice)hush();setTog()};
// Tombol Kembali di HP / Esc / spasi / panah
addEventListener('popstate',()=>{if(run&&!run.fin){try{history.pushState({p:1},'')}catch(e){}askQuit()}else if(run)closeP()});
addEventListener('keydown',e=>{
  if(!run)return;
  if(e.key=='Escape'){e.preventDefault();$('#quit').hidden?(run.fin?closeP():askQuit()):stay();return}
  if(!$('#quit').hidden||run.fin)return;
  if(e.key==' '&&!/^(BUTTON|INPUT)$/.test(document.activeElement.tagName)){e.preventDefault();playPause()}
  else if(e.key=='ArrowRight')step(1);else if(e.key=='ArrowLeft')step(-1)});

let lastDay=key(today());
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){if(run&&!run.fin){run.play=false;hush();keepResume();setTog()}return}
  if(run&&!run.fin)lockScreen();
  // App dibiarkan terbuka melewati tengah malam: pindah ke program hari baru
  const k=key(today());if(k!=lastDay){if(key(view)==lastDay)view=today();lastDay=k;if(!run)show(curV)}});

$('#gFig').innerHTML=figParts();$('#ver').textContent=VERSION;show('today');
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}));
