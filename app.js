{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* cartelera */
const matches=[
  {img:'matchday',a:'Nacional',b:'Once Caldas',t:'7:30',c:'Liga BetPlay',x:'Match Day'},
  {img:'final',a:'Bucaramanga',b:'Santa Fe',t:'6:30',c:'Liga BetPlay',x:'Primera final'},
  {img:'millos',a:'Millonarios',b:'América',t:'8:30',c:'Liga BetPlay',x:'Clásico'},
  {img:'partidazo',a:'Barcelona',b:'Man City',t:'3:00',c:'Internacional',x:'Partidazo'}
];
const rail=document.getElementById('rail');
rail.innerHTML=matches.map(m=>`<article class="match">
  <div class="ph"><img src="img/${m.img}.webp" width="383" height="511" alt="Afiche de ${esc(m.a)} vs ${esc(m.b)}" loading="lazy" decoding="async"></div>
  <div class="board"><div class="comp"><span>${esc(m.x)}</span><b>${esc(m.c)}</b></div>
  <div class="teams"><span>${esc(m.a)}</span><em>vs</em><span>${esc(m.b)}</span></div>
  <div class="time">${m.t}<small>p. m.</small></div></div></article>`).join('');
const step=d=>{const c=rail.querySelector('.match');rail.scrollBy({left:d*((c?c.offsetWidth:320)+24),behavior:'smooth'})};
document.getElementById('prev').onclick=()=>step(-1);
document.getElementById('next').onclick=()=>step(1);
rail.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();step(1)}if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}});

/* alineación: x,y en % de la cancha (arriba ataca) */
const squad=[
  {n:9,name:'La Trionda 90',pr:20000,pos:'Delantero centro',x:50,y:16,d:'La hamburguesa más mundialista: cheddar fundido, queso frito crocante, tocineta ahumada, cebolla caramelizada, maduro en reducción de maracuyá, rúgula y salsa de la casa.'},
  {n:11,name:'Champions',pr:25000,pos:'Extremo izquierdo',x:20,y:22,d:'Hamburguesa con carne de res, longaniza, maíz tierno y guacamole. Juega las noches grandes.'},
  {n:7,name:'Premier League',pr:22000,pos:'Extremo derecho',x:80,y:22,d:'Hamburguesa de doble carne de res. Intensa de principio a fin, como la liga inglesa.'},
  {n:8,name:'Salchipapa personal',pr:18000,pos:'Volante mixto',x:24,y:44,d:'Salchicha, papa a la francesa y queso fundido. La que nunca falta en la mesa futbolera.'},
  {n:10,name:'Parrillada 90\' VIP',pr:35000,pos:'Enganche',x:50,y:36,d:'La 10 de la casa: pechuga, carne de res, longaniza, chorizo y papa criolla. Reparte juego para toda la mesa.'},
  {n:6,name:'Mazorcada',pr:26000,pos:'Volante de marca',x:76,y:44,d:'Papa a la francesa, maíz tierno, pollo y carne desmechados, papa fosforito y queso. Sostiene hasta el pitazo final.'},
  {n:3,name:'Chicharroncitos',pr:9000,pos:'Lateral izquierdo',x:14,y:64,d:'Entrada con guacamole y papa criolla. Abre el partido por la banda.'},
  {n:4,name:'Churrasco',pr:35000,pos:'Central',x:38,y:68,d:'Corte a la parrilla con papa a la francesa, patacón y ensalada. Imponente en el juego aéreo.'},
  {n:2,name:'Costillas BBQ',pr:30000,pos:'Central',x:62,y:68,d:'Costillas en salsa BBQ con papa a la francesa, patacón y ensalada.'},
  {n:5,name:'Limonada de coco',pr:8500,pos:'Lateral derecho',x:86,y:64,d:'Refresca la defensa cuando el partido se calienta.'},
  {n:1,name:'Tinto campesino',pr:2500,pos:'Portero',x:50,y:86,d:'Tinto con clavos y canela. El último hombre: te mantiene despierto hasta los penales.'}
];
const cop=v=>'$ '+String(v).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const field=document.getElementById('field'),card=document.getElementById('card');
field.insertAdjacentHTML('beforeend',squad.map((p,i)=>`<button type="button" class="pl" data-i="${i}" style="left:${p.x}%;top:${p.y}%" aria-pressed="false"><i>${p.n}</i><span>${esc(p.name)}</span></button>`).join(''));
card.innerHTML=`<div class="swap" id="cardBody" aria-live="polite"></div>
  <div class="line">${squad.map((q,j)=>`<button type="button" class="chip" data-j="${j}" aria-pressed="false">${esc(q.name)}</button>`).join('')}</div>
  <p class="fine">Mira todo lo demás en <a href="#carta">la carta completa</a>.</p>`;
