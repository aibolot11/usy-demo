const P=document.body.dataset.p||'',$=i=>document.getElementById(i);
// узор: рога, четыре стороны, ромб
const H='<path d="M60 112V46M60 58C60 22 14 12 14 44C14 66 42 66 40 48M60 58C60 22 106 12 106 44C106 66 78 66 80 48" fill="none" stroke="C" stroke-width="11"/><path d="M60 82 84 112H36Z" fill="C"/>';
const h4=[0,90,180,270].map(a=>`<g transform="rotate(${a} 60 60) translate(27 -1) scale(.55)">${H}</g>`).join('');
const orn=(k,bg,c)=>`<svg viewBox="0 0 120 120" aria-hidden="true"><path fill="${bg}" d="M0 0h120v120H0z"/><g transform="translate(9 9) scale(.85)">${[H,h4,`<path d="M60 2 118 60 60 118 2 60Z" fill="C"/><g transform="translate(30 25) scale(.5)">${H.replaceAll('"C"','"B"')}</g>`][k]}</g></svg>`.replaceAll('"C"',`"${c}"`).replaceAll('"B"',`"${bg}"`);
const C=['Популярное','Кофе','Холодное','К чаю'];
const M=[['cappuccino',1,'Капучино','250 мл',170,1],['boorsok',3,'Боорсоки с каймаком','5 штук',160,1],['icelatte',2,'Айс-латте','350 мл',210,1],['cheesecake',3,'Чизкейк с черникой','140 г',260,1],
['latte',1,'Латте','350 мл',190],['americano',1,'Американо','250 мл',130],['filter',1,'Фильтр','300 мл',180],['tea',1,'Чай с молоком','400 мл',90],
['icecoffee',2,'Колд брю со сливками','350 мл',230],['croissant',3,'Круассан','с маслом',150],['cake',3,'Шоколадный торт','150 г',270],['donut',3,'Пончик','в шоколаде',140],
['',-1,'Капучино и круассан','',290]];
const NP={boorsok:0,tea:1},A=getComputedStyle(document.body),V=n=>A.getPropertyValue(n).trim();
const pic=m=>m[0] in NP?orn(NP[m[0]],V('--main'),NP[m[0]]?V('--orn2'):'#ffffff'):`<img src="${P}img/${m[0]}.webp" width="500" height="625" loading="lazy" alt="">`;
const W=['С собой','В зале'],st={c:0,f:'',q:{},w:0,t:0,name:''};
const som=n=>n.toLocaleString('ru-RU')+' сом',hh=m=>Math.floor(m/60)+':'+String(m%60).padStart(2,'0');
const times=()=>{const d=new Date(),n=d.getHours()*60+d.getMinutes(),o=480,c=1320,r=[];let day='';
 if(n>=o&&n<=c-15)r.push('Через 10 минут');else day=n>c-15?'завтра в ':'в ';
 for(let s=day?o:Math.ceil((n+20)/15)*15;r.length<5&&s<=c-15;s+=15)r.push((day||'в ')+hh(s));return r};
let T=times();
document.body.insertAdjacentHTML('beforeend',`<button class="bar" id="bar" hidden><span id="b1"></span><span id="b2"></span></button>
<dialog id="dg" aria-labelledby="dt"><div class="dl"><div class="dh"><h2 id="dt">Корзина</h2><button class="x" id="x" aria-label="Закрыть">×</button></div>
<div id="one"><ul class="li" id="li"></ul><div class="tt"><span>Итого</span><span id="sum"></span></div>
<fieldset><legend>Как заберёте</legend><div class="ch" id="c-w"></div></fieldset><fieldset><legend>Когда будете</legend><div class="ch" id="c-t"></div></fieldset>
<label for="name">Имя</label><input id="name" autocomplete="given-name" maxlength="40" aria-describedby="er"><p class="er" id="er" role="alert"></p><button class="go" id="go">Оформить заказ</button></div>
<div id="two" hidden><p>Заказ готов. Осталось отправить его в WhatsApp.</p><p class="ms" id="msg"></p><a class="go" id="wa" target="_blank" rel="noopener">Открыть WhatsApp</a><button class="go sec" id="back">Изменить</button></div></div></dialog>`);
const keys=()=>M.map((_,i)=>i).filter(i=>st.q[i]),total=()=>keys().reduce((a,i)=>a+st.q[i]*M[i][4],0),cnt=()=>keys().reduce((a,i)=>a+st.q[i],0);
const q=i=>`<div class="q"><button data-i="${i}" data-d="-1" aria-label="Убрать: ${M[i][2]}">−</button><span>${st.q[i]}</span><button data-i="${i}" data-d="1" aria-label="Добавить: ${M[i][2]}">+</button></div>`;
const chips=(id,a,v)=>$(id).innerHTML=a.map((x,i)=>`<button data-v="${i}" aria-pressed="${i==v}">${x}</button>`).join('');
const text=()=>`Здравствуйте! Заказ с сайта:\n${keys().map(i=>`${M[i][2]}, ${st.q[i]} шт.`).join('\n')}\nИтого: ${som(total())}\n${W[st.w]}, ${T[st.t].toLowerCase()}.\nИмя: ${st.name.trim()}`;
const menu=()=>{chips('tabs',C,st.f?-1:st.c);const f=st.f.toLowerCase();const r=M.map((m,i)=>[m,i]).filter(([m])=>m[1]>0&&(f?m[2].toLowerCase().includes(f):st.c?m[1]==st.c:m[5]));
 $('gr').innerHTML=r.map(([m,i])=>`<article class="it"><div class="ph">${pic(m)}</div><b>${m[2]}</b><small>${m[3]}</small><div class="bt" data-c="${i}"></div></article>`).join('');
 $('no').hidden=r.length>0;draw()};
