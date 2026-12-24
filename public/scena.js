// Úvodní 3D scéna: robotické rameno vypaluje laserem logo. Panel vedle ukazuje, který řádek programu právě běží.
{
const el=document.getElementById('scena'),hero=document.getElementById('uvod'),kod=document.getElementById('kod'),stav=document.getElementById('stav');
const klid=matchMedia('(prefers-reduced-motion:reduce)').matches;
const program=['async function vypalLogo() {','  for (const tvar of logo) {','    await rameno.najed(tvar)','    laser.zapni(82)','    await rameno.obkresli(tvar)','    await rameno.vyplnit(tvar)','    laser.vypni()','  }','  await over(plech, logo)','}'];
const barvy=t=>t.replace(/\b(async|function|await|for|const|of)\b|(\b\w+)(?=\()|(\b\d+\b)/g,(m,a,b,c)=>a?`<i>${m}</i>`:c?`<u>${m}</u>`:`<b>${m}</b>`);
kod.innerHTML=program.map(r=>`<span>${barvy(r)}</span>`).join('');
let radek=-1;const ukaz=n=>{if(n!==radek){kod.children[radek]?.classList.remove('ted');kod.children[n].classList.add('ted');radek=n}};
// 1) dráhy: obrys každého tvaru, u značky i šrafy
const W=270,V=190,M=4,pl=document.createElement('canvas');pl.width=W*M;pl.height=V*M;const x=pl.getContext('2d');x.lineCap='round';
const kroky=[];LOGO.forEach(([jm,ba,d,sraf],n)=>{const P=new Path2D(d);const bod=(X,Y,on,r)=>kroky.push({X,Y,on,r,n,jm,ba,P});
d.split(/(?=M)/).filter(Boolean).forEach(s=>{const e=document.createElementNS('http://www.w3.org/2000/svg','path');e.setAttribute('d',s);const L=e.getTotalLength(),k=Math.ceil(L/1.5);for(let i=0;i<=k;i++){const q=e.getPointAtLength(L*i/k);bod(q.x,q.y,i>0,i>0?4:2)}});
if(sraf){let sm=0;x.setTransform(1,0,0,1,0,0);for(let Y=16;Y<112;Y+=2.6){let a=null,b=null;for(let X=80;X<192;X+=.5)if(x.isPointInPath(P,X,Y)){a??=X;b=X}if(a!==null&&b-a>1){if(sm++%2)[a,b]=[b,a];const k=Math.ceil(Math.abs(b-a)/3);for(let i=0;i<=k;i++)bod(a+(b-a)*i/k,Y,i>0,5)}}}
kroky.push({...kroky[kroky.length-1],on:false,r:6,vypln:true})});
const smaz=()=>{x.setTransform(M,0,0,M,0,0);x.globalAlpha=1;x.fillStyle='#000';x.fillRect(0,0,W,V);x.strokeStyle='#2b3444';x.lineWidth=.6;x.strokeRect(6,6,W-12,V-12)};
const pal=i=>{const k=kroky[i],p=kroky[i-1];if(k.vypln){x.fillStyle=k.ba;x.globalAlpha=.88;x.fill(k.P);x.globalAlpha=1}else if(k.on&&p){x.strokeStyle=k.ba;x.lineWidth=k.r===5?1.5:1.1;x.beginPath();x.moveTo(p.X,p.Y);x.lineTo(k.X,k.Y);x.stroke()}};
smaz();
try{
const T=THREE,r=new T.WebGLRenderer({canvas:el,antialias:true,powerPreference:'high-performance'});
r.outputEncoding=T.sRGBEncoding;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.05;
const s=new T.Scene();s.background=new T.Color('#060709');
const cam=new T.PerspectiveCamera(32,1,.1,60);
const env=new T.Scene();env.background=new T.Color('#0a0d14');
for(const[c,X,y,z,w,h]of[['#ffffff',-4,6,3,5,2],['#2e5bff',7,2,-3,2,7],['#8fe9ff',-7,1,-4,1.5,6]]){const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(6),side:T.DoubleSide}));m.position.set(X,y,z);m.lookAt(0,1,0);env.add(m)}
s.environment=new T.PMREMGenerator(r).fromScene(env,.03).texture;
const key=new T.DirectionalLight('#ffffff',1.5);key.position.set(-4,8,5);const rim=new T.DirectionalLight('#2e5bff',3);rim.position.set(6,3,-6);s.add(key,rim);
const bila=new T.MeshStandardMaterial({color:'#dfe5ec',roughness:.3,metalness:.25}),tma=new T.MeshStandardMaterial({color:'#14171d',roughness:.35,metalness:.9}),svit=new T.MeshBasicMaterial({color:'#2e5bff'});
const kus=(g,m,p,X=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(X,y,z);p.add(o);return o};
const valec=(a,b,h)=>new T.CylinderGeometry(a,b,h,48);
const kloub=(p,R,w)=>{const g=new T.Group();g.rotation.x=Math.PI/2;p.add(g);kus(valec(R,R,w),bila,g);kus(valec(R*.72,R*.72,w+.08),tma,g);kus(new T.TorusGeometry(R*.72,.018,8,48),svit,g,0,w/2+.04).rotation.x=Math.PI/2};
const clanek=(p,L,a,b)=>{kus(valec(b,a,L),bila,p,L/2).rotation.z=-Math.PI/2;kus(valec(b*1.04,a,L*.16),tma,p,L*.62).rotation.z=-Math.PI/2};
const L1=2.3,L2=2.15,H=1.05,N=.72;
const otoc=new T.Group();s.add(otoc);kus(valec(.72,.86,.22),tma,otoc,0,.11);kus(valec(.5,.62,.6),bila,otoc,0,.5);kus(new T.TorusGeometry(.63,.02,8,64),svit,otoc,0,.24).rotation.x=Math.PI/2;
const ram=new T.Group();ram.position.y=H;otoc.add(ram);kloub(ram,.42,.74);clanek(ram,L1,.3,.22);
const lok=new T.Group();lok.position.x=L1;ram.add(lok);kloub(lok,.33,.6);clanek(lok,L2,.23,.15);
const zap=new T.Group();zap.position.x=L2;lok.add(zap);kloub(zap,.22,.42);kus(valec(.07,.14,.5),tma,zap,.38).rotation.z=-Math.PI/2;kus(valec(.035,.06,.14),svit,zap,.66).rotation.z=-Math.PI/2;
// stůl a plech
const stul=new T.MeshStandardMaterial({color:'#0b0e14',roughness:.55,metalness:.6,envMapIntensity:.3});kus(new T.BoxGeometry(6,.16,3.6),stul,s,1.75,-.08,.45);kus(new T.BoxGeometry(6,.012,.012),svit,s,1.75,-.02,2.255);
const plech=new T.Group();plech.position.set(2.45,.62,1);plech.rotation.x=.5;s.add(plech);
kus(new T.BoxGeometry(2.8,.06,2),new T.MeshStandardMaterial({color:'#2a313d',roughness:.45,metalness:.8,envMapIntensity:.3}),plech);
const tex=new T.CanvasTexture(pl);tex.encoding=T.sRGBEncoding;tex.anisotropy=8;const lic=kus(new T.PlaneGeometry(2.7,1.9),new T.MeshBasicMaterial({map:tex,blending:T.AdditiveBlending,transparent:true,depthWrite:false,toneMapped:false}),plech,0,.034);lic.rotation.x=-Math.PI/2;
for(const X of[-1.1,1.1])kus(new T.BoxGeometry(.1,.7,.1),tma,s,2.45+X,.35,.4);
// laser, záře a jiskry
const paprsek=kus(valec(.012,.012,1),new T.MeshBasicMaterial({color:'#c9f5ff',transparent:true,opacity:.95,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}),s);
const zc=document.createElement('canvas');zc.width=zc.height=64;const zx=zc.getContext('2d'),gr=zx.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'#fff');gr.addColorStop(.2,'#8fe9ff');gr.addColorStop(1,'#2e5bff00');zx.fillStyle=gr;zx.fillRect(0,0,64,64);const zt=new T.CanvasTexture(zc);
const zar=new T.Sprite(new T.SpriteMaterial({map:zt,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}));s.add(zar);const svetlo=new T.PointLight('#8fe9ff',3,3.2);s.add(svetlo);
const J=70,jp=new Float32Array(J*3).fill(-9),jv=Array.from({length:J},()=>({t:0,x:0,y:0,z:0})),jg=new T.BufferGeometry();jg.setAttribute('position',new T.BufferAttribute(jp,3));const jis=new T.Points(jg,new T.PointsMaterial({map:zt,size:.09,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));jis.frustumCulled=false;s.add(jis);let jn=0;
// pohyb
const hrot=new T.Vector3(1.6,1.5,.8),cil=new T.Vector3(),bod=new T.Vector3();let i=0,zb=0,sviti=false,faze='domu',cekej=0,vidi=true,pred=0;
const naPlech=(X,Y)=>{cil.set((X-W/2)/100,.034,(Y-V/2)/100);return plech.localToWorld(cil)};
const poloz=()=>{const R=Math.hypot(hrot.x,hrot.z),dy=hrot.y+N-H,d=Math.min(L1+L2-.02,Math.hypot(R,dy));otoc.rotation.y=-Math.atan2(hrot.z,hrot.x);
const a=Math.atan2(dy,R)+Math.acos((d*d+L1*L1-L2*L2)/(2*d*L1)),b=Math.acos((L1*L1+L2*L2-d*d)/(2*L1*L2))-Math.PI;ram.rotation.z=a;lok.rotation.z=b;zap.rotation.z=-Math.PI/2-a-b};
const tvaru=LOGO.length;
const krokuj=dt=>{sviti=false;
if(faze==='domu'){ukaz(0);cekej+=dt;hrot.lerp(cil.set(1.8,1.7,.7),1-Math.exp(-dt*4));stav.textContent='Návrat do výchozí polohy';if(cekej>.9){faze='pal';cekej=0}}
else if(faze==='pal'){let ujet=175*dt;while(ujet>0&&i<kroky.length){const k=kroky[i],p=kroky[Math.max(0,i-1)],D=Math.hypot(k.X-p.X,k.Y-p.Y)*(k.on?1:.55)+(k.vypln?14:.01);if(zb+ujet>=D){ujet-=D-zb;zb=0;pal(i);i++}else{zb+=ujet;ujet=0}}
const k=kroky[Math.min(i,kroky.length-1)];sviti=k.on;ukaz(k.r);const q=kroky[Math.max(0,i-1)];naPlech(q.X,q.Y);bod.copy(cil);cil.y+=.3;hrot.lerp(cil,1-Math.exp(-dt*(k.on?60:14)));stav.textContent=`${k.jm}, tvar ${k.n+1} z ${tvaru}`;tex.needsUpdate=true;if(i>=kroky.length){faze='over';cekej=0}}
else if(faze==='over'){ukaz(8);cekej+=dt;hrot.lerp(cil.set(2.3,2,.6),1-Math.exp(-dt*2.5));
if(cekej>1){const c=(X,Y)=>x.getImageData(X*M,Y*M,1,1).data[2]>90;const ok=LOGO.filter(([,,d])=>{const e=document.createElementNS('http://www.w3.org/2000/svg','path');e.setAttribute('d',d);const q=e.getPointAtLength(3);return c(q.x,q.y)}).length;if(cekej<99){stav.textContent=`Ověřeno: vypáleno ${ok} z ${tvaru} tvarů`;faze='hotovo';cekej=0}}else stav.textContent='Kontrola výsledku'}
else{cekej+=dt;if(cekej>4){smaz();tex.needsUpdate=true;i=0;zb=0;cekej=0;faze='domu'}}};
const kresli=dt=>{if(dt)krokuj(dt);poloz();paprsek.visible=zar.visible=svetlo.visible=sviti;
if(sviti){const h=hrot.y-bod.y;paprsek.scale.y=h;paprsek.position.set((hrot.x+bod.x)/2,bod.y+h/2,(hrot.z+bod.z)/2);const m=.42+.12*Math.random();zar.scale.set(m,m,1);zar.position.copy(bod);svetlo.position.set(bod.x,bod.y+.2,bod.z+.1);for(let n=0;n<2;n++){const o=jv[jn],a=Math.random()*6.3,v=.5+Math.random()*1.1;o.t=.45;o.x=Math.cos(a)*v;o.z=Math.sin(a)*v;o.y=1+Math.random()*1.4;jp[jn*3]=bod.x;jp[jn*3+1]=bod.y;jp[jn*3+2]=bod.z;jn=(jn+1)%J}}
jv.forEach((o,n)=>{if(o.t>0){o.t-=dt;o.y-=6*dt;jp[n*3]+=o.x*dt;jp[n*3+1]+=o.y*dt;jp[n*3+2]+=o.z*dt}else jp[n*3+1]=-9});jg.attributes.position.needsUpdate=true;r.render(s,cam)};
const velikost=()=>{const w=el.clientWidth,h=el.clientHeight,si=innerWidth>1100;if(!w||!h)return;r.setPixelRatio(Math.min(devicePixelRatio,si?1.75:2));r.setSize(w,h,false);cam.aspect=w/h;
if(si){cam.position.set(1.9,5.4,12);cam.lookAt(1.9,1.35,.4);cam.setViewOffset(w,h,-Math.min(w*.25,340),-h*(h<760?.2:.17),w,h)}else{const z=Math.min(20,12.6/(w/h));cam.position.set(1.6,1.4+z*.36,z);cam.lookAt(1.6,1.35,.4);cam.setViewOffset(w,h,0,-h*.26,w,h)}cam.updateProjectionMatrix();kresli(0)};
const doKonce=()=>{while(i<kroky.length)pal(i++);tex.needsUpdate=true;faze='hotovo';cekej=0;hrot.set(2.3,2,.6);ukaz(8);stav.textContent=`Vypáleno ${tvaru} z ${tvaru} tvarů`};
window.scena={posun:t=>{for(let k=0;k<t*30;k++)krokuj(1/30);kresli(.001)},konec:()=>{doKonce();kresli(0)}};
if(klid)doKonce();else{const z=kroky.findIndex(k=>k.n===1&&k.r===5)+60;while(i<z)pal(i++);faze='pal';tex.needsUpdate=true}
new ResizeObserver(velikost).observe(el);velikost();
new IntersectionObserver(e=>{vidi=e[0].isIntersecting}).observe(hero);
if(!klid){const f=t=>{const dt=Math.min(.05,(t-pred)/1000);pred=t;if(vidi&&!document.hidden)kresli(dt);requestAnimationFrame(f)};requestAnimationFrame(f)}
}catch(e){hero.classList.add('bez3d');ukaz(4)}
}