const cardBody=document.getElementById('cardBody');
/* solo cambia el texto de la ficha: los botones no se reconstruyen y el foco no se pierde */
const pick=i=>{
  const p=squad[i];
  field.querySelectorAll('.pl').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.i==i)));
  card.querySelectorAll('.chip').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.j==i)));
  cardBody.innerHTML=`<span class="pos">${esc(p.pos)}</span><h3><b>${p.n}</b>${esc(p.name)}</h3><p class="price-s">${cop(p.pr)}</p><p>${esc(p.d)}</p>`;
  cardBody.classList.remove('swap');void cardBody.offsetWidth;cardBody.classList.add('swap');
};
field.addEventListener('click',e=>{const b=e.target.closest('.pl');if(b)pick(+b.dataset.i)});
card.addEventListener('click',e=>{const b=e.target.closest('.chip');if(b)pick(+b.dataset.j)});
pick(0);


/* carta completa: "Nombre|precio|descripción" */
const carta=[
 {t:'Hamburguesas',g:[
  {h:'Hamburguesas de liga',n:'Base: pan artesanal, queso, jamón, cebolla caramelizada, lechuga, tomate y salsas de la casa. En combo con papa y gaseosa, +$ 5.000.',i:[
   '*La Trionda 90|20000|Queso cheddar fundido, queso frito crocante, tocineta ahumada, cebolla caramelizada, maduro en reducción de maracuyá, rúgula, salsa de la casa',
   'Liga BetPlay|16000|Carne de res','La Liga|17000|Pollo crispy','Bundesliga|20000|Carne de res, pollo crispy','Ligue 1|20000|Carne de res, pollo a la plancha',
   'Premier League|22000|Doble carne de res','Europa League|23000|Carne de res, tocineta, piña','MX|23000|Carne de res, tocineta, pimentón, jalapeños',
   'MLS|20000|Pollo, champiñones','Serie A|25000|Patacón, carne de res, chorizo, tocineta, guacamole','Champions|25000|Carne de res, longaniza, maíz tierno, guacamole']}]},
 {t:'Platos fuertes',g:[
  {h:'Entradas',i:['Chicharroncitos|9000|Guacamole, papa criolla','Canasticas de patacón|9000|Carne desmechada, guacamole']},
  {h:'Carnes',n:'Todos los platos van acompañados de papa a la francesa, patacón y ensalada.',i:['Sobrebarriga|32000|Arroz, papa a la francesa, patacón, ensalada','Churrasco|35000|','Punta de anca|35000|','Lomo de cerdo|32000|','Chuleta valluna|31000|']},
  {h:'Pechugas',n:'Acompañadas de papa a la francesa, patacón y ensalada.',i:['A la plancha|32000|','Gratinada|34000|','En salsa de champiñones|36000|','Hawaiana|35000|','Milanesa de pollo|33000|','Alitas|25000|Papa a la francesa','Costillas BBQ|30000|Papa a la francesa, patacón, ensalada']},
  {h:'Truchas',n:'Acompañadas de papa a la francesa, patacón y ensalada.',i:['A la plancha|30000|','Gratinada|32000|','En salsa de champiñones|34000|','Hawaiana|34000|']}]},
 {t:'Sándwiches y especiales',g:[
  {h:'Sándwiches',i:['Pollo|18000|Pan, pollo, jamón de cerdo, jamón de pollo, queso, salsas, vegetales','Birria|20000|Pan, sobrebarriga, jamón de cerdo, jamón de pollo, queso, guacamole, salsas, vegetales','Mixto|24000|Pan, pollo desmechado, carne desmechada, jamón de cerdo, jamón de pollo, queso, salsas, vegetales']},
  {h:'Especiales',i:['*Parrillada 90\' VIP|35000|Pechuga, carne de res, longaniza, chorizo, papa criolla','Mazorcada|26000|Papa a la francesa, maíz tierno, pollo desmechado, carne desmechada, papa fosforito, queso','Patacón relleno|25000|Carne desmechada, maíz tierno, hogao, queso fundido','Salchipapa personal|18000|Salchicha, papa a la francesa, queso fundido']}]},
 {t:'Hot dogs y papas',g:[
  {h:'Hot dogs',n:'En combo con papa y gaseosa, +$ 5.000.',i:['Pichichi|11000|Cebolla, salchicha americana, queso, salsas','The Killer|14000|Salchicha americana, cebolla, carne desmechada, salsa, queso']},
  {h:'MVP · cajitas de papas',i:['MVP Pollo|15000|Papa, pollo, queso, salsas, guacamole','MVP Desmechada|14000|Papa francesa, carne desmechada, queso, salsas, guacamole']},
  {h:'Pasabocas',i:['Pastel de pollo|4000|','Empanada|3500|']}]},
 {t:'Cafetería y postres',g:[
  {h:'Bebidas calientes',i:['Tinto americano|2200|','Tinto campesino|2500|Clavos y canela','Expreso|3000|','Macchiato|4300|','Perico|3500|','Latte|4300|','Capuchino clásico|5500|','Capuchino de sabores|6000|Vainilla o arequipe','Capuchino con licor|7500|','Mocaccino|6000|','Chocolate|4000|','Milo|5000|','Milo con masmelos|6000|','Té en agua|2500|','Té en leche|4300|','Aromática de hierbas|2000|','Aromática de frutas|3200|Papayuela, fresa, mora']},
  {h:'Postres',i:['Brownie con helado|8500|','Cheesecake|8000|','Copa de helado|6000|']}]},
 {t:'Bebidas frías',g:[
  {h:'Jugos y limonadas',i:['Jugo natural en agua|6000|','Jugo natural en leche|7000|','Limonada natural|5500|','Limonada de hierbabuena|5500|','Limonada cerezada|7000|','Limonada de coco|8500|','Milo frío|5000|','Ginger|7500|','Granizado de café|6500|','Granizado frutal|10000|','Malteada|13000|','Soda saborizada|13000|']},
  {h:'Gaseosas',i:['Gaseosa 400 ml|4000|','Pony Malta|3000|','Cola y Pola|3000|','Agua en botella|3000|']}]},
 {t:'Cervezas',g:[
  {h:'Nacionales',i:['Águila|4500|','Águila Light|4400|','Poker|4200|','Club Colombia|5000|','Andina|4000|','Costeña Bacana|4000|','3 Cordilleras|10000|','Reds|1500|']},
  {h:'Importadas y otras',i:['Corona|9000|','Coronita|5000|','Heineken|4500|','Stella|7000|','Sol|4000|','Budweiser 250 ml|5000|','Smirnoff 275 ml|12000|','Four Loko|20000|']}]},
 {t:'Licores',g:[
  {h:'Aguardiente',i:['Aguardiente Líder, botella|100000|','Aguardiente Líder, media|55000|','Onix, botella|110000|','Onix, media|60000|']},
  {h:'Ron',i:['Ron Boyacá, botella|100000|','Ron Boyacá, media|55000|','Ron Viejo de Caldas, botella|110000|','Ron Viejo de Caldas, media|60000|','Bacardi|110000|']},
  {h:'Whisky',i:["Buchanan's Master|290000|","Buchanan's Deluxe|250000|","Jack Daniel's Honey|240000|","Chivas 12 años|220000|","Jack Daniel's|220000|","Jack Daniel's Fire|220000|",'Old Parr|210000|','Johnnie Walker|125000|','Something Special|110000|','Black and White|90000|']},
  {h:'Vodka y tequila',i:['Smirnoff (vodka)|100000|','Don Julio Añejo|120000|','José Cuervo|153000|','3 Caballos|170000|']}]}
];
const tabs=document.getElementById('tabs'),panel=document.getElementById('panel');
tabs.innerHTML=carta.map((c,i)=>`<button type="button" class="tab" role="tab" id="tab-${i}" aria-controls="panel" aria-selected="false" tabindex="-1">${esc(c.t)}</button>`).join('');
const showTab=(i,focus)=>{
  tabs.querySelectorAll('.tab').forEach((b,j)=>{b.setAttribute('aria-selected',j===i);b.tabIndex=j===i?0:-1});
  const b=tabs.children[i];panel.setAttribute('aria-labelledby',b.id);
  if(focus){b.focus();b.scrollIntoView({block:'nearest',inline:'nearest'})}
  panel.innerHTML=carta[i].g.map(g=>`<div class="grp swap"><h3>${esc(g.h)}</h3>${g.n?`<p class="gn">${esc(g.n)}</p>`:''}<ul>${g.i.map(r=>{
    const star=r[0]==='*';const [n,pr,d]=(star?r.slice(1):r).split('|');
    return `<li${star?' class="star"':''}><div class="r"><b>${esc(n)}</b><i></i><span>${cop(pr)}</span></div>${d?`<p class="d">${esc(d)}</p>`:''}</li>`}).join('')}</ul></div>`).join('');
};
tabs.addEventListener('click',e=>{const b=e.target.closest('.tab');if(b)showTab([...tabs.children].indexOf(b))});
tabs.addEventListener('keydown',e=>{const cur=[...tabs.children].findIndex(b=>b.getAttribute('aria-selected')==='true');
  if(e.key==='ArrowRight'){e.preventDefault();showTab((cur+1)%carta.length,true)}
  if(e.key==='ArrowLeft'){e.preventDefault();showTab((cur-1+carta.length)%carta.length,true)}});
