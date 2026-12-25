// Navigasi: graf jalan, rute jalan kaki, angling, dan kereta gantung. Satuan: meter perkiraan.
const CX=1068,CZ=590,X=u=>u-CX,Zz=v=>v-CZ;
const WALK=1.25,BUS=4.2,CABLE=3.5,TUNGGU=300; // m/s dan detik, asumsi
const byId={};PLACES.forEach(p=>{p.x=X(p.p[0]);p.z=Zz(p.p[1]);byId[p.id]=p});
FAC.forEach(p=>{p.x=X(p.p[0]);p.z=Zz(p.p[1]);p.r=0;byId[p.id]=p});
const STOPS={};for(const k in LINES)LINES[k].s.forEach(h=>{STOPS[h]={id:h,n:'Halte '+h,cat:'halte',line:k,x:X(NODES[h][0]),z:Zz(NODES[h][1]),r:0};byId[h]=STOPS[h]});
const NAV=(()=>{
 const n=[],adj=[],key={};const add=(x,z,k)=>{n.push([x,z]);adj.push([]);if(k)key[k]=n.length-1;return n.length-1};
 for(const k in NODES)add(X(NODES[k][0]),Zz(NODES[k][1]),k);
 const raw=[];const eat=(L,t)=>L.forEach(s=>{const q=s.split(' ');for(let i=0;i<q.length-1;i++)raw.push({a:key[q[i]],b:key[q[i+1]],t,s:[]})});
 eat(ROADS,'r');eat(PATHS,'p');
 const near=(L,x,z)=>{let best=null;for(const e of L){const A=n[e.a],C=n[e.b],dx=C[0]-A[0],dz=C[1]-A[1],l=dx*dx+dz*dz||1;let t=((x-A[0])*dx+(z-A[1])*dz)/l;t=Math.max(0,Math.min(1,t));const px=A[0]+dx*t,pz=A[1]+dz*t,d=Math.hypot(px-x,pz-z);if(!best||d<best.d)best={e,t,x:px,z:pz,d}}return best};
 const base=raw.slice(),links=[];
 for(const p of[...PLACES,...FAC]){const q=p.nav?[X(p.nav[0]),Zz(p.nav[1])]:[p.x,p.z],h=near(base,q[0],q[1]);p.door=[h.x,h.z];
  const d=Math.hypot(q[0]-h.x,q[1]-h.z),R=p.nav?0:Math.min(p.r||0,d),k=d?R/d:0;p.front=[q[0]+(h.x-q[0])*k,q[1]+(h.z-q[1])*k];
  const j=add(h.x,h.z);h.e.s.push([h.t,j]);p.node=add(p.front[0],p.front[1]);links.push([j,p.node])}
 const E=[];const link=(a,b,t)=>{const l=Math.hypot(n[a][0]-n[b][0],n[a][1]-n[b][1]);adj[a].push([b,l,t]);adj[b].push([a,l,t]);E.push({a,b,t})};
 for(const e of raw){const s=[[0,e.a],...e.s.sort((p,q)=>p[0]-q[0]),[1,e.b]];for(let i=0;i<s.length-1;i++)link(s[i][1],s[i+1][1],e.t)}
 links.forEach(l=>link(l[0],l[1],'p'));
 for(const h in STOPS){STOPS[h].node=key[h];STOPS[h].front=[STOPS[h].x,STOPS[h].z]}
 function dij(src,road){const N=n.length,D=new Float64Array(N).fill(1e15),P=new Int32Array(N).fill(-1),done=new Uint8Array(N);for(const[i,c]of src)if(c<D[i])D[i]=c;
  for(;;){let u=-1,m=1e15;for(let i=0;i<N;i++)if(!done[i]&&D[i]<m){m=D[i];u=i}if(u<0)break;done[u]=1;for(const[v,l,t]of adj[u]){if(road&&t!=='r')continue;if(D[u]+l<D[v]){D[v]=D[u]+l;P[v]=u}}}
  return{D,P}}
 const trace=(P,i)=>{const o=[];while(i>=0){o.push(n[i]);i=P[i]}return o.reverse()};
 const seed=o=>{if(o.node!==undefined)return[[o.node,0]];const h=near(E,o.x,o.z),A=n[h.e.a],C=n[h.e.b];return[[h.e.a,h.d+Math.hypot(A[0]-h.x,A[1]-h.z)],[h.e.b,h.d+Math.hypot(C[0]-h.x,C[1]-h.z)]]};
 const snap=o=>{if(o.node!==undefined)return[];const h=near(E,o.x,o.z);return[[h.x,h.z]]};
 const pos=o=>o.front||[o.x,o.z];
 const len=p=>{let s=0;for(let i=1;i<p.length;i++)s+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return s};
 const clean=p=>{const o=[];for(const q of p){const l=o[o.length-1];if(l&&Math.hypot(l[0]-q[0],l[1]-q[1])<.6)continue;o.push(q)}for(let i=o.length-2;i>0;i--){const a=o[i-1],b=o[i],c=o[i+1];const l=Math.hypot(c[0]-a[0],c[1]-a[1])||1,d=Math.abs((c[0]-a[0])*(a[1]-b[1])-(a[0]-b[0])*(c[1]-a[1]))/l,f=(b[0]-a[0])*(c[0]-b[0])+(b[1]-a[1])*(c[1]-b[1]);if(d<.4&&f>0)o.splice(i,1)}return o};
 const bestEnd=(D,S)=>S.reduce((m,s)=>D[s[0]]+s[1]<m[1]?[s[0],D[s[0]]+s[1]]:m,[-1,1e16]);
 function walk(A,C){const a=pos(A),c=pos(C),dir=Math.hypot(a[0]-c[0],a[1]-c[1]);
  const r=dij(seed(A)),e=bestEnd(r.D,seed(C));let pts=clean([a,...snap(A),...trace(r.P,e[0]),...snap(C).reverse(),c]);
  if(dir<30&&len(pts)>dir*1.6)pts=[a,c];return{type:'walk',pts,len:len(pts),time:len(pts)/WALK,from:A,to:C}}
 // lintasan angling antar halte
 for(const k in LINES){const L=LINES[k];L.seg=[];const S=L.s,m=L.loop?S.length:S.length-1;for(let i=0;i<m;i++){const r=dij([[key[S[i]],0]],true);L.seg.push(clean(trace(r.P,key[S[(i+1)%S.length]])))}L.segL=L.seg.map(len)}
 const CAB={A:byId.sta,B:byId.stb,C:byId.stc},cd=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
 const RIDES=[];
 for(const k in LINES){const L=LINES[k],S=L.s,m=S.length;for(let i=0;i<m;i++)for(let j=0;j<m;j++){if(i===j)continue;const seq=[],pts=[];let l=0,c=0;
   if(L.loop){for(let q=i;q!==j;q=(q+1)%m){pts.push(...L.seg[q]);l+=L.segL[q];c++}}else{const st=i<j?1:-1;for(let q=i;q!==j;q+=st){pts.push(...(st>0?L.seg[q]:L.seg[q-1].slice().reverse()));l+=L.segL[st>0?q:q-1];c++}}
   RIDES.push({mode:'angling',type:'bus',line:k,from:STOPS[S[i]],to:STOPS[S[j]],a:key[S[i]],b:key[S[j]],pts:clean(pts),len:l,stops:c,time:TUNGGU+l/BUS+c*15})}}
 for(const[a,b,via]of[['A','B'],['B','A'],['C','B'],['B','C'],['A','C','B'],['C','A','B']]){const P=CAB[a],Q=CAB[b],V=via&&CAB[via],pts=[[P.x,P.z],...(V?[[V.x,V.z]]:[]),[Q.x,Q.z]],l=len(pts);RIDES.push({mode:'gantung',type:'cable',from:P,to:Q,via:V,a:P.node,b:Q.node,pts,len:l,time:TUNGGU*(V?2:1)+l/CABLE})}
 function route(A,C,mode){
  const legs=[];if(mode==='jalan'||mode==='sepeda'){legs.push(walk(A,C));if(mode==='sepeda')legs[0].time=legs[0].len/3.3}else{
   const da=dij(seed(A)),dc=dij(seed(C));let b=null;for(const r of RIDES){if(r.mode!==mode)continue;const t=da.D[r.a]/WALK+r.time+dc.D[r.b]/WALK;if(!b||t<b.t)b={t,r}}
   legs.push(walk(A,b.r.from),b.r,walk(b.r.to,C))}
  const R={mode,A,C,legs:legs.filter(l=>l.type!=='walk'||l.len>4),len:0,time:0};if(!R.legs.length)R.legs=[legs[0]];R.legs.forEach(l=>{R.len+=l.len;R.time+=l.time});
  R.walk=R.legs.filter(l=>l.type==='walk').reduce((s,l)=>s+l.len,0);R.pts=[];R.cum=[];let s=0;R.legs.forEach((l,i)=>l.pts.forEach((p,j)=>{if(R.pts.length){const q=R.pts[R.pts.length-1];s+=Math.hypot(p[0]-q[0],p[1]-q[1])}R.pts.push([p[0],p[1],i]);R.cum.push(s)}));R.total=s;R.steps=steps(R);return R}
 const MATA=['utara','timur laut','timur','tenggara','selatan','barat daya','barat','barat laut'];
 const arah=(dx,dz)=>MATA[Math.round(((Math.atan2(dx,-dz)*180/Math.PI+360)%360)/45)%8];
 const LM=[...PLACES.filter(p=>p.m&&p.cat!=='halte'),...Object.values(STOPS)];
 const mark=(x,z,skip,R=60)=>{let b=null;for(const p of LM){if(skip.includes(p.id))continue;const q=p.cat==='halte'?[p.x,p.z]:[p.x,p.z],d=Math.hypot(q[0]-x,q[1]-z)-(p.r||0);if(d<R&&(!b||d<b.d))b={p,d}}return b&&b.p};
 const rd=m=>m<1000?Math.max(10,Math.round(m/10)*10)+' m':(m/1000).toFixed(1).replace('.',',')+' km';
 const dp=(p,a,b,tol)=>{let m=0,k=-1;const A=p[a],C=p[b],dx=C[0]-A[0],dz=C[1]-A[1],l=Math.hypot(dx,dz)||1;for(let i=a+1;i<b;i++){const d=Math.abs((p[i][0]-A[0])*dz-(p[i][1]-A[1])*dx)/l;if(d>m){m=d;k=i}}if(m<=tol||k<0)return b>a?[a,b]:[a];return[...dp(p,a,k,tol).slice(0,-1),...dp(p,k,b,tol)]};
 function steps(R){const o=[];let off=0;
  R.legs.forEach((l,li)=>{
   if(l.type==='bus')o.push({i:'bus',c:LINES[l.line].c,t:'Naik '+LINES[l.line].n+' di '+l.from.n,s:'Turun di '+l.to.n+', '+l.stops+' halte dari sini',at:off,p:l.pts[0]});
   else if(l.type==='cable')o.push({i:'gondola',c:'#d99a00',t:'Naik kereta gantung di '+l.from.n.replace('Stasiun Kereta Gantung','Stasiun'),s:(l.via?'Ganti di Stasiun B, t':'T')+'urun di '+l.to.n.replace('Stasiun Kereta Gantung','Stasiun'),at:off,p:l.pts[0]});
   else{const p=l.pts,cu=[0];for(let i=1;i<p.length;i++)cu.push(cu[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));
    const K=dp(p,0,p.length-1,13),sg=[[K[0],0]];for(let k=1;k<K.length-1;k++){const a=p[K[k-1]],b=p[K[k]],c=p[K[k+1]],g=Math.atan2((b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]),(b[0]-a[0])*(c[0]-b[0])+(b[1]-a[1])*(c[1]-b[1]));if(Math.abs(g)>.55)sg.push([K[k],g])}
    // belokan beruntun di bundaran selatan digabung jadi satu petunjuk
    const bd=i=>Math.abs(Math.hypot(p[i][0]-X(992),p[i][1]-Zz(908))-19)<1.6;for(let k=1;k<sg.length;k++){if(!bd(sg[k][0]))continue;sg[k][2]=1;while(k+1<sg.length&&bd(sg[k+1][0]))sg.splice(k+1,1)}
    sg.forEach(([i,g,ring],k)=>{const e=k<sg.length-1?sg[k+1][0]:p.length-1,A=p[i],E=p[e],L=cu[e]-cu[i],D=p[Math.min(i+1,p.length-1)],dir=arah(E[0]-A[0],E[1]-A[1]),near=mark(A[0],A[1],[R.C.id,R.A.id]),nx=mark(E[0],E[1],[R.A.id,near&&near.id],70);
     if(ring){let j=i;while(j<p.length-2&&bd(j+1))j++;o.push({i:'lurus',t:'Di bundaran, ambil arah '+arah(p[j+1][0]-p[j][0],p[j+1][1]-p[j][1]),s:rd(L),at:off+cu[i],p:A});return}
     const turn=k?(g>0?'kanan':'kiri'):null;
     o.push({i:turn||'lurus',t:turn?'Belok '+turn+(near?' di dekat '+near.n:''):'Ke arah '+dir,s:rd(L)+(nx&&k<sg.length-1&&nx.id!==R.C.id?' sampai dekat '+nx.n:turn?' ke arah '+dir:''),at:off+cu[i],p:A})})}
   off+=len(l.pts);const nl=R.legs[li+1];if(nl){const a=l.pts[l.pts.length-1],b=nl.pts[0];off+=Math.hypot(a[0]-b[0],a[1]-b[1])}});
  o.push({i:'bendera',t:'Sampai di '+(R.C.n||'titik tujuan'),s:'',at:R.total,p:R.pts[R.pts.length-1]});return o}
 function at(R,s){s=Math.max(0,Math.min(R.total,s));let i=1;while(i<R.cum.length-1&&R.cum[i]<s)i++;const a=R.pts[i-1],b=R.pts[i]||a,d=(R.cum[i]-R.cum[i-1])||1,k=(s-R.cum[i-1])/d;return{x:a[0]+(b[0]-a[0])*k,z:a[1]+(b[1]-a[1])*k,leg:b[2],dx:b[0]-a[0],dz:b[1]-a[1]}}
 function project(R,x,z,from=0){let b={d:1e9,s:0};for(let i=1;i<R.pts.length;i++){if(R.cum[i]<from-60)continue;const A=R.pts[i-1],C=R.pts[i],dx=C[0]-A[0],dz=C[1]-A[1],l=dx*dx+dz*dz;if(l<.01)continue;const t=Math.max(0,Math.min(1,((x-A[0])*dx+(z-A[1])*dz)/l)),d=Math.hypot(A[0]+dx*t-x,A[1]+dz*t-z);if(d<b.d-.5)b={d,s:R.cum[i-1]+Math.sqrt(l)*t}}return b}
 const all=A=>{const r=dij(seed(A));return p=>{if(p.node!==undefined)return r.D[p.node];const e=bestEnd(r.D,seed(p));return e[1]}};
 return{n,E,adj,key,all,near:(x,z)=>near(E,x,z),route,at,project,rd,arah,len,base,mark}
})();
