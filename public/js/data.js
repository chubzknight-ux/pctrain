// Data & susunan program latihan (tanpa tampilan): daftar gerakan, program harian, langkah tiap sesi.

export const DAYS=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
export const MON=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
export const key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const dnum=d=>Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);
export const fmt=d=>DAYS[d.getDay()]+', '+d.getDate()+' '+MON[d.getMonth()];
export const LVN=['','Pemula','Menengah','Lanjut'];
export const BL={pf:{n:'Dasar Panggul',c:'var(--mint)'},ad:{n:'Adduktor',c:'var(--yel)'},hf:{n:'Hip Flexor',c:'var(--coral)'},cd:{n:'Pendinginan',c:'var(--cd)'}};

const TH={
0:{n:'Pemulihan',d:'Hari ringan: fokus merilekskan dasar panggul dan melenturkan pinggul. Otot tumbuh saat pulih.',pf:['pf_breath','pf_relax','pf_sub'],k:[1,1,3]},
1:{n:'Kekuatan',d:'Kontraksi maksimal dengan tahanan penuh. Fondasi kekuatan dan kekerasan.',pf:['pf_hold',['pf_stand','pf_combo'],'pf_relax'],k:[2,2,2]},
2:{n:'Kecepatan',d:'Kontraksi cepat dan tajam untuk melatih refleks otot saat dibutuhkan.',pf:['pf_quick',['pf_combo','pf_hold'],'pf_relax'],k:[2,2,2]},
3:{n:'Daya Tahan',d:'Tahanan panjang di intensitas sedang. Melatih stamina supaya tidak cepat lelah.',pf:['pf_sub',['pf_hold','pf_stand'],'pf_relax'],k:[2,2,2]},
4:{n:'Kontrol',d:'Naik-turun bertahap seperti lift. Melatih kendali halus, kunci untuk bisa menahan diri.',pf:['pf_elev',['pf_quick','pf_sub'],'pf_relax'],k:[2,2,2]},
5:{n:'Power',d:'Piramida tahanan dan ledakan cepat. Sesi paling menantang minggu ini.',pf:['pf_pyr','pf_quick','pf_relax'],k:[2,2,2]},
6:{n:'Kombinasi',d:'Semua kemampuan dalam satu sesi: kuat, cepat, terkendali.',pf:[['pf_hold','pf_stand'],'pf_elev','pf_combo','pf_relax'],k:[2,2,2]}};