const draw=()=>{document.querySelectorAll('[data-c]').forEach(e=>{const i=+e.dataset.c;e.innerHTML=`<span>${som(M[i][4])}</span>`+(st.q[i]?q(i):`<button class="pl" data-i="${i}" data-d="1" aria-label="Добавить: ${M[i][2]}">+</button>`)});
 const n=cnt();$('bar').hidden=!n;document.body.classList.toggle('has',n>0);$('b1').textContent='Корзина, '+n;$('b2').textContent=$('sum').textContent=som(total());
 $('li').innerHTML=keys().map(i=>`<li><span>${M[i][2]}</span>${q(i)}<span class="s">${som(st.q[i]*M[i][4])}</span></li>`).join('');chips('c-w',W,st.w);chips('c-t',T,st.t);if(!n&&$('dg').open)$('dg').close()};
const edit=()=>{$('one').hidden=false;$('two').hidden=true;$('er').textContent='';$('dt').textContent='Корзина'};
document.addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(!b)return;const i=+b.dataset.i,d=+b.dataset.d,box=b.closest('[data-c]')?`[data-c="${i}"]`:b.closest('#li')?'#li':'';
 st.q[i]=Math.min(20,(st.q[i]||0)+d);if(st.q[i]<1)delete st.q[i];edit();draw();if(box)(document.querySelector(`${box} [data-i="${i}"][data-d="${d}"]`)||document.querySelector(`${box} [data-i="${i}"]`))?.focus({preventScroll:true})});
const on=(id,f)=>$(id).addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b)return;f(+b.dataset.v);$(id).querySelector(`[data-v="${b.dataset.v}"]`)?.focus({preventScroll:true})});
on('tabs',v=>{st.c=v;st.f='';if($('find'))$('find').value='';menu()});on('c-w',v=>{st.w=v;draw()});on('c-t',v=>{st.t=v;draw()});
$('find')?.addEventListener('input',e=>{st.f=e.target.value.trim();menu()});
$('bar').onclick=()=>{edit();$('dg').showModal()};$('x').onclick=()=>$('dg').close();$('dg').addEventListener('click',e=>{if(e.target==$('dg'))$('dg').close()});
$('name').addEventListener('input',e=>{st.name=e.target.value;$('er').textContent=''});
$('go').onclick=()=>{if(!st.name.trim()){$('er').textContent='Напишите имя, чтобы бариста знал, чей заказ.';$('name').focus();return}
 const was=T[st.t];T=times();if(T[st.t]!==was){const k=T.indexOf(was);st.t=k<0?0:k;draw();if(k<0){$('er').textContent='Это время уже прошло. Проверьте новое.';return}}
 $('msg').textContent=text();$('wa').href='https://wa.me/?text='+encodeURIComponent(text());$('one').hidden=true;$('two').hidden=false;$('dt').textContent='Проверьте заказ';$('dg').scrollTop=0;$('wa').focus({preventScroll:true})};
$('back').onclick=edit;
if($('when'))$('when').textContent=T[0].startsWith('Через')?'Заберёте через 10 минут':'Откроемся '+T[0];
menu();
