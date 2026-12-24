// Musik ala taman hiburan. Lagunya ditulis khusus untuk peta ini dan dimainkan langsung dengan Web Audio, tanpa rekaman.
const MU=(()=>{
 const TAU=Math.PI*2,SR=44100;let cx=null,out,bus={},on=false,timer=0,zone='taman',want='taman',lagu=null,ke=0,mulai=0,idx=0,bi=0;
 // ---- alat musik: "petikan" meredam sendiri, "tiupan" gelombang berulang 2 detik yang panjangnya diatur per nada
 // h: petikan [rasio, keras, redam], tiupan keras tiap harmonik. d: selisih nada tipis dalam Hz. v keras, p kiri-kanan, a mulai, r lepas
 const ALAT={
  glok:{x:1.7,h:[[1,1,3.4],[2.76,.16,8],[5.4,.04,16]],b:[72,78,84,90,96],v:.17,p:.18},
  kotak:{x:2.4,h:[[1,1,2.2],[2,.22,3.6],[3.98,.12,7],[6.2,.03,14]],b:[60,66,72,78,84,90],v:.26,p:.08},
  harpa:{x:1.8,h:[[1,1,2.6],[2,.45,3.6],[3,.18,5],[4,.09,7],[5,.04,9]],b:[48,54,60,66,72,78,84,90],v:.12,p:-.35},
  petik:{x:.55,h:[[1,1,9],[2,.42,12],[3,.16,16],[4,.06,22]],b:[48,54,60,66,72],v:.155,p:-.22},
  tuba:{h:[1,.62,.34,.15,.07,.03],d:[0,.5],b:[33,39,45,51],v:.27,p:0,a:.018,r:.07},
  orgel:{h:[1,.36,.17,.08,.03],d:[-1,1],b:[55,61,67,73,79,85],v:.205,p:-.06,a:.016,r:.06},
  akor:{h:[1,.5,.26,.12,.06],d:[-.5,.5],b:[52,58,64,70],v:.062,p:.3,a:.012,r:.05},
  terompet:{h:[.85,1,.7,.42,.24,.13,.07],d:[0,.5],b:[55,61,67,73,79,85],v:.18,p:.12,a:.024,r:.07},
  gesek:{h:[1,.5,.3,.19,.11,.06,.03],d:[-1.5,0,1.5],b:[48,54,60,66,72,78,84],v:.125,p:-.1,a:.09,r:.2},
  suling:{h:[1,.13,.04],d:[0,.5],b:[72,78,84,90],v:.095,p:.34,a:.03,r:.08},
  dug:{x:.5,v:.27,p:0,f:(a)=>{let p=0;for(let i=0;i<a.length;i++){const t=i/SR;p+=(54+62*Math.exp(-t*30))/SR;a[i]=Math.sin(TAU*p)*Math.exp(-t*11)*Math.min(1,t*400)}}},
  tak:{x:.16,v:.12,p:.06,f:(a)=>{let l=0,h=0;for(let i=0;i<a.length;i++){const t=i/SR,n=Math.random()*2-1;l+=(n-l)*.34;h+=(l-h)*.1;a[i]=((l-h)*.8+Math.sin(TAU*196*t)*.5)*Math.exp(-t*34)*Math.min(1,t*900)}}},
  tring:{x:1,h:[[1,1,6],[1.62,.4,8],[2.3,.2,11]],b:[98],v:.045,p:.42}
 };
 const nada=m=>440*Math.pow(2,(m-69)/12);
 // sinus lewat rekursi supaya cepat disiapkan di HP
 const sinus=(a,f,g,k,fase=0)=>{if(f>15000)return;const w=TAU*f/SR,q=Math.exp(-k/SR),c=2*q*Math.cos(w),d=q*q;let y2=g*Math.sin(fase),y1=g*q*Math.sin(w+fase);a[0]+=y2;a[1]+=y1;for(let i=2;i<a.length;i++){const y=c*y1-d*y2;a[i]+=y;y2=y1;y1=y}};
 let BUF=null;
 const siapkan=c=>{if(BUF)return;const B={};for(const n in ALAT){const o=ALAT[n],s=[];for(const m of o.b||[0]){const f0=nada(m);let f=f0,a=new Float64Array(Math.round((o.x||2)*SR));
   if(o.f)o.f(a);else if(o.x){for(const[r,g,k]of o.h)sinus(a,f*r,g,k);for(let i=0;i<90;i++)a[i]*=i/90}
   else{f=Math.round(f0*2)/2;o.h.forEach((g,i)=>o.d.forEach((d,j)=>sinus(a,f*(i+1)+Math.round(d*2)/2,g,0,i*2.4+j*1.7)))}
   if(o.x)for(let i=0,N=a.length;i<900;i++)a[N-1-i]*=i/900;
   let p=0;for(const v of a)p=Math.max(p,Math.abs(v));const b=c.createBuffer(1,a.length,SR),z=b.getChannelData(0);for(let i=0;i<a.length;i++)z[i]=a[i]/p;s.push({m,b,k:f0/f})}B[n]=s}BUF=B};
 const graph=c=>{siapkan(c);bus={};const comp=c.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=2.5;comp.attack.value=.01;comp.release.value=.2;comp.connect(c.destination);
  out=c.createGain();out.gain.value=1;const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=12000;lp.Q.value=.5;out.connect(lp);lp.connect(comp);
  const kirim=c.createGain();kirim.gain.value=.2;
  // gema pendek dan lembut; laju sampelnya harus sama dengan perangkat (48000 di banyak HP dan laptop)
  try{const cv=c.createConvolver(),sr=c.sampleRate,N=Math.floor(1.5*sr),b=c.createBuffer(2,N,sr),k=1-Math.exp(-TAU*3200/sr);for(let q=0;q<2;q++){const a=b.getChannelData(q);let l=0;for(let i=0;i<N;i++){l+=((Math.random()*2-1)-l)*k;a[i]=l*Math.pow(1-i/N,3)*Math.min(1,i/(sr*.012))}}cv.buffer=b;kirim.connect(cv);cv.connect(out)}catch(e){console.warn('Gema dilewati',e)}
  for(const n in ALAT){const g=c.createGain();g.gain.value=ALAT[n].v;let u=g;if(c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=ALAT[n].p;g.connect(p);u=p}u.connect(out);if(n!=='tuba'&&n!=='dug')u.connect(kirim);bus[n]=g}
  cx=c};
 const main=(n,t,m,d,v)=>{const o=ALAT[n],L=BUF[n];let q=L[0];for(const x of L)if(Math.abs(x.m-m)<Math.abs(q.m-m))q=x;const s=cx.createBufferSource(),g=cx.createGain();s.buffer=q.b;if(m)s.playbackRate.value=q.k*Math.pow(2,(m-q.m)/12);s.connect(g);g.connect(bus[n]);t=Math.max(0,t);
  if(o.x){g.gain.value=v;s.start(t)}else{const e=t+Math.max(o.a+.02,d);s.loop=true;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+o.a);g.gain.setValueAtTime(v,Math.max(t+o.a,e-.01));g.gain.linearRampToValueAtTime(0,e+o.r);s.start(t,(m*.37)%1.5);s.stop(e+o.r+.02)}};
 // ---- partitur
 const NN={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
 const baca=s=>{const m=/^([A-G])([#b]?)(-?\d)$/.exec(s);return m?NN[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+12*(+m[3]+1):null};
 const lagukan=(s,W)=>{const o=[];let b=0;s.split('|').forEach((bar,i)=>{let q=0;bar.trim().split(/\s+/).forEach(x=>{const[n,d]=x.split(':');if(n!=='R')o.push({t:i*W+q,m:baca(n),d:+d,i});q+=+d});if(Math.abs(q-W)>1e-6)throw new Error('Ketukan bar '+(i+1)+': '+bar);b++});o.bar=b;return o};
 const KW={'':[0,4,7],m:[0,3,7],'7':[0,4,7,10],m7:[0,3,7,10],o:[0,3,6,9]};
 const akor=s=>{const m=/^([A-G])([#b]?)(m7|m|7|o)?(?:\/([A-G]))?$/.exec(s),r=(NN[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+12)%12;return{r,n:KW[m[3]||''].map(x=>(r+x)%12),bas:m[4]?NN[m[4]]:r,lima:(r+(m[3]==='o'?6:7))%12}};
 const dekat=(pc,lo)=>{let m=pc;while(m<lo)m+=12;return m};
 const MARSA='E5:1 G5:.5 E5:.5 C5:1 G4:1|C5:.5 D5:.5 E5:1 G5:2|A5:1 F5:.5 A5:.5 C6:1 A5:1|G5:.5 A5:.5 G5:.5 F5:.5 D5:2|E5:1 G5:.5 E5:.5 C5:1 E5:1|A4:.5 B4:.5 C5:.5 D5:.5 E5:1 C5:1|F5:1 D5:.5 F5:.5 B4:1 D5:1|C5:2 G4:1 C5:1|'
  +'E5:1 G5:.5 E5:.5 C5:1 G4:1|C5:.5 D5:.5 E5:1 G5:2|A5:1 F5:.5 A5:.5 C6:1 A5:1|A5:.5 G5:.5 F#5:.5 E5:.5 F#5:2|G5:1 E5:.5 G5:.5 C6:1 G5:1|A5:.5 G5:.5 E5:.5 C#5:.5 A4:1 C#5:1|D5:.5 E5:.5 F5:1 G5:.5 F5:.5 D5:.5 B4:.5|C5:1 E5:1 C5:2';
 const MARSAk='C|C|F|G7|C|Am|Dm~G7|C|C|C|F|D7|C/G|A7|Dm~G7|C';
 const MARSB='A5:1.5 G5:.5 F5:1 C5:1|B5:1.5 A5:.5 G5:1 D5:1|G5:1 B5:1 E5:2|C6:1 B5:.5 A5:.5 E5:2|F5:1 A5:1 D5:1 F5:1|G5:1 F5:.5 E5:.5 D5:1 B4:1|E5:1 G5:1 C6:2|Bb5:1 G5:1 E5:1 C5:1|'
  +'A5:1.5 G5:.5 F5:1 C5:1|B5:1.5 A5:.5 G5:1 D5:1|G5:1 B5:1 E5:2|C6:1 B5:.5 A5:.5 E5:2|D5:.5 E5:.5 F5:.5 G5:.5 A5:1 F5:1|G5:.5 A5:.5 B5:.5 C6:.5 D6:2|D6:1 B5:1 G5:1 F5:1|E5:1 G5:1 A5:2';
 const MARSBk='F|G|Em|Am|Dm|G7|C|C7|F|G|Em|Am|Dm|G7|G7|A7';
 const VALSA='B4:1 D5:1 G5:1|B5:2 G5:1|A5:1 F#5:1 D5:1|C5:2 D5:1|F#5:1 A5:1 C6:1|C6:1 A5:1 F#5:1|B5:1 G5:1 D5:1|B4:2 D5:1|B4:1 D5:1 G5:1|B5:2 G5:1|E6:1 C6:1 G5:1|Eb6:1 C6:1 G5:1|D6:2 B5:1|A5:1 C6:1 F#5:1|G5:3|G5:1 R:2';
 const VALSAk='G|G|D7|D7|D7|D7|G|G|G|G7|C|Cm|G/D|D7|G|G';
 const VALSB='E5:.5 F#5:.5 G5:1 B5:1|A5:1 F#5:1 D#5:1|E5:2 G5:1|B5:3|C6:1 A5:1 E5:1|F#5:1 A5:1 C6:1|B5:2 G5:1|D5:3|E5:1 G5:1 C6:1|C#6:1 Bb5:1 G5:1|D6:2 B5:1|G#5:1 B5:1 D6:1|C#6:1 A5:1 G5:1|F#5:1 A5:1 C6:1|G5:1 B5:1 D6:1|G6:1 R:2';
 const VALSBk='Em|B7|Em|Em|Am|D7|G|G|C|C#o|G/D|E7|A7|D7|G|G';
 const TEDUH='E5:2 G5:2|B5:1 G5:1 E5:2|A5:1 G5:.5 F5:.5 C5:2|E5:3 R:1|C6:2 A5:1 E5:1|F5:1 A5:1 D5:2|F5:1 D5:1 B4:1 D5:1|C5:3 R:1',TEDUHk='C|Em|F|C|Am|Dm|G7|C';
 const LAGU={
  parade:{bpm:116,W:4,ayun:.57,s:[
   {g:'mars',k:'C|F|G7|G7',m:'G4:.5 G4:.5 C5:1 E5:1 G5:1|A5:1.5 F5:.5 C5:2|B4:.5 D5:.5 G5:1 F5:1 D5:1|G5:3 R:1',a:{terompet:1,glok:.6},h:'terompet',gliss:1},
   {g:'mars',k:MARSAk,m:MARSA,a:{orgel:1,glok:.75}},
   {g:'melodi',k:MARSBk,m:MARSB,a:{gesek:1.15,suling:.8},gliss:1},
   {g:'mars',k:MARSAk,m:MARSA,a:{terompet:.95,glok:.85,orgel:.45},h:'terompet',tr:2,hias:1},
   {g:'mars',k:'C|F|Dm~G7|C',m:'C6:1 G5:.5 E5:.5 C5:1 G5:1|A5:1 C6:1 A5:1 F5:1|D5:.5 E5:.5 F5:1 G5:.5 A5:.5 B5:1|C6:1 G5:.5 G5:.5 C6:1 R:1',a:{terompet:1,glok:.9,orgel:.5},h:'terompet',tr:2,tutup:1}]},
  komidi:{bpm:164,W:3,ayun:.5,s:[
   {g:'vals',k:'G|G|D7|D7',m:'R:3|R:3|R:3|R:3',a:{},gliss:1},
   {g:'vals',k:VALSAk,m:VALSA,a:{orgel:1,glok:.5}},
   {g:'vals',k:VALSBk,m:VALSB,a:{suling:1.1,gesek:.8},lembut:1},
   {g:'vals',k:VALSAk,m:VALSA,a:{orgel:1,glok:.85},h:'orgel',tutup:1}]},
  teduh:{bpm:80,W:4,ayun:.5,s:[
   {g:'teduh',k:TEDUHk,m:TEDUH,a:{kotak:1}},
   {g:'teduh',k:'F|G|Em|Am|Dm|G7|C|G7',m:MARSB.split('|').slice(0,7).join('|')+'|G5:2 D5:2',a:{kotak:.9,suling:.35}},
   {g:'teduh',k:TEDUHk,m:TEDUH,a:{kotak:1,gesek:.3}}]}
 };
 const susun=L=>{const E=[],spb=60/L.bpm,W=L.W,ay=L.ayun,sw=p=>{const b=Math.floor(p+1e-6),f=p-b;return b+(f<.5?f*2*ay:ay+(f-.5)*2*(1-ay))};let B=0;const batas=[];
  for(const s of L.s){const tr=s.tr||0,ks=s.k.split('|'),mel=lagukan(s.m,W),n=ks.length;if(mel.bar!==n)throw new Error('Jumlah bar tidak sama: '+mel.bar+' / '+n);
   const E1=(a,p,m,d,v)=>E.push({t:sw(B*W+p)*spb,a,m:m?m+tr:0,d:d*spb,v}),di=p=>{const c=ks[Math.min(n-1,Math.floor(p/W))].split('~');return akor(c[c.length>1&&p%W>=W/2?1:0])};
   mel.forEach(x=>{const q=x.t%W,ak=q===0?1.08:q%1?.86:.97;for(const a in s.a)E1(a,x.t,x.m+(a==='glok'||a==='suling'?12:0),x.d*(a==='gesek'||a==='suling'?.98:.86),s.a[a]*ak);
    if(s.h){const c=di(x.t);let m=x.m-3;while(!c.n.includes(((m%12)+12)%12))m--;E1(s.h,x.t,m,x.d*.86,.55*ak)}});
   for(let i=0;i<n;i++){const p=i*W,c=di(p),c2=di(p+W/2),akhir=s.tutup&&i===n-1,V=c=>c.n.slice(0,4).map(x=>dekat(x,55)).filter((x,j,a)=>a.length<4||j!==2),bas=dekat(c.bas,36),lima=dekat(c.lima,31);if(i%4===0)batas.push((B+i)*W*spb);
    const pah=(q,k,v)=>{for(const m of V(k)){E1('petik',p+q,m,.4,v);E1('akor',p+q,m,.34,v)}};
    if(s.g==='mars'){E1('tuba',p,bas,.72,1);E1('dug',p,0,0,.9);if(akhir){pah(0,c,1);E1('tuba',p+2,bas,.7,1);E1('dug',p+2,0,0,1);pah(2,c,1.15);E1('tring',p+2,98,1,1)}else{pah(1,c,.95);E1('tuba',p+2,c2===c||c2.r===c.r?lima:dekat(c2.bas,36),.72,.92);E1('dug',p+2,0,0,.7);pah(3,c2,.9);E1('tak',p+1,0,0,.8);E1('tak',p+3,0,0,.8);if(i%4===3){E1('tak',p+3.5,0,0,.45)}if(i%4===0)E1('tring',p,98,1,.9)}
     if(s.hias&&!akhir)for(let q=0;q<8;q++){const k=di(p+q/2),z=mel.find(x=>x.t<=p+q/2+1e-6&&x.t+x.d>p+q/2+1e-6),sm=k.n[[0,1,2,1][q%4]%k.n.length];if(z&&[1,11].includes((((z.m-sm)%12)+12)%12))continue;E1('suling',p+q/2,dekat(sm,84),.36,q%2?.26:.34)}}
    if(s.g==='melodi'){E1('tuba',p,bas,1.7,.75);E1('tuba',p+2,lima,1.7,.62);for(const m of V(c))E1('gesek',p,m,W*.97,.36);E1('dug',p,0,0,.6);E1('dug',p+2,0,0,.4);if(i%4===0)E1('tring',p,98,1,.8);const N=c.n,U=[0,1,2,3,4,3,2,1];for(let q=0;q<8;q++){const j=U[q],m=dekat(N[j%3],60)+(j>2?12:0);E1('harpa',p+q/2,m,.5,q?.62:.8)}}
    if(s.g==='vals'){const v=s.lembut?.72:.95;E1('tuba',p,i%2?lima:bas,.8,v);E1('dug',p,0,0,v*.6);if(akhir)pah(0,c,1);else{pah(1,c,v*.8);pah(2,c,v*.7)}if(i%4===0)E1('tring',p,98,1,.8);if(s.lembut)for(let q=0;q<3;q++)E1('harpa',p+q,dekat(c.n[q%3],67),.5,.55)}
    if(s.g==='teduh'){E1('tuba',p,bas,3.4,.4);for(const m of V(c))E1('gesek',p,m,W*.98,.34);const N=c.n;[0,1,2,3,4,3,2,1].forEach((j,q)=>E1('harpa',p+q/2,dekat(N[j%3],55)+(j>2?12:0),.5,.5))}
    // sapuan harpa menjelang bagian berikutnya
    if(s.gliss&&i===n-1){const S=[0,2,4,7,9],J=W===4?12:10,k=((L.s[L.s.indexOf(s)+1]||s).tr||0),nt=[];for(let m=62;nt.length<J;m++)if(S.includes((m+(W===3?5:0)-k+24)%12))nt.push(m);nt.forEach((m,q)=>E.push({t:(sw(B*W+p+W-2)+q*2/J)*spb,a:'harpa',m,d:.5,v:.3+.5*q/J}))}}
   B+=n}
  E.sort((a,b)=>a.t-b.t);return{ev:E,len:B*W*spb,batas}};
 for(const k in LAGU)Object.assign(LAGU[k],susun(LAGU[k]));
 // ---- urutan lagu tiap suasana
 const URUT={taman:['parade','komidi'],anak:['komidi','parade'],tenang:['teduh']},cocok=(z,l)=>z==='taman'?l!=='teduh':z==='anak'?l==='komidi':l==='teduh';
 const ganti=(l,t)=>{lagu=l;mulai=t;idx=0;bi=1};
 const pilih=(t,baru)=>{if(want!==zone||baru){zone=want;ke=0}else ke++;ganti(URUT[zone][ke%URUT[zone].length],t)};
 const tick=until=>{for(let n=0;n<4000;n++){const L=LAGU[lagu],b=L.batas[bi],e=L.ev[idx],te=e?e.t:L.len;
  if(b!==undefined&&te>=b-1e-6){if(mulai+b>until)return;bi++;if(want!==zone){if(cocok(want,lagu))zone=want;else{pilih(mulai+b);continue}}}
  if(!e){if(mulai+L.len>until)return;pilih(mulai+L.len);continue}
  if(mulai+te>until)return;main(e.a,mulai+te+(Math.random()-.5)*.006,e.m,e.d,e.v*(.95+Math.random()*.1));idx++}};
 // tempat ibadah dan tempat mengenang memakai lagu teduh, wahana memakai komidi putar, sisanya parade
 const ZB={};for(const[z,s]of[['tenang','bayt masjid katolik protestan vihara adirasa pura klenteng timtim'],['anak','istana legenda keong plazakeong saujana skyworld caping']])s.split(' ').forEach(i=>ZB[i]=z);
 const NYARING=1.05;
 const loop=()=>{if(!on||!cx)return;const L=LAGU[lagu],e=L.ev[idx];
  // tab sempat tertidur: geser lagunya, jangan menumpuk nada yang terlewat
  if(e&&mulai+e.t<cx.currentTime-.25)mulai=cx.currentTime+.08-e.t;tick(cx.currentTime+.5)};
 const nyala=()=>{const C=self.AudioContext||self.webkitAudioContext;if(!C)return false;if(!cx){let c;try{c=new C();graph(c)}catch(e){console.warn('Musik gagal',e);cx=null;if(c&&c.close)c.close().catch(()=>{});return false}}on=true;const r=cx.resume&&cx.resume();if(r&&r.catch)r.catch(()=>{});const t=cx.currentTime;out.gain.cancelScheduledValues(t);out.gain.setValueAtTime(.0001,t);out.gain.linearRampToValueAtTime(NYARING,t+.5);pilih(t+.15,true);clearInterval(timer);timer=setInterval(loop,120);loop();return true};
 const mati=()=>{on=false;clearInterval(timer);if(cx){const t=cx.currentTime;out.gain.cancelScheduledValues(t);out.gain.setValueAtTime(out.gain.value,t);out.gain.linearRampToValueAtTime(0,t+.25);const c=cx;setTimeout(()=>{if(!on)c.suspend()},350)}};
 document.addEventListener('visibilitychange',()=>{if(!cx||!on)return;if(document.hidden){clearInterval(timer);cx.suspend()}else{cx.resume();clearInterval(timer);timer=setInterval(loop,120)}});
 const tempat=id=>{want=ZB[id]||'taman'};
 // untuk uji: render satu lagu tanpa memutarnya
 const uji=async(l,dur,sr=SR,hanya)=>{const L=LAGU[l];dur=dur||L.len+1.5;const o=new OfflineAudioContext(2,Math.ceil(sr*dur),sr),k=[cx,out,bus];graph(o);out.gain.value=NYARING;for(const e of L.ev)if(e.t<dur&&(!hanya||hanya.includes(e.a)))main(e.a,e.t,e.m,e.d,e.v);const b=await o.startRendering();[cx,out,bus]=k;return b};
 return{nyala,mati,tempat,uji,LAGU,ALAT,URUT,get on(){return on},get zone(){return zone},get lagu(){return lagu},get cx(){return cx},get posisi(){return cx?cx.currentTime-mulai:0},peta:ZB}
})();
