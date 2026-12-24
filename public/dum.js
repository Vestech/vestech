// Pravidla domu. Stejnou funkci kontrolují testy v testy.js.
// stav: hod 0–24, venku °C, puda % vlhkosti, prsi, doma
const rozhodni=(s,chyba=false)=>({
  svetla:s.doma&&(s.hod>=19||s.hod<7)&&s.hod<23&&s.hod>=5,
  topeni:s.venku>=18?0:s.doma?21:17,
  zaluzie:!s.doma||(s.venku>=26&&s.hod>=10&&s.hod<19),
  zavlaha:s.puda<35&&(chyba||!s.prsi)&&s.venku>5&&(s.hod>=20||s.hod<7),
  zamek:!s.doma||s.hod>=22||s.hod<6});
{
const situace={vecer:{hod:21,venku:22,puda:24,prsi:false,doma:true},rano:{hod:6.5,venku:8,puda:46,prsi:false,doma:true},horko:{hod:15,venku:32,puda:24,prsi:false,doma:true},mraz:{hod:2,venku:-12,puda:30,prsi:false,doma:true},pryc:{hod:14,venku:10,puda:46,prsi:false,doma:false}};
const rez=document.getElementById('rez'),psat=(k,v)=>{document.getElementById('v-'+k).textContent=v};
const nastav=k=>{const s=situace[k],d=rozhodni(s);
rez.setAttribute('class',[k,...Object.keys(d).filter(i=>d[i]).map(i=>'d-'+i)].join(' '));
psat('svetla',d.svetla?'Svítí uvnitř i u vchodu':s.doma?'Zhasnutá':'Zhasnutá, nikdo není doma');
psat('topeni',d.topeni?`Drží ${d.topeni} °C, venku je ${s.venku} °C`:`Vypnuté, venku je ${s.venku} °C`);
psat('zaluzie',d.zaluzie?(s.doma?'Zatažené kvůli slunci':'Zatažené'):'Vytažené');
psat('zavlaha',d.zavlaha?`Zalévá, půda má ${s.puda} %`:s.puda>=35?'Půda má vody dost':s.venku<=5?'Vypnutá kvůli mrazu':'Počká na večer');
document.querySelectorAll('[data-s]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===k))};
document.querySelectorAll('[data-s]').forEach(b=>b.addEventListener('click',()=>nastav(b.dataset.s)));nastav('vecer');
// výběr oboru zvýrazní jeho část, druhé kliknutí výběr zruší
const ob=[...document.querySelectorAll('[data-o]')],vyber=k=>{if(k)rez.dataset.v=k;else delete rez.dataset.v;rez.querySelectorAll('[data-k]').forEach(g=>g.classList.toggle('akt',g.dataset.k===k));ob.forEach(e=>e.setAttribute('aria-pressed',e.dataset.o===k))};
ob.forEach(e=>e.addEventListener('click',()=>vyber(rez.dataset.v===e.dataset.o?'':e.dataset.o)));
}