showTab(0);

/* reloj de partido según scroll */
const minEl=document.getElementById('min'),half=document.getElementById('half');
let ticking=false;
const clock=()=>{
  ticking=false;
  const h=document.documentElement.scrollHeight-innerHeight;
  const f=h>0?Math.min(1,Math.max(0,scrollY/h)):0;
  const m=Math.round(f*90);
  minEl.textContent=f>=.995?"90+'":m+"'";
  half.textContent=m<45?'1T':m===45?'ET':'2T';
};
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(clock)}},{passive:true});
clock();


/* reserva */
const form=document.getElementById('res'),out=document.getElementById('out'),msg=document.getElementById('msg'),err=document.getElementById('err');
const d=document.getElementById('d');
const now=new Date();const hoy=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;d.min=hoy;
form.addEventListener('submit',e=>{
  e.preventDefault();
  const n=form.n.value.trim();
  if(!n){err.textContent='Escribe tu nombre para preparar el mensaje.';form.n.focus();return}
  if(d.value&&d.value<hoy){err.textContent='Elige una fecha de hoy en adelante.';d.focus();return}
  err.textContent='';
  let fecha='';
  if(d.value){const [y,mo,da]=d.value.split('-').map(Number);fecha=new Date(y,mo-1,da).toLocaleDateString('es-CO',{weekday:'long',day:'numeric',month:'long'})}
  const partido=form.m.value.trim();
  msg.textContent=`¡Hola, Minuto 90! Soy ${n} y quiero reservar una mesa para ${form.p.value} personas`+(fecha?` el ${fecha}`:'')+(partido?` para ver ${partido}`:'')+'. ¿Tienen disponibilidad?';
  document.getElementById('wa').href='https://wa.me/573145364260?text='+encodeURIComponent(msg.textContent);
  out.classList.add('on');
});
let copyT=0;
document.getElementById('copy').addEventListener('click',async e=>{
  const b=e.currentTarget;
  clearTimeout(copyT);
  try{await navigator.clipboard.writeText(msg.textContent);b.textContent='¡Copiado!'}
  catch{const r=document.createRange();r.selectNodeContents(msg);const sel=getSelection();sel.removeAllRanges();sel.addRange(r);b.textContent='Texto seleccionado'}
  copyT=setTimeout(()=>b.textContent='Copiar mensaje',2200);
});
}
