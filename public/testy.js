// Skutečné testy pravidel z dum.js. Přepínač vloží do pravidel chybu.
{
const z={hod:21,venku:22,puda:24,prsi:false,doma:true},an=v=>typeof v==='boolean'?(v?'zapnuto':'vypnuto'):typeof v==='number'?v+' °C':v;
const testy=[['V dešti se nezalévá',{prsi:true},'zavlaha',false],['V suchém večeru se zalévá',{},'zavlaha',true],['Při mrazu zůstane voda zavřená',{venku:-3},'zavlaha',false],['Půda přesně na mezi 35 % vodu nedostane',{puda:35},'zavlaha',false],['V horku se zatáhnou žaluzie',{hod:14,venku:31},'zaluzie',true],['V prázdném domě topení drží 17 °C',{venku:3,doma:false},'topeni',17],['Na noc se zamkne',{hod:23},'zamek',true]];
const $=i=>document.getElementById(i),ul=$('testy'),klid=matchMedia('(prefers-reduced-motion:reduce)').matches;let beh=0;
const zn={ok:'<svg viewBox="0 0 24 24" role="img" aria-label="Prošel"><path d="M4 12 10 18 20 6" fill="none" stroke="#8fe9ff" stroke-width="4"/></svg>',ko:'<svg viewBox="0 0 24 24" role="img" aria-label="Neprošel"><path fill="#f3f6fa" d="M0 0H24V24H0Z"/><path d="M6 6 18 18M18 6 6 18" stroke="#060709" stroke-width="4"/></svg>',ne:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="#a3adbd"/></svg>'};
const spust=async rychle=>{const j=++beh,ch=$('chyba').checked;let ok=0;$('souhrn').textContent='Testy běží';
ul.innerHTML=testy.map(t=>`<li class="ceka">${zn.ne}<span>${t[0]}</span></li>`).join('');
for(const[i,[,s,k,ma]]of testy.entries()){if(!rychle&&!klid){await new Promise(r=>setTimeout(r,140));if(j!==beh)return}
const je=rozhodni({...z,...s},ch)[k],p=je===ma,li=ul.children[i];ok+=p;li.className='';li.querySelector('svg').outerHTML=p?zn.ok:zn.ko;if(!p)li.insertAdjacentHTML('beforeend',`<p>Čekali jsme ${an(ma)}, dostali jsme ${an(je)}.</p>`)}
$('souhrn').textContent=ok===testy.length?`Prošlo všech ${ok} testů`:`Prošlo ${ok} ze ${testy.length} testů, chyba nalezena`};
$('spust').addEventListener('click',()=>spust());$('chyba').addEventListener('change',()=>spust());spust(true);
}
