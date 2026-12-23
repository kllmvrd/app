
(()=>{
const root=document.getElementById('fh');
const names=['Томаты','Авокадо','Руккола','Сыр','Яйца','Лосось'];
const dishes=[
['Лосось с томатами и рукколой',[0,2,5],20,[392,36,24,8]],
['Омлет с томатами и сыром',[0,3,4],15,[354,25,26,5]],
['Салат с яйцом и авокадо',[1,2,4],12,[318,16,24,9]],
['Лосось с авокадо и томатами',[0,1,5],25,[492,38,32,13]]
];
const paths={search:'M20 20L16 16M10.5 18a7.5 7.5 0 1 1 .01 0',book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',heart:'M12 21 3.8 13C-3 5.2 7.5 0 12 7c4.5-7 15-1.8 8.2 6Z',arrow:'M3 12h17m-7-7 7 7-7 7',plus:'M5 12h14M12 5v14',check:'M4 13l5 5L20 6',time:'M12 22a10 10 0 1 1 .01 0M12 6v6l4 2',close:'M5 5l14 14M19 5 5 19',tune:'M3 7h3m5 0h10M3 17h10m5 0h3M8.5 9.5a2.5 2.5 0 1 1 .01 0M15.5 19.5a2.5 2.5 0 1 1 .01 0',spark:'M10 3Q9 11 2 13q7 1 8 9 2-8 9-9-7-2-9-10ZM19 2v6m-3-3h6',nutrition:'M5 19v-6m7 6V5m7 14V9',back:'M21 12H4m7-7-7 7 7 7',undo:'M4 6v6h6M4 12C8 3 21 4 21 13q0 7-9 7'};
const icon=n=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[n]+'"/></svg>';
const art=(n,i)=>document.getElementById('fh-'+n).innerHTML.replaceAll('id="ff-','id="ff'+i+'-').replaceAll('#ff-','#ff'+i+'-');
const btn=(a,t,c='',extra='')=>'<button type="button" class="'+c+'" data-act="'+a+'" '+extra+'>'+t+'</button>';
const food=i=>'<span class="food" style="background-position:'+i%3*50+'% '+(i>2?100:0)+'%"></span>';
const meal=(i,extra='')=>'<span role="img" aria-label="'+dishes[i][0]+'" class="meal '+extra+'" style="background-position:'+(i%2?100:0)+'% '+(i>1?100:0)+'%"></span>';
const set=new Set(),liked=new Set();
let screen='home',term='',fast=0,protein=0,strict=false,level=false,pos=0,filters=false,last=null;
function hits(){
  const ids=[0,1,2,3],score=i=>dishes[i][1].filter(k=>set.has(k)).length;
  return ids.filter(i=>(!strict||!set.size||score(i)===3)&&(!fast||dishes[i][2]<=fast)&&dishes[i][3][1]>=protein).sort((a,b)=>score(b)-score(a))
}

function tiles(){
  return names.map((n,i)=>n.toLowerCase().includes(term.toLowerCase().trim())?btn('pick'+i,food(i)+'<span class="even">'+n+'<span class="pick">'+icon(set.has(i)?'check':'plus')+'</span></span>','','aria-pressed="'+set.has(i)+'"'):'').join('')||'<p class="note">В демо шесть продуктов. Попробуй «сыр» или «томаты».</p>'
}
const mode=()=>'<div class="mode">'+btn('home','Подобрать рецепт',['inspire'].includes(screen)?'':'on')+btn('inspire',icon('spark')+'Вдохновиться',screen==='inspire'?'on':'')+'</div>';
function home(){
 if(screen==='home')return mode()+'<h2>Что приготовим?</h2><label class="search">'+icon('search')+'<input type="search" aria-label="Поиск продуктов" placeholder="Найти продукт"></label><div class="line"><h3>Продукты'+(set.size?' · '+set.size:'')+'</h3>'+btn('reset','Сбросить')+'</div><div class="grid">'+tiles()+'</div><div class="filters">'+btn('filters',icon('time')+(fast?'До '+fast+' мин':'Время'),fast?'chosen':'')+btn('filters',icon('nutrition')+(protein?'Б ≥ '+protein+' г':'КБЖУ'),protein?'chosen':'')+btn('filters',icon('tune')+'Фильтры',(strict||level)?'chosen':'')+'</div>'+btn('results','Подобрать рецепты'+icon('arrow'),'cta');
}
const opts=(name,labels,vals,v)=>'<div class="opts">'+labels.map((n,k)=>btn(name+vals[k],n,vals[k]===v?'chosen':'','aria-pressed="'+(vals[k]===v)+'"')).join('')+'</div>';
const sheet=()=>'<div class="controls"><div class="sheet"><div class="line"><h2>Фильтры</h2>'+btn('hide',icon('close'),'iconbtn','aria-label="Закрыть"')+'</div><h3>Продукты</h3>'+opts('strict',['Только из того, что есть','Могу докупить'],[1,0],+strict)+'<h3>Время приготовления</h3>'+opts('time',['Любое','До 15 мин','До 30 мин'],[0,15,30],fast)+'<h3>Белок на порцию</h3>'+opts('protein',['Любой','От 20 г','От 30 г','От 35 г'],[0,20,30,35],protein)+'<h3>Сложность приготовления</h3>'+opts('level',['Любая','Низкая'],[0,1],+level)+btn('hide','Применить'+icon('check'),'cta')+'</div></div>';
const phones=[...root.querySelectorAll('.phone')];
const inChat=root.hasAttribute('data-inline')||root.classList.contains('viz-carousel');
const compare=root.classList.contains('iphones');
if(compare)screen='results';
const key='foodform.book.v1';
let theme=1, personal=[], draft=null, editing=-1, here=-1, via='home', portion=1, alertText='';
const escapeText=value=>String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const title=t=>'<h2 class="main-title">'+escapeText(t)+'</h2>';
const group=t=>'<h3 class="spaced">'+t+'</h3>';
const back=(where,text)=>btn(where,icon('back')+text,'sm');
const how=[
 ['Обсуши филе и приправь его солью и перцем.','Обжарь на сковороде до полной готовности.','Нарежь томаты, смешай с рукколой и подай с лососем.'],
 ['Нарежь томаты, натри сыр. Взбей яйца.','Прогрей томаты на сковороде и залей яйцами.','Добавь сыр и готовь под крышкой до полного схватывания яиц.'],
 ['Отвари яйца вкрутую и остуди.','Нарежь авокадо и очищенные яйца.','Выложи на рукколу и приправь по вкусу.'],
 ['Разогрей духовку до 200 °C.','Приправь филе и запеки до полной готовности.','Нарежь томаты и авокадо, подай вместе с рыбой.']
];
const amounts=[[140,30,160],[100,30,2],[80,40,2],[150,70,100]];
function restore(data){
 if(!data||!Array.isArray(data.personal)||!Array.isArray(data.liked))return;
 personal=data.personal.filter(x=>x&&typeof x.name==='string');
 liked.clear();data.liked.filter(n=>Number.isInteger(n)&&dishes[n]).forEach(n=>liked.add(n));
 if(!inChat)theme=data.theme===0?0:1;
}
try{restore(inChat?window.openai?.widgetState?.privateContent:JSON.parse(localStorage.getItem(key)))}catch{}
function persist(){
 const data={personal,liked:[...liked],theme};
 alertText='';
 try{
  if(inChat){
   if(new Blob([JSON.stringify(data)]).size>14500)throw Error('limit');
   if(window.openai?.setWidgetState)window.openai.setWidgetState({modelContent:null,privateContent:data}).catch(()=>{alertText='Сохранено только до закрытия макета.';paint()});
   else alertText='Запись доступна только в этом сеансе предпросмотра.';
  }else localStorage.setItem(key,JSON.stringify(data));
  return true;
 }catch(e){alertText=e.message==='limit'?'Встроенный макет заполнен. Для длинных рецептов открой локальную версию.':'Не удалось сохранить данные на устройстве. Проверь доступ к хранилищу браузера.';return false}
}
if(inChat)window.addEventListener('openai:set_globals',e=>{const data=e.detail?.globals?.widgetState?.privateContent;if(data&&!draft){restore(data);paint()}});
function stats(i){return '<div class="stats">'+dishes[i][3].map((v,j)=>'<span>'+['Ккал','Белки','Жиры','Углеводы'][j]+'<b>'+v+(j?' г':'')+'</b></span>').join('')+'</div>'}
function tilesBoard(ids){
 return '<div class="catalog">'+ids.map(i=>{
  const [name,,time,m]=dishes[i];
  return '<div class="dish">'+btn('view'+i,meal(i)+'<span class="time">'+time+' мин</span><strong>'+name+'</strong><span class="stats-cell">'+m[0]+' ккал · '+m[1]+' г белка</span>'+(screen==='results'&&set.size&&dishes[i][1].some(k=>!set.has(k))?'<span class="missing">Нужно ещё: '+dishes[i][1].filter(k=>!set.has(k)).map(k=>names[k]).join(', ')+'</span>':''),'browse')+btn('like'+i,icon('heart'),'bookmark','aria-label="'+(liked.has(i)?'Убрать из избранного':'Сохранить')+' — '+name+'" aria-pressed="'+liked.has(i)+'"')+'</div>'
 }).join('')+'</div>'
}
function ownBook(){
 const mine=personal.map((r,i)=>btn('own'+i,icon('book')+'<span class="own"><b>'+escapeText(r.name)+'</b><br><span class="sub">'+escapeText([r.portions,r.minutes?r.minutes+' мин':''].filter(Boolean).join(' · ')||'Свой рецепт')+'</span></span>'+icon('arrow'),'row')).reverse().join('');
 return title('Избранное')+btn('new',icon('plus')+'Добавить свой рецепт','edit')+(mine?group('Мои рецепты · '+personal.length)+mine:'')+group('Из каталога · '+liked.size)+(liked.size?tilesBoard([...liked].reverse()):'<p class="memo">Нажми на сердечко в каталоге, чтобы вернуться к блюду позже.</p>'+btn('home','Подобрать рецепт'+icon('arrow'),'cta'));
}
const params=[['name','Название','Например, сырники',90],['portions','Порции','На двоих',35],['minutes','Время, мин','20',5],['parts','Ингредиенты и количество','Творог — 300 г\nЯйцо — 1 шт.',2200],['steps','Приготовление','Опиши шаги и свои замены',3500]];
function editor(){
 const field=([name,label,ph,n])=>'<label class="recipe-field">'+label+(n>100?'<textarea rows="3"':'<input '+(name==='minutes'?'inputmode="numeric" ':''))+' name="'+name+'" placeholder="'+ph+'" maxlength="'+n+'"'+(n>100?'>'+escapeText(draft[name])+'</textarea>':' value="'+escapeText(draft[name])+'">')+'</label>';
 return back('cancel','Отмена')+title(editing<0?'Свой рецепт':'Изменить рецепт')+'<form>'+field(params[0])+'<div class="pair">'+field(params[1])+field(params[2])+'</div>'+field(params[3])+field(params[4])+'<p class="memo">Заполни только то, что хочешь запомнить.</p><button type="submit" class="cta">Сохранить рецепт'+icon('check')+'</button></form>';
}
function readOwn(){
 const r=personal[editing];
 if(!r)return ownBook();
 const show=(label,value)=>value?group(label)+'<p class="own">'+escapeText(value)+'</p>':'';
 return back('favs','К избранному')+'<div class="sub">Мой рецепт</div><h2 class="main-title own">'+escapeText(r.name)+'</h2><p class="own">'+escapeText([r.portions,r.minutes?r.minutes+' мин':''].filter(Boolean).join(' · '))+'</p>'+show('Ингредиенты',r.parts)+show('Приготовление',r.steps)+btn('edit','Изменить рецепт'+icon('arrow'),'edit');
}
function detail(i){
 const d=dishes[i];
 return back('return',via==='favs'?'Избранное':via==='inspire'?'Вдохновиться':'Все результаты')+'<div class="big"><div class="photo">'+meal(i,'mealCover')+'</div></div>'+title(d[0])+'<div class="sub">'+d[2]+' мин · На 1 порцию · Пример КБЖУ</div>'+stats(i)+btn('like'+i,icon('heart')+(liked.has(i)?'Убрать из избранного':'В избранное'),'edit')+'<div class="part"><h3>Порции</h3><span>'+btn('minus','−','','aria-label="Уменьшить порции" '+(portion===1?'disabled':''))+portion+btn('more','+','','aria-label="Увеличить порции"')+'</span></div>'+d[1].map((k,j)=>'<div class="ingredient">'+names[k]+'<b>'+portion*amounts[i][j]+(k===4?' шт.':' г')+'</b></div>').join('')+group('Приготовление')+'<ol>'+how[i].map(s=>'<li>'+s+'</li>').join('')+'</ol>';
}

function inspire(){
 const ids=hits().sort((a,b)=>a-b);
 if(!ids.length)return mode()+noMatch();
 const i=ids[pos%ids.length],d=dishes[i];
 return mode()+'<div class="big">'+btn('view'+i,'<div class="photo">'+meal(i,'mealCover')+'</div><div class="caption"><h3>'+d[0]+'</h3><div class="sub">'+d[2]+' мин · Низкая сложность · 1 порция</div>'+stats(i)+'</div>','view')+'</div><div class="acts">'+btn('undo',icon('undo'),'','aria-label="Вернуть карточку" '+(last?'':'disabled'))+btn('skip',icon('close')+'Дальше')+btn('right',icon('heart')+(liked.has(i)?'В избранном':'Сохранить'),'favorite')+'</div>'+btn('filters',icon('tune')+'Фильтры','sm');
}
function noMatch(){return '<p class="memo">Точных совпадений нет. Измени условия или посмотри близкие варианты.</p>'+btn('filters','Изменить фильтры','edit')}
function results(){
 const ids=hits(),near=[0,1,2,3].filter(i=>!ids.includes(i));
 const reason=i=>{const d=dishes[i],missing=d[1].filter(k=>!set.has(k));return [strict&&set.size&&missing.length?'Нет: '+missing.map(k=>names[k]).join(', '):'',fast&&d[2]>fast?'На '+(d[2]-fast)+' мин дольше':'',protein>d[3][1]?'Белка меньше на '+(protein-d[3][1])+' г':''].filter(Boolean).join(' · ')};
 return '<div class="line">'+back('home','К подбору')+btn('filters',icon('tune')+'Фильтры','sm')+'</div>'+title('Рецепты · '+ids.length)+(ids.length?tilesBoard(ids):noMatch())+(near.length?group('Почти подходит')+near.map(i=>btn('view'+i,meal(i)+'<span>'+dishes[i][0]+'<br><span class="sub">'+escapeText(reason(i))+'</span></span>'+icon('arrow'),'row')).join(''):'');
}
function paint(){
 const content=({home,results,inspire,favs:ownBook,own:readOwn,editor,detail:()=>detail(here)})[screen]();
 const book=['favs','own','editor'].includes(screen)||screen==='detail'&&via==='favs';
 phones.forEach((p,i)=>{
  if(!inChat&&!compare)p.parentElement.hidden=theme!==i;
  const logo='<div class="brand"><span class="symbol">'+art(i?'tomato':'leaf',i)+'</span>'+(i?'<strong>FOODFORM</strong>':'<span class="letter">'+art('word',i)+'</span>')+'</div>';
  const top=compare?(book&&screen==='favs'?btn('new',icon('plus'),'iconbtn','aria-label="Новый рецепт"'):['results','home','inspire'].includes(screen)?btn('favs',icon('heart'),'iconbtn','aria-label="Открыть избранное"'):''):inChat?(book?'':btn('filters',icon('tune'),'iconbtn','aria-label="Фильтры рецептов"')):btn('theme',i?'Томат и зелень':'Базилик','picker','aria-label="Сменить оформление"');
  const nav=screen==='editor'?'':'<div class="bottom">'+btn('home',icon('book')+'Рецепты',!book?'on':'')+btn('favs',icon('heart')+'Избранное',book?'on':'')+'</div>';
  const offset=p.dataset.page===screen?p.querySelector('.pad')?.scrollTop||0:0;
  p.dataset.page=screen;
  p.innerHTML='<div class="pad"><div class="top">'+logo+top+'</div>'+(alertText?'<p role="alert">'+escapeText(alertText)+'</p>':'')+content+'</div>'+nav+(filters?sheet():'');
  p.querySelector('.pad').scrollTop=offset;
  const search=p.querySelector('input[type=search]');if(search)search.value=term;
 });
}
function toggle(s,n){if(s.has(n))s.delete(n);else s.add(n)}
function act(a){
 const val=Number(a.replace(/[^0-9]/g,''));
 const old=screen;
 alertText='';
 if(a.startsWith('pick'))toggle(set,val);
 else if(a==='reset'){set.clear();term='';fast=0;protein=0;strict=false;level=false}
 else if(a==='filters')filters=true;
 else if(a==='hide'){filters=false;if(screen==='detail')screen='results';pos=0;last=null}
 else if(a.startsWith('time'))fast=val;
 else if(a.startsWith('protein'))protein=val;
 else if(a.startsWith('strict'))strict=!!val;
 else if(a.startsWith('level'))level=!!val;
 else if(a==='theme'){theme=1-theme;persist()}
 else if(a==='new'||a==='edit'){if(a==='new')editing=-1;draft={...personal[editing]};screen='editor'}
 else if(a==='cancel'){draft=null;screen=editing<0?'favs':'own'}
 else if(a.startsWith('own')){editing=val;screen='own'}
 else if(a.startsWith('view')){via=screen;here=val;screen='detail';portion=1}
 else if(a==='return')screen=via;
 else if(a==='minus')portion=Math.max(portion-1,1);
 else if(a==='more')portion++;
 else if(a.startsWith('like')){toggle(liked,val);persist();last=null}
 else if(a==='undo'&&last){pos=last.pos;liked.clear();last.liked.forEach(i=>liked.add(i));last=null;persist()}
 else if(a==='skip'||a==='right'){
  const ids=hits().sort((a,b)=>a-b),i=ids[pos%ids.length];
  last={pos,liked:[...liked]};if(a==='right'){liked.add(i);persist()}pos++;
 }else{screen=a;pos=0;last=null;term=''}
 paint();if(!inChat&&!compare&&screen!==old)window.scrollTo(0,0);
}
phones.forEach(p=>{
 let start=null,blocked=false;
 p.addEventListener('click',e=>{const b=e.target.closest('button[data-act]');if(b&&!(blocked&&b.classList.contains('view')))act(b.dataset.act)});
 p.addEventListener('input',e=>{
  if(screen==='editor'){draft[e.target.name]=e.target.value;for(const t of phones)if(t!==p)t.querySelector('form').elements.namedItem(e.target.name).value=e.target.value;return}
  term=e.target.value;for(const t of phones){t.querySelector('.grid').innerHTML=tiles();if(t!==p)t.querySelector('input').value=term}
 });
 p.addEventListener('submit',e=>{
  e.preventDefault();
  const r={...draft};for(const [k] of params)r[k]=String(r[k]||'').trim();
  if(!params.some(([k])=>r[k])){alertText='Добавь название, ингредиент или заметку.';paint();return}
  r.name=r.name||'Мой рецепт '+(editing<0?personal.length+1:editing+1);
  const old=personal;personal=[...old];const idx=editing<0?old.length:editing;personal[idx]=r;
  if(!persist()){personal=old;paint();return}
  editing=idx;draft=null;screen='own';paint();if(!inChat&&!compare)window.scrollTo(0,0);
 });
 p.onpointerdown=e=>{blocked=false;if(screen==='inspire'&&e.target.closest('.view'))start=[e.clientX,e.clientY]};
 p.onpointercancel=()=>{start=null};
 p.onpointerup=e=>{if(!start)return;const dx=e.clientX-start[0],dy=e.clientY-start[1];start=null;if(Math.abs(dx)>Math.max(45,Math.abs(dy))){blocked=true;act(dx>0?'right':'skip')}};
});
paint();
if(globalThis.Tweak)for(const p of phones){const style=getComputedStyle(p),s={main:style.getPropertyValue('--main').trim(),accent:style.getPropertyValue('--accent').trim(),radius:parseInt(style.getPropertyValue('--rad'))};const t=new Tweak({container:p,onChange:()=>{p.style.setProperty('--main',s.main);p.style.setProperty('--accent',s.accent);p.style.setProperty('--rad',s.radius+'px')}});t.addColorPicker(s,'main',{label:'Основной цвет'});t.addColorPicker(s,'accent',{label:'Акцент'});t.addSlider(s,'radius',{min:4,max:28,step:1,label:'Скругление карточек'})}
})();