// Takaran latihan: L = level 1-3, p = tahap 0-3, rec = hari pemulihan, short = versi singkat (1 set, gerakan lebih sedikit)
export const P0=(L,p,rec,short)=>({L,p,rec,short,hold:Math.min(10,[0,5,8,10][L]+p),reps:[0,8,10,12][L]+p,sets:rec?1:[0,1,2,3][L],quick:[0,10,15,20][L]+p*2,sub:[0,15,20,30][L]+p*5-(rec?5:0),st:[0,30,40,45][L],rm:[0,1.5,1,1][L]});
const at=(a,P)=>a[P.L];
export const EX={
pf_hold:{n:'Tahan Kuat',b:'pf',k:'kegel',d:'Kontraksi maksimal lalu tahan. Seperti menahan kencing dan buang angin sekaligus.',how:['Berbaring, lutut ditekuk, napas santai.','Angkat dasar panggul ke atas-dalam sekuat mungkin.','Tahan sambil tetap bernapas, lalu lepaskan penuh.'],rx:P=>({sets:P.sets,reps:P.reps,hold:P.hold,rest:Math.ceil(P.hold*P.rm)})},
pf_stand:{n:'Kegel Berdiri',b:'pf',k:'kegel',d:'Tahan kuat dalam posisi berdiri, melawan gravitasi seperti kondisi sehari-hari.',how:['Berdiri, kaki selebar pinggul, lutut tidak dikunci.','Kencangkan dasar panggul tanpa meremas pantat.','Tahan, lalu lepas pelan.'],rx:P=>({sets:Math.max(1,P.sets-1),reps:P.reps,hold:Math.max(5,P.hold-2),rest:Math.ceil(Math.max(5,P.hold-2)*P.rm)})},
pf_quick:{n:'Kedipan Cepat',b:'pf',k:'quick',d:'Kencang-lepas secepat mungkin. Melatih serat otot cepat untuk refleks.',how:['Kencangkan sekuat dan secepat mungkin.','Langsung lepas penuh.','Jaga ritme, jangan sampai otot setengah tegang terus.'],rx:P=>({sets:P.sets,reps:P.quick,on:1,off:P.L==1?1.5:1})},
pf_elev:{n:'Lift 3 Lantai',b:'pf',k:'elev',d:'Naikkan kontraksi bertahap 30%, 60%, 100%, lalu turunkan bertahap.',how:['Lantai 1: kencangkan sedikit.','Lantai 2: tambah, lantai 3: penuh dan tahan.','Turunkan lantai demi lantai, jangan langsung jatuh.'],rx:P=>({sets:Math.max(1,P.sets-1),reps:at([0,5,6,8],P)+P.p,hold:Math.min(6,3+P.L),rest:6})},
pf_sub:{n:'Tahan Panjang 50%',b:'pf',k:'sub',d:'Kontraksi setengah tenaga yang ditahan lama. Melatih stamina dasar panggul.',how:['Kencangkan sekitar setengah tenaga.','Tahan stabil, napas tetap normal.','Kalau mulai bergetar, lepas lebih awal.'],rx:P=>({sets:1,reps:P.rec?3:at([0,3,4,5],P),hold:P.sub,rest:10})},
pf_pyr:{n:'Piramida',b:'pf',k:'pyr',d:'Durasi tahan naik lalu turun. Kekuatan dan daya tahan dalam satu rangkaian.',how:['Tiap rep: kencang penuh, tahan sesuai hitungan.','Istirahat sama panjang dengan tahanannya.','Fokus kualitas di puncak piramida.'],rx:P=>({sets:P.L==3?2:1,holds:[null,[3,5,7,5,3],[3,5,7,9,7,5,3],[4,6,8,10,8,6,4]][P.L]})},
pf_combo:{n:'Tahan + Kedip',b:'pf',k:'combo',d:'Tahan kuat, lalu 3 kedipan ekstra di puncak. Melatih kunci ulang saat sudah lelah.',how:['Kencangkan penuh dan tahan.','Di akhir: kendurkan sedikit, kunci lagi, 3 kali.','Lepas penuh lalu istirahat.'],rx:P=>({sets:Math.max(1,P.sets-1),reps:Math.max(5,P.reps-3),hold:Math.max(4,P.hold-2),rest:Math.ceil(Math.max(4,P.hold-2)*P.rm)})},
pf_relax:{n:'Reverse Kegel',b:'pf',k:'relax',d:'Kebalikan kegel: biarkan dasar panggul turun dan melebar saat tarik napas. Penting untuk kontrol dan mencegah otot terlalu tegang.',how:['Tarik napas ke perut, rasakan area perineum turun dan mengembang.','Tidak mengejan, cukup dibiarkan rileks.','Buang napas, otot kembali netral sendiri.'],rx:P=>({reps:P.rec?10:6})},
pf_breath:{n:'Napas Diafragma',b:'pf',k:'relax',d:'Napas dalam yang menyelaraskan diafragma dan dasar panggul.',how:['Satu tangan di dada, satu di perut.','Tarik napas: perut naik, dada diam.','Buang napas pelan lewat mulut.'],rx:P=>({reps:8})},
ad_squeeze:{n:'Jepit Lutut',b:'ad',k:'iso',d:'Berbaring, lutut ditekuk. Rapatkan dan tekan kedua lutut satu sama lain sekuat mungkin.',how:['Berbaring telentang, lutut ditekuk, telapak kaki menapak.','Rapatkan kedua lutut dan tekan sekuat mungkin, seolah menjepit sesuatu.','Napas tetap jalan, lalu lepas pelan.'],rx:P=>({sets:P.sets,reps:P.reps,hold:P.hold,rest:5})},
ad_side:{n:'Angkat Kaki Dalam',b:'ad',k:'tempo',side:1,d:'Tidur miring, kaki atas ditekuk ke depan, angkat kaki bawah yang lurus.',how:['Tidur miring, kaki atas menyilang ke depan.','Angkat kaki bawah lurus setinggi mungkin.','Turunkan pelan tanpa menyentuh lantai.'],rx:P=>({sets:P.sets,reps:at([0,8,12,15],P)+P.p,tempo:[['Angkat',2,0,3,'Angkat kaki bawah'],['Tahan',1,3,3,'Rasakan paha dalam'],['Turun',3,3,0,'Turunkan pelan']]})},
ad_sumo:{n:'Sumo Squat',b:'ad',k:'tempo',d:'Kaki lebar, ujung kaki menghadap keluar. Turun pelan, dorong naik dari paha dalam.',how:['Kaki lebih lebar dari bahu, jari kaki serong keluar.','Turun pelan, lutut searah jari kaki.','Naik sambil meremas paha dalam.'],rx:P=>({sets:P.sets,reps:at([0,10,12,15],P)+P.p,tempo:[['Turun',3,0,3,'Punggung tegak'],['Tahan',1,3,3,'Lutut terbuka'],['Naik',2,3,0,'Remas paha dalam']]})},
ad_bridge:{n:'Bridge + Rapatkan Lutut',b:'ad',k:'tempo',d:'Glute bridge sambil merapatkan lutut. Paha dalam, bokong dan dasar panggul bekerja bareng.',how:['Berbaring, lutut ditekuk, kaki selebar pinggul.','Angkat pinggul sambil merapatkan lutut dan kencangkan dasar panggul.','Turunkan ruas demi ruas.'],rx:P=>({sets:P.sets,reps:P.reps,tempo:[['Angkat + rapatkan',2,0,3,'Pinggul naik, lutut dirapatkan'],['Tahan',P.hold>6?3:2,3,3,'Kencangkan juga dasar panggul'],['Turun',3,3,0,'Turun pelan']]})},
ad_cross:{n:'Silang Kaki Berdiri',b:'ad',k:'tempo',side:1,d:'Berdiri di satu kaki, ayunkan kaki satunya menyilang di depan lalu buka lagi.',how:['Berdiri tegak di satu kaki, tangan di pinggang.','Ayunkan kaki satunya menyilang di depan kaki tumpu.','Kembalikan pelan ke samping, rasakan paha dalam.'],rx:P=>({sets:P.sets,reps:at([0,8,10,12],P)+P.p,tempo:[['Silang ke dalam',2,0,3,'Paha dalam mengencang'],['Tahan',1,3,3,'Badan tegak'],['Buka ke luar',2,3,0,'Pelan']]})},
ad_lateral:{n:'Lateral Lunge',b:'ad',k:'tempo',side:1,min:2,d:'Langkah lebar ke samping, duduk di satu kaki, kaki lain lurus.',how:['Berdiri, langkah lebar ke samping.','Tekuk lutut kaki yang melangkah, kaki lain lurus.','Dorong kembali ke tengah.'],rx:P=>({sets:P.sets,reps:at([0,6,8,10],P)+P.p,tempo:[['Turun ke samping',3,0,3,'Pinggul ke belakang'],['Tahan',1,3,3,'Rasakan tarikan paha dalam'],['Dorong balik',2,3,0,'Kembali ke tengah']]})},
ad_cossack:{n:'Cossack Squat',b:'ad',k:'tempo',side:1,min:3,d:'Lateral lunge sedalam mungkin, jari kaki yang lurus menghadap atas.',how:['Kaki sangat lebar.','Turun ke satu sisi sedalam mungkin.','Kaki lurus, jari menghadap atas.'],rx:P=>({sets:2,reps:6+P.p,tempo:[['Turun ke samping',3,0,3,'Sedalam yang nyaman'],['Tahan',2,3,3,'Dada tegak'],['Naik',2,3,0,'Kembali ke tengah']]})},
ad_sumohold:{n:'Sumo Squat Tahan',b:'ad',k:'iso',min:3,d:'Turun ke posisi sumo squat dan tahan di bawah.',how:['Kaki lebar, jari kaki serong keluar.','Turun sampai paha hampir sejajar lantai.','Tahan sambil mendorong lutut ke luar.'],rx:P=>({sets:2,reps:3,hold:at([0,10,15,20],P)+P.p*2,rest:10})},
hf_march:{n:'Angkat Lutut Berdiri',b:'hf',k:'tempo',side:1,d:'Angkat lutut setinggi pinggul dan tahan. Badan tetap tegak.',how:['Berdiri tegak, pandangan ke depan.','Angkat lutut setinggi pinggul atau lebih.','Tahan, turunkan pelan.'],rx:P=>({sets:P.sets,reps:at([0,8,10,12],P)+P.p,tempo:[['Angkat lutut',1.5,0,3,'Setinggi pinggul'],['Tahan',at([0,2,3,4],P),3,3,'Badan tegak'],['Turun',2,3,0,'Pelan']]})},
hf_slr:{n:'Angkat Kaki Lurus',b:'hf',k:'tempo',side:1,d:'Berbaring, satu lutut ditekuk, angkat kaki satunya yang lurus.',how:['Berbaring, satu kaki ditekuk.','Kaki lain lurus, angkat setinggi lutut kaki yang ditekuk.','Turunkan pelan.'],rx:P=>({sets:P.sets,reps:at([0,8,10,12],P)+P.p,tempo:[['Angkat',2,0,2.4,'Kaki tetap lurus'],['Tahan',2,2.4,2.4,'Perut dikencangkan'],['Turun',3,2.4,0,'Pelan']]})},
hf_deadbug:{n:'Dead Bug',b:'hf',k:'tempo',side:1,d:'Telentang, lutut 90°. Ulurkan satu kaki pelan lalu tarik kembali.',how:['Telentang, lutut dan pinggul 90°, tangan ke atas.','Ulurkan satu kaki sampai hampir lantai.','Punggung bawah tetap menempel lantai.'],rx:P=>({sets:P.sets,reps:at([0,6,8,10],P)+P.p,tempo:[['Ulurkan',3,3,0.5,'Punggung bawah menempel'],['Tahan',1,0.5,0.5,'Kaki melayang'],['Tarik kembali',2,0.5,3,'Hip flexor bekerja']]})},
hf_tuck:{n:'Tarik Lutut Duduk',b:'hf',k:'tempo',d:'Duduk di lantai, bersandar ke belakang pada tangan, tarik kedua lutut ke dada.',how:['Duduk di lantai, tangan menumpu di belakang, kaki lurus.','Tarik kedua lutut ke dada, badan sedikit condong ke belakang.','Luruskan lagi pelan tanpa kaki menyentuh lantai.'],rx:P=>({sets:P.sets,reps:at([0,8,10,12],P)+P.p,tempo:[['Tarik lutut',1.5,0,3,'Ke arah dada'],['Tahan',2,3,3,'Perut kencang'],['Luruskan',2.5,3,0,'Kaki melayang']]})},
hf_rev:{n:'Reverse Crunch',b:'hf',k:'tempo',d:'Telentang, tarik lutut ke dada sampai pinggul sedikit terangkat.',how:['Telentang, lutut ditekuk 90°.','Tarik lutut ke dada, pinggul sedikit naik.','Turunkan pelan.'],rx:P=>({sets:P.sets,reps:at([0,8,10,12],P)+P.p,tempo:[['Tarik lutut ke dada',2,0,3,'Pinggul sedikit naik'],['Tahan',1,3,3,'Buang napas'],['Turun pelan',3,3,0,'Kontrol']]})},
hf_iso:{n:'Tahan Lutut 90°',b:'hf',k:'iso',side:1,min:2,d:'Berdiri dengan satu lutut di atas pinggul dan tahan tanpa bantuan tangan.',how:['Berdiri tegak.','Angkat lutut di atas tinggi pinggul.','Tahan, badan jangan condong ke belakang.'],rx:P=>({sets:1,reps:3,hold:at([0,10,15,20],P)+P.p*2,rest:8})},
hf_mtn:{n:'Mountain Climber Lambat',b:'hf',k:'tempo',side:1,min:2,d:'Posisi push-up, tarik lutut ke dada pelan dan terkontrol.',how:['Posisi push-up, badan lurus.','Tarik satu lutut ke dada, tahan.','Kembali, ganti kaki setelah set selesai.'],rx:P=>({sets:P.sets,reps:8+P.p,tempo:[['Tarik lutut',1.5,0,3,'Pinggul tetap rendah'],['Tahan',1,3,3,'Perut kencang'],['Kembali',1.5,3,0,'Pelan']]})},
hf_vsit:{n:'V-Sit Tahan',b:'hf',k:'iso',min:3,d:'Duduk, angkat kedua kaki lurus membentuk huruf V dan tahan. Terlalu berat? Tekuk sedikit lutut.',how:['Duduk di lantai, badan condong sedikit ke belakang.','Angkat kedua kaki sampai membentuk huruf V, tangan lurus ke depan.','Tahan, punggung tetap lurus, napas jalan.'],rx:P=>({sets:1,reps:3,hold:at([0,8,12,15],P)+P.p*2,rest:10})},
cd_hf:{n:'Peregangan Hip Flexor',b:'cd',k:'stretch',side:1,d:'Berlutut satu kaki, dorong pinggul ke depan, kencangkan pantat.',how:['Berlutut satu kaki, kaki lain di depan.','Kencangkan pantat, dorong pinggul ke depan, tangan naik ke atas.','Rasakan tarikan di depan paha atas.'],rx:P=>({hold:P.st})},
cd_squat:{n:'Jongkok Dalam',b:'cd',k:'stretch',d:'Jongkok dalam dengan kaki lebar, dorong lutut ke luar dengan siku. Membuka pinggul dan paha dalam.',how:['Kaki lebih lebar dari bahu, jari kaki serong keluar.','Turun sedalam yang nyaman, telapak tangan menyatu di dada.','Dorong lutut ke luar dengan siku, punggung tegak, napas panjang.'],rx:P=>({hold:P.st})},
cd_child:{n:"Child's Pose + Napas Panggul",b:'cd',k:'stretch',d:'Lutut lebar, badan rebah ke depan. Napas ke arah panggul.',how:['Berlutut, duduk di tumit.','Rebahkan badan ke depan, tangan lurus.','Tarik napas, rasakan dasar panggul mengembang.'],rx:P=>({hold:45})},
cd_happy:{n:'Happy Baby',b:'cd',k:'stretch',d:'Telentang, pegang tulang kering atau telapak kaki, tarik lutut ke samping ketiak.',how:['Telentang, tekuk lutut ke dada.','Pegang tulang kering atau telapak kaki bagian dalam.','Tarik lutut ke samping, punggung tetap di lantai.'],rx:P=>({hold:P.st+10})},
cd_sidelunge:{n:'Lunge Samping Tahan',b:'cd',k:'stretch',side:1,min:2,d:'Langkah lebar ke samping, duduk di satu kaki, kaki lain lurus dan ditahan.',how:['Kaki lebar, jari kaki menghadap depan.','Duduk ke satu sisi, kaki lain lurus.','Tahan, dada tegak, napas panjang.'],rx:P=>({hold:P.st})},
cd_lunge:{n:'Lunge Rendah',b:'cd',k:'stretch',side:1,min:3,d:'Lunge dalam dengan kaki belakang lurus, tangan ke atas. Peregangan hip flexor yang lebih dalam.',how:['Langkah panjang ke depan, kaki belakang lurus.','Turunkan pinggul, tangan naik ke atas.','Tahan sambil tegakkan badan.'],rx:P=>({hold:P.st})}
};
Object.keys(EX).forEach(k=>EX[k].id=k);
const POOL={ad:['ad_squeeze','ad_side','ad_sumo','ad_bridge','ad_cross','ad_lateral','ad_cossack','ad_sumohold'],hf:['hf_march','hf_slr','hf_deadbug','hf_tuck','hf_rev','hf_iso','hf_mtn','hf_vsit'],cd:['cd_hf','cd_squat','cd_child','cd_happy','cd_sidelunge','cd_lunge']};

// Program satu hari. cfg = {level, stage, short}
export function plan(d,{level:L,stage,short}){
  const dn=dnum(d),wk=Math.floor(dn/7),t=TH[d.getDay()],P=P0(L,stage,d.getDay()==0,short);
  const items=t.pf.map(x=>Array.isArray(x)?x[wk%x.length]:x);
  if(short&&items.length>3)items.splice(1,items.length-3); // singkat: gerakan utama, 1 pendukung, relaksasi
  ['ad','hf','cd'].forEach((b,bi)=>{const pool=POOL[b].filter(id=>(EX[id].min||1)<=L),n=short?1:t.k[bi];const s=(dn*t.k[bi]+bi*3)%pool.length;for(let i=0;i<n;i++)items.push(pool[(s+i)%pool.length])});
  return {t,P,items:items.map(id=>({id,ex:EX[id]}))};
}
const R=(lb,d,a,b,cue,r)=>({lb,d,a,b,cue:cue||'',r:r||d});
// Uraikan satu gerakan jadi rep + teks takaran
export function build(ex,P){
  const r=ex.rx(P);let rep,txt,sets=P.short?1:r.sets||1,reps=r.reps||1;const sd=ex.side?' / sisi':'';let seqs=null;
  switch(ex.k){
  case 'kegel':rep=[R('Kencangkan',1.5,0,3,'Angkat ke atas dan ke dalam'),R('Tahan',r.hold,3,3,'Napas tetap jalan, pantat rileks'),R('Lepas',2,3,0,'Lepaskan penuh'),R('Istirahat',r.rest,0,0,'Rileks total')];txt=`${sets} set × ${reps} rep · tahan ${r.hold} dtk · istirahat ${r.rest} dtk`;break;
  case 'quick':rep=[R('Kencang',r.on,0,3,'Cepat dan tajam',.3),R('Lepas',r.off,3,0,'Lepas penuh',.3)];txt=`${sets} set × ${reps} kedipan cepat`;break;
  case 'elev':rep=[R('Lantai 1',2,0,1,'Sedikit saja'),R('Lantai 2',2,1,2,'Tambah sedikit'),R('Lantai 3',r.hold,2,3,'Penuh, tahan di puncak',1),R('Turun ke 2',2,3,2,'Turun bertahap'),R('Turun ke 1',2,2,1,'Masih sedikit tegang'),R('Lepas',2,1,0,'Lepas penuh'),R('Istirahat',r.rest,0,0,'Rileks')];txt=`${sets} set × ${reps} rep · puncak ${r.hold} dtk`;break;
  case 'sub':rep=[R('Kencangkan 50%',2,0,1.5,'Setengah tenaga'),R('Tahan ringan',r.hold,1.5,1.5,'Stabil, napas normal'),R('Lepas',3,1.5,0,'Pelan'),R('Istirahat',r.rest,0,0,'Rileks')];txt=`${reps} rep · tahan ${r.hold} dtk di 50% · istirahat ${r.rest} dtk`;break;
  case 'pyr':seqs=r.holds.map(h=>[R('Kencangkan',1,0,3,'Penuh'),R('Tahan '+h,h,3,3,'Napas tetap jalan'),R('Lepas',1.5,3,0,'Lepas penuh'),R('Istirahat',h,0,0,'Rileks')]);reps=r.holds.length;txt=`${sets} set piramida ${r.holds.join('-')} dtk`;break;
  case 'combo':rep=[R('Kencangkan',1.5,0,3,'Penuh'),R('Tahan',r.hold,3,3,'Napas jalan'),R('Kedip',.6,3,2,''),R('Kunci lagi',.6,2,3,''),R('Kedip',.6,3,2,''),R('Kunci lagi',.6,2,3,''),R('Kedip',.6,3,2,''),R('Kunci lagi',.6,2,3,''),R('Lepas',2,3,0,'Lepas penuh'),R('Istirahat',r.rest,0,0,'Rileks')];txt=`${sets} set × ${reps} rep · tahan ${r.hold} dtk + 3 kedip`;break;
  case 'relax':rep=ex.id==='pf_breath'?[R('Tarik napas',4,0,-.6,'Perut naik, dada diam'),R('Buang napas',6,-.6,0,'Pelan lewat mulut')]:[R('Tarik napas, turunkan',4,0,-1,'Perineum turun & melebar, tanpa mengejan'),R('Buang napas, kembali',5,-1,0,'Biarkan kembali sendiri')];txt=`${reps} napas · tarik ${rep[0].d} dtk, buang ${rep[1].d} dtk`;break;
  case 'tempo':rep=r.tempo.map(x=>R(x[0],x[1],x[2],x[3],x[4]));txt=`${sets} set × ${reps} rep${sd} · tempo ${r.tempo.map(x=>x[1]).join('-')} dtk`;break;
  case 'iso':rep=[R('Tekan',1,0,3,'Masuk posisi'),R('Tahan',r.hold,3,3,'Napas tetap jalan'),R('Lepas',1,3,0,''),R('Istirahat',r.rest,0,0,'Rileks')];txt=`${sets>1?sets+' set × ':''}${reps} rep${sd} · tahan ${r.hold} dtk`;break;
  case 'stretch':rep=[R('Tahan regangan',r.hold,0,3,'Napas panjang, rileks di tiap buangan',3)];txt=`${r.hold} dtk${sd}`;break;}
  return {txt,sets,reps,rep,seqs};
}
// Semua langkah berurutan (siap-siap, rep, istirahat) untuk pemutar sesi
export function steps(pl){
  const out=[];
  pl.items.forEach((it,ei)=>{const b=build(it.ex,pl.P),sides=it.ex.side?['Kiri','Kanan']:[''];
    out.push({lb:'Siap-siap',d:pl.P.L==1?9:7,a:0,b:0,r:1,prep:1,ei,cue:''});
    for(let s=0;s<b.sets;s++){sides.forEach((sd,si)=>{
      if(si>0)out.push({lb:'Ganti sisi',d:6,a:0,b:0,r:1,ei,cue:'Pindah ke sisi kanan',side:'Kanan',set:s+1,sets:b.sets});
      for(let k=0;k<b.reps;k++){const seq=b.seqs?b.seqs[k]:b.rep;seq.forEach((st,j)=>{
        const last=k==b.reps-1&&j==seq.length-1&&st.lb=='Istirahat';if(last)return;
        out.push(Object.assign({},st,{ei,rep:k+1,reps:b.reps,set:s+1,sets:b.sets,side:sd}))})}});
      if(s<b.sets-1)out.push({lb:'Istirahat antar set',d:it.ex.b=='pf'?20:30,a:0,b:0,r:1,ei,cue:'Goyangkan kaki, napas santai',set:s+1,sets:b.sets});}
  });return out;
}
export const mins=pl=>Math.max(1,Math.round(steps(pl).reduce((a,s)=>a+s.d,0)/60));
