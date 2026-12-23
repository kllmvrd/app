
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
const phone=root.querySelector('.tom'),inline=root.hasAttribute('data-inline');
const label=['Ккал','Белки','Жиры','Углеводы'];
const types=['Завтрак','Обед','Ужин','Перекус','Десерт'],styles=['Домашняя кухня','Фитнес','Ресторанная подача'];
const levels=['Низкая','Средняя','Высокая'],times=['Любое','До 15 мин','До 30 мин','До 60 мин','Больше часа'];
const tags=[[[1,2],[1,2],1],[[0,3],[0],0],[[0,1,3],[0,1],0],[[1,2],[1,2],0]];
// Mock alternatives only. No dietary recommendations or calculated nutritional data.
const examples=[[[434,40,27,8],[140,30,180]],[[426,31,31,5],[100,30,3]],[[390,22,29,9],[80,40,3]],[[436,37,26,10],[150,35,100]]];
const base=['Соль','Перец','Вода','Масло'],needs=[[0,1,3],[0,3],[2],[0,1]];
// Grams and nutrition per 100 g for editor ingredients. Sources in ../context/products.md.
const data100=[[18,.88,.2,3.89],[160,2,14.7,8.5],[25,2.58,.66,3.65],[403,22.9,33.3,3.4],[143,12.6,9.5,.72],[208,20.4,13.4,0]];
const products=['Томаты','Авокадо','Руккола','Сыр чеддер','Яйцо без скорлупы','Лосось'];
Object.assign(paths,{camera:'M3 6h4l2-3h6l2 3h4q1 0 1 1v12q0 1-1 1H3q-1 0-1-1V7q0-1 1-1M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',pencil:'M14 5l5 5M3 21l5-1L21 7q1-1 0-2l-2-2q-1-1-2 0L4 16z'});
const defaults=()=>({time:0,level:[],strict:0,kind:[],style:[],macro:Array(8).fill(''),base:[0,1,2,3],q:1,picks:[],must:[]});
const filters={home:defaults(),inspire:defaults(),favs:defaults()};
let f=filters.home,temp,selected=[],must=[],saved={},mine=[],query='',cat=0,screen='home',prev='',from='',pos=0,undo,active=0,quantity=1,adapted=false,edit=-1,draft,notice='',offset=0,tab=0,photoJob=0,photoBusy=false;
let libraryQuery='',ingredientQuery='',replaceLine=-1,highlight=-1;
const normalize=s=>String(s||'').trim().toLowerCase().replaceAll('ё','е');
const matches=(q,s)=>normalize(q).split(/\s+/).every(word=>normalize(s).includes(word));
const terms=['помидор помидоры томат','авокадо','рукола руккола','чеддер сыр','яйца яйцо','лосось семга'];
const productKeywords=i=>[names[i],products[i],terms[i]].join(' ');
if(inline)screen='favs';
const toggle=(a,v)=>a.includes(v)?a.filter(x=>x!==v):[...a,v];
const pressed=x=>'aria-pressed="'+!!x+'"';
const clone=x=>JSON.parse(JSON.stringify(x));
const fmt=x=>Number(x.toFixed(1)).toLocaleString('ru-RU');
const portions=q=>q%10===1&&q%100!==11?'порцию':q%10>=2&&q%10<=4&&!(q%100>=12&&q%100<=14)?'порции':'порций';
const key='foodform.taste.1';
function load(x){
 if(![1,2].includes(x?.v)||!Array.isArray(x.mine)||!x.saved)return;
 saved=x.saved;
 if(x.v===1){
  mine=x.mine.map(r=>({...r,lines:[],q:Math.max(1,parseInt(r.portions)||1),legacy:r.parts,level:-1,kind:[],style:[],photo:''}));
  filters.home={...defaults(),...x.f,level:x.f?.level>=0?[x.f.level]:[],picks:x.selected||[],must:x.must||[]};
 }else{
  const pictures=new Map(mine.map(r=>[r.uid,r.photo]));
  mine=x.mine.map(r=>({...r,photo:inline&&r.hasPhoto?pictures.get(r.uid)||'':r.photo||''}));
  for(const s in filters)if(Array.isArray(x.filters?.[s]?.level))filters[s]=x.filters[s];
 }
 selected=filters.home.picks;must=filters.home.must;f=filters.home;
}
try{load(inline?window.openai?.widgetState?.privateContent:JSON.parse(localStorage.getItem(key)))}catch{}
function persist(){
 f.picks=selected;f.must=must;
 const data={v:2,saved,filters,mine:inline?mine.map(({photo,...r})=>({...r,hasPhoto:!!photo})):mine};
 try{
  if(!inline){localStorage.setItem(key,JSON.stringify(data));return}
  if(new Blob([JSON.stringify(data)]).size>14500)throw Error();
  window.openai?.setWidgetState?.({modelContent:null,privateContent:data}).catch(()=>{notice='Сохранено только на время просмотра.'});
 }catch{notice='Места для сохранения не хватило. Изменения видны только в этом сеансе.'}
}
const logo='<div class="brand"><span class="symbol">'+art('tomato',1)+'</span><strong>FOODFORM</strong></div>';
const top=right=>'<div class="top">'+logo+right+'</div>';
const mode=()=>'<div class="mode">'+btn('home','Подобрать рецепт',screen==='home'?'on':'')+btn('inspire',icon('spark')+'Вдохновиться',screen==='inspire'?'on':'')+'</div>';
const line=(a,b)=>'<div class="line">'+a+b+'</div>';
const chip=(a,t,x)=>btn(a,t,x?'chosen':'',pressed(x));
const applyBtn=(a,t)=>btn(a,t+icon('arrow'),'cta');
const scope=()=>screen==='filters'?prev:screen==='detail'?from:screen;
const config=(area=scope())=>filters[area]||f;
const filterButton=(p=config())=>btn('filters',icon('tune')+'Фильтры'+(JSON.stringify(p)!==JSON.stringify(defaults())?' •':''),'sm');
const options=(a,list,values)=>'<div class="opts">'+list.map((t,i)=>chip(a+i,t,values.includes(i))).join('')+'</div>';
function personalMacros(r){
 if(!r.lines.length||r.lines.some(l=>!(+l.g>0)||l.id===-1&&l.m.some(x=>x===''||+x<0)))return null;
 return label.map((_,j)=>r.lines.reduce((sum,l)=>sum+(l.id<0?+l.m[j]:data100[l.id][j])*l.g/100,0));
}
function deviations(m,p){
 if(!m)return p.macro.some(x=>x!=='')?['Нет данных о КБЖУ']:[];
 return m.flatMap((n,j)=>{
  const lo=p.macro[j*2],hi=p.macro[j*2+1],units=j?' г':' ккал';
  const d=lo!==''&&n<+lo?n-lo:hi!==''&&n>+hi?n-hi:0;
  if(Math.abs(d)<1e-8)return [];
  const what=['калорий','белка','жиров','углеводов'][j];
  return [(d<0?'Не хватает ':'Сверх цели ')+fmt(Math.abs(d))+units+(j?' '+what:'')];
 });
}
function evaluate(id,p,isMine=false,library=false){
 const r=isMine?mine[id]:null,alt=!r&&library&&saved[id]?.alt;
 const [k,s,l]=r?[r.kind,r.style,r.level]:tags[id];
 const ids=r?r.lines.map(x=>x.id):dishes[id][1],t=r?+r.minutes:dishes[id][2];
 const m=r?personalMacros(r)?.map(n=>n/r.q):alt?examples[id][0]:dishes[id][3];
 const absent=p.must.filter(v=>!ids.includes(v));
 const missing=p.picks.length?[...new Set([...(r?r.lines.filter(x=>!p.picks.includes(x.id)).map(x=>x.id<0?x.name:names[x.id]):ids.filter(x=>!p.picks.includes(x)).map(x=>names[x])),...(r?[]:needs[id].filter(x=>!p.base.includes(x)).map(x=>base[x]))])]:[];
 const reasons=[];
 let cost=0;
 const miss=(reason,d=1)=>{reasons.push(reason);cost+=d};
 if(absent.length)miss('Без '+absent.map(x=>['томатов','авокадо','рукколы','сыра','яиц','лосося'][x]).join(' и '),absent.length);
 if(p.strict&&missing.length)miss('Не хватает · '+missing.join(', '),missing.length);
 if(!absent.length&&p.picks.length&&!ids.some(x=>p.picks.includes(x)))miss('Нет выбранных продуктов',4);
 if(p.level.length&&!p.level.includes(l))miss(l<0?'Сложность не указана':'Сложность · '+levels[l].toLowerCase());
 if(p.kind.length&&!p.kind.some(v=>k.includes(v)))miss(k.length?'Тип · '+k.map(x=>types[x]).join(', '):'Тип блюда не указан');
 if(p.style.length&&!p.style.some(v=>s.includes(v)))miss(s.length?'Стиль · '+s.map(x=>styles[x]).join(', '):'Стиль не указан');
 const limit=[0,15,30,60][p.time];
 if(p.time&&!t)miss('Время не указано');
 else if(limit&&t>limit)miss('На '+(t-limit)+' мин дольше',(t-limit)/limit);
 else if(p.time===4&&t<=60)miss('Готовится за '+t+' мин, выбрано больше часа',(61-t)/60);
 const diff=deviations(m,p),can=!r&&!library&&diff.length&&!deviations(examples[id][0],p).length;
 if(!can||reasons.length){
  reasons.push(...diff);
  if(m)m.forEach((v,j)=>{const a=p.macro[2*j],b=p.macro[2*j+1];cost+=a!==''&&v<+a?(a-v)/Math.max(1,a):b!==''&&v>+b?(v-b)/Math.max(1,b):0});
 }
 const score=reasons.length?2:can?1:0;
 return {i:id,own:isMine,m,score,absent,missing,reasons,cost,t,name:r?r.name:dishes[id][0],l,alt,diff};
}
const sortRows=(a,b)=>a.score-b.score||a.absent.length-b.absent.length||(a.score===2?a.reasons.length-b.reasons.length||a.cost-b.cost:0)||a.missing.length-b.missing.length;
function searchable(row){
 const r=row.own?mine[row.i]:null;
 const parts=r?r.lines.map(l=>l.id<0?l.name:productKeywords(l.id)):dishes[row.i][1].map(productKeywords);
 return [row.name,...parts,r?.legacy].join(' ');
}
function rank(area=scope()){
 const p=config(area),library=area==='favs';
 const ids=library?Object.keys(saved).map(Number).reverse():dishes.map((_,i)=>i);
 const cards=library&&tab===1?[]:ids.map(i=>evaluate(i,p,false,library));
 if(library&&tab!==2)cards.unshift(...mine.map((_,i)=>evaluate(i,p,true,true)).reverse());
 const found=library?cards.filter(row=>matches(libraryQuery,searchable(row))):cards;
 const complete=found.filter(row=>!row.absent.length);
 return (complete.length?complete:found).sort(sortRows);
}
function tiles(){
 const ids=names.map((n,i)=>i).filter(i=>(!cat||[1,1,1,2,2,3][i]===cat)&&matches(query,productKeywords(i)));
 return ids.map(i=>btn('pick'+i,food(i)+'<span class="even">'+names[i]+'<span class="pick">'+icon(selected.includes(i)?'check':'plus')+'</span></span>','',pressed(selected.includes(i)))).join('')||'<p class="note">Здесь пока 6 продуктов. Попробуй «сыр» или «яйца».</p>';
}
function home(){
 return top(btn('reset','Сбросить','sm'))+mode()+'<h2>Что приготовим?</h2>'+
 '<label class="search">'+icon('search')+'<input type="search" aria-label="Найти продукт" placeholder="Найти продукт" value="'+escapeText(query)+'"></label>'+
 line('<h3>Продукты'+(selected.length?' · '+selected.length:'')+'</h3>','<select aria-label="Категория продуктов" data-cat>'+['Все категории','Овощи и зелень','Сыр и яйца','Рыба'].map((x,i)=>'<option value="'+i+'" '+(cat===i?'selected':'')+'>'+x+'</option>').join('')+'</select>')+
 '<div class="grid">'+tiles()+'</div>'+
 (selected.length?'<div class="must"><div class="sub">Что обязательно использовать?</div><div class="opts">'+selected.map(i=>chip('must'+i,(must.includes(i)?'✓ ':'')+names[i],must.includes(i))).join('')+'</div></div>':'');
}
function homeActions(){
 const more=f.kind.length+f.style.length+f.level.length+(f.q!==1)+f.strict+(f.base.length!==4);
 const has=f.macro.some(x=>x!=='');
 return '<div class="filters">'+btn('time',icon('time')+(f.time?times[f.time]:'Время'),f.time?'chosen':'')+
 btn('macro',icon('nutrition')+'КБЖУ'+(has?' ✓':''),has?'chosen':'')+
 btn('filters',icon('tune')+'Фильтры'+(more?' · '+more:''),more?'chosen':'')+'</div>'+applyBtn('results','Подобрать рецепты');
}
function counter(q){
 return '<div class="part"><h3>Порции</h3><span>'+btn('minus','−','','aria-label="Меньше порций" '+(q<=1?'disabled':''))+'<b>'+q+'</b>'+btn('plus','+','','aria-label="Больше порций"')+'</span></div>';
}
const choose=(field,arr,multi=false)=>'<div class="opts">'+arr.map((t,i)=>chip(field+i,t,multi?temp[field].includes(i):temp[field]===i)).join('')+'</div>';
function settings(){
 const field=i=>'<input type="number" step="any" min="0" inputmode="decimal" data-n="'+i+'" aria-label="'+label[Math.floor(i/2)]+' '+(i%2?'до':'от')+'" value="'+escapeText(temp.macro[i])+'" placeholder="'+(i%2?'До':'От')+'">';
 return '<div class="settings">'+line(back('cancel','Назад'),btn('clear','Сбросить','sm'))+'<h2>Фильтры</h2>'+
 group('Продукты')+(prev==='home'||prev==='results'?'':options('pickFilter',names,temp.picks)+(temp.picks.length?group('Обязательно использовать')+options('requireFilter',names.map((x,i)=>[x,i]).filter(x=>temp.picks.includes(x[1])).map(x=>x[0]),temp.picks.map((v,i)=>temp.must.includes(v)?i:-1)):'')+'<div class="sub">Подбор по продуктам</div>')+choose('strict',['Только из того, что есть','Могу докупить'])+
 '<div data-section="time">'+group('Время приготовления')+choose('time',times)+'</div>'+
 '<div data-section="macro">'+group('КБЖУ на порцию')+'<div class="opts">'+chip('high','Белок от 30 г',temp.macro[2]==='30')+chip('low','До 400 ккал',temp.macro[1]==='400')+'</div>'+
 label.map((t,i)=>'<div class="ranges"><span>'+t+(i?', г':'')+'</span>'+field(i*2)+field(i*2+1)+'</div>').join('')+'</div>'+
 group('Сложность приготовления')+choose('level',levels,true)+'<p class="sub">Более простые уровни включаются автоматически. Нажми на любой из них, чтобы убрать.</p>'+group('Тип блюда')+choose('kind',types,true)+group('Стиль')+choose('style',styles,true)+
 group('Базовые продукты')+choose('base',base,true)+counter(temp.q)+'</div>';
}
const info=(m,n=1)=>'<div class="stats">'+label.map((x,j)=>'<span>'+x+'<b>'+(m?fmt(m[j]*n)+(j?' г':''):'—')+'</b></span>').join('')+'</div>';
function totals(m,n){
 return '<section class="sum" aria-live="polite"><b>На '+n+' '+portions(n)+'</b>'+info(m,n)+(m&&n>1?'<div class="per">На 1 порцию · '+fmt(m[0])+' ккал · Б '+fmt(m[1])+' · Ж '+fmt(m[2])+' · У '+fmt(m[3])+'</div>':'')+'</section>';
}
const differences=r=>r.reasons.map(x=>'<span class="flag warn">'+escapeText(x)+'</span>').join('');
function cover(r){
 if(r.photo&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(r.photo))return '<img class="meal userpic" alt="Фото блюда" src="'+r.photo+'">';
 const part=r.lines.find(l=>l.id>=0);
 return '<span class="meal blank">'+(part?food(part.id):icon('book'))+'</span>';
}
function board(rows){
 return '<div class="catalog">'+rows.map(r=>{
 const {i,own,t,name,m,score,alt,missing}=r,n=missing.length;
 const need=n&&!config().strict?'Докупить '+n+' '+(n===1?'продукт':n<5?'продукта':'продуктов'):config().picks.length&&!n&&score!==2?'Всё есть':'';
 const sub=score===2?differences(r):score===1?'<span class="flag">Можно адаптировать</span>':alt?'<span class="flag">Моя версия</span>':'';
 return '<div class="dish">'+btn((own?'own':'view')+i,(own?cover(mine[i]):meal(i))+(t?'<span class="time">'+t+' мин</span>':'')+'<strong>'+escapeText(name)+'</strong><span class="stats-cell">'+(m?fmt(m[0])+' ккал · '+fmt(m[1])+' г белка':'КБЖУ не указаны')+'</span>'+(need?'<span class="missing">'+need+'</span>':'')+sub,'browse')+(own?btn('edit'+i,icon('pencil'),'bookmark','aria-label="Изменить рецепт"'):btn('like'+i,icon('heart'),'bookmark',pressed(saved[i])+' aria-label="'+(saved[i]?'Убрать из сохранённых':'Сохранить рецепт')+'"'))+'</div>';
 }).join('')+'</div>';
}
const noMatch=()=>'<p class="memo">В этой подборке пока нет блюд.</p>'+btn('filters','Изменить фильтры','edit');
function alternatives(rows){
 const p=config(),conflict=rows[0].absent.length>0;
 const chips=conflict?'<div class="conflict"><p>В подборке нет блюда со всеми обязательными продуктами. Можно снять отметку прямо здесь.</p><div class="opts">'+
 p.must.map(i=>btn('relax'+i,names[i]+icon('close'),'release','aria-label="Снять обязательную отметку · '+names[i]+'"')).join('')+'</div></div>':'';
 const best=rows[0],r=best.own?mine[best.i]:null;
 const missing=best.missing.length&&!p.strict?'<span class="rest">Докупить · '+escapeText(best.missing.join(', '))+'</span>':'';
 const summary=[best.t?best.t+' мин':'',best.m?fmt(best.m[0])+' ккал':'',best.m?fmt(best.m[1])+' г белка':''].filter(Boolean).join(' · ');
 const lead=btn((r?'own':'view')+best.i,(r?cover(r):meal(best.i,best.i>1?'lower':'upper'))+
 '<span class="bestcopy"><span class="bestlabel">Самый близкий вариант</span><strong>'+escapeText(best.name)+'</strong><span class="stats-cell">'+summary+'</span>'+
 differences(best)+missing+'<span class="visit">Открыть рецепт '+icon('arrow')+'</span></span>','best');
 return chips+lead+(rows.length>1?group('Ещё варианты')+board(rows.slice(1)):'');
}
function listing(rows){
 const good=rows.filter(x=>x.score===0),adapt=rows.filter(x=>x.score===1),near=rows.filter(x=>x.score===2);
 if(!rows.length)return noMatch();
 if(!good.length&&!adapt.length)return alternatives(near);
 return (good.length?board(good):'<p class="memo">Точных совпадений нет.</p>')+
 (adapt.length?group('Подойдут после адаптации')+board(adapt):'')+
 (near.length?group('Почти подходит')+'<p class="sub">Сначала самые близкие к твоим условиям</p>'+board(near):'');
}
function results(){
 const rows=rank();
 return line(back('home','К подбору'),filterButton())+title('Рецепты')+listing(rows);
}
function deck(){
 const all=rank('inspire'),good=all.filter(x=>x.score<2);
 return good.length?good:all;
}
function inspire(){
 const rows=deck();
 let head=top(filterButton())+mode();
 if(!rows.length)return head+noMatch();
 if(pos>=rows.length)return head+'<div class="finish">'+icon('spark')+title('На сегодня всё')+'<p class="memo">Ты посмотрела все блюда этой подборки.</p>'+applyBtn('favs','Сохранённое')+btn('restart',icon('undo')+'Посмотреть ещё раз','edit')+(undo?btn('undo','Отменить последний свайп','sm'):'')+'</div>';
 const r=rows[pos],i=r.i,s=dishes[i],k=saved[i];
 const hint=r.score===2?'<div class="nearby">Почти подходит · '+escapeText(r.reasons.join(' · '))+'</div>':'';
 return head+'<div class="deck"><div class="under"></div>'+btn('view'+i,
 meal(i,'stagepic')+'<span class="shade"></span><span class="rail">'+rows.map((_,j)=>'<i class="'+(j<=pos?'seen':'')+'"></i>').join('')+'</span>'+
 '<span class="titletag">'+types[tags[i][0][0]]+'</span><span class="deckcount">'+(pos+1)+' / '+rows.length+'</span>'+
 '<span class="stamp neg">Пропустить</span><span class="stamp pos">Сохранить</span>'+
 '<span class="decktext"><span class="meta">'+icon('time')+s[2]+' мин · '+levels[r.l]+' сложность</span><strong>'+s[0]+'</strong><span class="summary">'+s[1].map(x=>names[x].toLowerCase()).join(' · ')+'</span>'+
 (r.score===1?'<span class="adaptTag">Можно адаптировать под твои КБЖУ</span>':'')+
 '<span class="deckNutrition">'+s[3].map((v,j)=>'<span><b>'+v+(j?' г':'')+'</b>'+label[j].toLowerCase()+'</span>').join('')+'</span><span class="openDish">Открыть рецепт '+icon('arrow')+'</span></span>','view swipe','aria-label="Открыть рецепт · '+s[0]+'"')+'</div>'+hint+
 '<div class="moves">'+btn('skip',icon('close')+'Пропустить','pass')+btn('undo',icon('undo'),'rewind','aria-label="Отменить свайп" '+(undo?'':'disabled'))+btn('right',icon('heart')+(k?'Сохранено':'Сохранить'),'keep')+'</div>'+
 '<div class="guide">Влево — пропустить · Вправо — сохранить</div>';
}
function libraryList(){
 const rows=rank('favs');
 if(!mine.length&&!Object.keys(saved).length)return '<div class="finish">'+icon('heart')+group('Здесь будут твои блюда')+'<p class="memo">Добавь свой рецепт или сохрани понравившийся в подборке.</p>'+btn('inspire',icon('spark')+'Вдохновиться','sm')+'</div>';
 if(!rows.length&&normalize(libraryQuery))return '<div class="finish">'+icon('search')+group('Ничего не нашлось')+'<p class="memo">Попробуй другое название или ингредиент.</p>'+btn('clearQuery','Очистить поиск','sm')+'</div>';
 if(!rows.length)return '<p class="memo">'+(tab===1?'Ты ещё не добавляла свои рецепты.':'Здесь появятся рецепты, которые ты сохранишь сердечком.')+'</p>';
 return listing(rows);
}
function ownBook(){
 return title('Сохранённое')+'<div class="booktools"><label class="search">'+icon('search')+'<input type="search" data-library aria-label="Поиск в сохранённых рецептах" placeholder="Название или продукт" value="'+escapeText(libraryQuery)+'"></label>'+filterButton()+'</div>'+
 '<div class="opts libTabs">'+['Все','Свои','Из каталога'].map((x,i)=>chip('tab'+i,x,tab===i)).join('')+'</div>'+
 '<div data-results aria-live="polite">'+libraryList()+'</div>';
}
function detail(){
 const i=active,[name,ids,time]=dishes[i],row=rank().find(x=>x.i===i&&!x.own);
 const alt=examples[i],weights=adapted?alt[1]:amounts[i],isFav=from==='favs',can=isFav?saved[i]?.alt:row?.score===1;
 const missing=row?.missing.length&&!config().strict?'<p class="memo">Нужно докупить · '+row.missing.join(', ')+'</p>':'';
 const adapt=adapted?line('<b class="flag">Моя версия</b>',btn('adapt','Показать оригинал','sm')):
 can?btn('adapt',isFav?'Вернуть мою версию':'Адаптировать под меня','edit'):row?differences(row):'';
 return line(back('back',isFav?'Сохранённое':from==='inspire'?'Вдохновиться':'Все рецепты'),'<span class="sub">'+time+' мин</span>')+
 '<div class="big"><div class="photo">'+meal(i,'mealCover')+'</div></div>'+title(name)+
 '<div class="sub">'+levels[tags[i][2]]+' сложность · Пример КБЖУ</div>'+counter(quantity)+totals(adapted?alt[0]:dishes[i][3],quantity)+adapt+missing+group('Ингредиенты')+ids.map((k,j)=>'<div class="ingredient">'+food(k)+names[k]+'<b>'+weights[j]*quantity+(k===4?' шт.':' г')+'</b></div>').join('')+
 group('Приготовление')+'<ol>'+how[i].map(x=>'<li>'+x+'</li>').join('')+'</ol>';
}
const newLine=(id=0)=>({id,g:'',name:'',m:['','','','']});
const blank=()=>({uid:Date.now(),name:'',minutes:'',q:1,photo:'',level:-1,kind:[],style:[],lines:[],steps:''});
function productSearch(){
 const target=draft.lines[replaceLine];
 return '<div class="finder">'+(target?line('<b>Заменить · '+escapeText(target.id<0?target.name:products[target.id])+'</b>',btn('stopReplace','Отмена','sm')):'')+
 '<label class="search">'+icon('search')+'<input type="search" data-find aria-label="Найти ингредиент" placeholder="Найти ингредиент" autocomplete="off" maxlength="70" value="'+escapeText(ingredientQuery)+'"></label>'+
 '<div data-suggest aria-live="polite"></div>'+btn('custom',icon('plus')+'<span data-custom>'+customLabel()+'</span>','sm manual')+'</div>';
}
const customLabel=()=>ingredientQuery.trim()?'Добавить «'+escapeText(ingredientQuery.trim())+'» вручную':'Свой продукт';
const productIds=()=>products.map((_,i)=>i).filter(i=>matches(ingredientQuery,productKeywords(i)));
function suggest(){
 const ids=productIds();
 phone.querySelector('[data-custom]').innerHTML=customLabel();
 phone.querySelector('[data-suggest]').innerHTML=ids.length?ids.map((i,n)=>btn('product'+i,
  food(i)+'<span><b>'+products[i]+'</b><small>'+data100[i][0]+' ккал на 100 г</small></span>'+icon('plus'),
  'suggestion'+(highlight===n?' highlighted':''))).join(''):'<p class="sub">В каталоге такого продукта пока нет.</p>';
}
function showFinder(){
 const field=phone.querySelector('[data-find]');
 field.focus({preventScroll:true});
 suggest();
 const pad=phone.querySelector('.pad');
 pad.scrollTop=Math.max(0,field.closest('.finder').offsetTop-62);
}
function resetFinder(){replaceLine=-1;ingredientQuery='';highlight=-1}
function ingredient(l,j){
 const input=(attr,x,ph,label)=>'<input type="number" step="any" min="0" inputmode="decimal" '+attr+' value="'+escapeText(x)+'" placeholder="'+ph+'" aria-label="'+label+'">';
 const custom=l.id<0?'<input type="text" data-name="'+j+'" placeholder="Название продукта" maxlength="70" value="'+escapeText(l.name)+'"><div class="sub">Данные с упаковки на 100 г</div><div class="nutrow">'+label.map((t,a)=>'<label>'+t+input('data-m="'+j+'-'+a+'"',l.m[a],'0',t+' на 100 г')+'</label>').join('')+'</div>':'';
 return '<div class="productline"><div class="piece">'+btn('replace'+j,(l.id<0?icon('pencil'):food(l.id))+'<span>'+escapeText(l.id<0?l.name||'Свой продукт':products[l.id])+'</span>','replace','aria-label="Заменить продукт '+(j+1)+'"')+'<label>'+input('data-grams="'+j+'"',l.g,'Вес','Вес в граммах')+' г</label>'+btn('remove'+j,icon('close'),'kill','aria-label="Удалить ингредиент"')+'</div>'+custom+'</div>';
}
function editorNutrition(){
 const m=personalMacros(draft);
 return '<div class="sum"><b>КБЖУ на 1 порцию</b>'+info(m?.map(n=>n/draft.q))+'<div class="per">'+(m?'На всё блюдо · '+fmt(m[0])+' ккал · Б '+fmt(m[1])+' · Ж '+fmt(m[2])+' · У '+fmt(m[3]):'Укажи вес каждого продукта в граммах')+'</div></div>';
}
function editor(){
 const r=draft;
 return line(back('cancel','Отмена'),'<span class="sub">Сохранённое</span>')+title(edit<0?'Новый рецепт':'Изменить рецепт')+
 '<div class="formArea"><label class="upload">'+(r.photo?cover(r):'')+'<span>'+icon('camera')+(photoBusy?'Загрузка…':r.photo?'Заменить фото':'Добавить фото')+'</span><input type="file" accept="image/*" aria-label="Добавить фото блюда" data-file></label>'+
 (r.photo?line('<span class="sub">'+(inline?'Фото доступно в этом сеансе':'Обложка рецепта')+'</span>',btn('delphoto','Убрать','sm')):'')+
 '<label class="nameField"><input name="name" value="'+escapeText(r.name)+'" maxlength="90" placeholder="Название блюда" aria-label="Название блюда"></label>'+
 '<div class="timing"><label>'+icon('time')+'<input type="number" min="1" inputmode="numeric" name="minutes" value="'+escapeText(r.minutes)+'" placeholder="Время" aria-label="Общее время приготовления в минутах"> мин</label>'+counter(r.q)+'</div>'+
 group('Сложность приготовления')+options('setLevel',levels,[r.level])+
 '<div class="formblock">'+group('Ингредиенты')+'<p class="sub">Укажи вес на всё блюдо</p><div class="ingredientsEdit">'+r.lines.map(ingredient).join('')+'</div>'+
 productSearch()+'</div>'+
 '<div data-calc aria-live="polite">'+editorNutrition()+'</div>'+
 (r.legacy?'<div class="memo own">'+escapeText(r.legacy)+'</div>':'')+
 group('Тип блюда')+options('setKind',types,r.kind)+group('Стиль')+options('setStyle',styles,r.style)+
 '<label class="recipe-field">Приготовление<textarea maxlength="3000" rows="4" name="steps" placeholder="Каждый шаг с новой строки">'+escapeText(r.steps)+'</textarea></label></div>';
}
function readOwn(){
 const r=mine[edit],m=personalMacros(r),ratio=quantity/r.q;
 return line(back('favs','Сохранённое'),btn('edit'+edit,icon('pencil')+'Изменить','sm'))+
 (r.photo?'<div class="big">'+cover(r)+'</div>':'')+title(r.name)+'<div class="sub">'+[r.minutes?r.minutes+' мин':'',r.level>=0?levels[r.level]+' сложность':'',...r.kind.map(i=>types[i]),...r.style.map(i=>styles[i])].filter(Boolean).join(' · ')+'</div>'+
 counter(quantity)+totals(m?.map(x=>x/r.q),quantity)+(r.lines.length?group('Ингредиенты'):'')+r.lines.map(l=>'<div class="ingredient">'+(l.id>=0?food(l.id):'')+'<span class="own">'+escapeText(l.id<0?l.name:products[l.id])+'</span><b>'+fmt(l.g*ratio)+' г</b></div>').join('')+
 (r.legacy?'<div class="own">'+escapeText(r.legacy)+'</div>':'')+(r.steps?group('Приготовление')+'<ol>'+r.steps.split(String.fromCharCode(10)).filter(Boolean).map(step=>'<li class="own">'+escapeText(step)+'</li>').join('')+'</ol>':'');
}
const isChange=item=>item&&(item.q!==quantity||from!=='favs'&&item.alt!==adapted);
function paint(keep=false){
 const old=phone.querySelector('.pad')?.scrollTop||0;
 const book=['favs','own','editor'].includes(screen)||screen==='detail'&&from==='favs';
 const content=({home,results,inspire,detail,filters:settings,favs:ownBook,own:readOwn,editor})[screen]();
 const nav=['filters','editor'].includes(screen)?'':'<div class="bottom">'+btn('home',icon('book')+'Рецепты',!book?'on':'')+btn('favs',icon('heart')+'Сохранённое',book?'on':'')+'</div>';
 const item=saved[active];
 const action=screen==='home'?homeActions():screen==='filters'?applyBtn('apply','Применить'):
 screen==='favs'?btn('new',icon('plus')+'Добавить свой рецепт','addNew'):
 screen==='editor'?btn('commit',(photoBusy?'Загрузка фото…':edit<0?'Сохранить рецепт':'Сохранить изменения')+icon('check'),'cta',photoBusy?'disabled':''):
 screen==='detail'?applyBtn('save',isChange(item)?'Сохранить изменения':item?'Убрать из сохранённых':adapted?'Сохранить мою версию':'Сохранить рецепт'):'';
 phone.innerHTML='<div class="pad" data-page="'+screen+'">'+content+'</div><div class="dock" aria-live="polite">'+(notice?'<div role="alert">'+notice+'</div>':'')+action+'</div>'+nav;
 phone.querySelector('.pad').scrollTop=keep?old:0;
}
function commit(){
 if(photoBusy)return;
 if(ingredientQuery.trim()){notice='Выбери продукт в подсказках или очисти строку поиска.';return}
 const r=clone(draft);
 r.name=r.name.trim();r.steps=r.steps.trim();
 if(!r.name&&!r.steps&&!r.lines.length&&!r.photo&&!r.legacy){notice='Добавь название, ингредиент или фото.';return}
 if(r.minutes!==''&&(!Number.isInteger(+r.minutes)||+r.minutes<1)){notice='Введи общее время в целых минутах.';return}
 if(r.lines.some(l=>!(+l.g>0))){notice='Для каждого ингредиента нужен вес больше нуля.';return}
 if(r.lines.some(l=>l.id<0&&(!l.name.trim()||l.m.some(x=>x===''||+x<0)))){notice='Для своего продукта укажи название и все четыре значения КБЖУ.';return}
 if(edit<0)edit=mine.length;
 if(!r.name)r.name='Мой рецепт '+(edit+1);
 if(!r.uid)r.uid=Date.now();
 mine[edit]=r;quantity=r.q;draft=null;tab=1;libraryQuery='';persist();screen='own';
}
function act(action){
 let a=action.replace(/[0-9]+$/,''),v=+action.slice(a.length),last=screen,scroll=phone.querySelector('.pad').scrollTop;
 notice='';
 let focusLine=-1;
 if(['home','results','inspire','favs'].includes(a)){screen=a;query='';cat=0;if(a==='favs'&&last!=='own')tab=0}
 else if(a==='clearQuery')libraryQuery='';
 else if(a==='relax'){
  const p=config();p.must=p.must.filter(x=>x!==v);
  if(p===f)must=p.must;
  persist();
 }
 else if(a==='reset'){query='';cat=0;selected=[];must=[];filters.home=f=defaults()}
 else if(a==='cat'){cat=v;query=''}
 else if(a==='pick'){selected=toggle(selected,v);must=must.filter(x=>selected.includes(x))}
 else if(a==='must')must=toggle(must,v);
 else if(['filters','time','macro'].includes(action)){temp=clone(config());prev=screen;screen='filters'}
 else if(a==='clear'){temp=defaults();if(prev==='home'||prev==='results'){temp.picks=selected;temp.must=must}}
 else if(a==='apply'){
  if(temp.macro.some((n,i)=>n!==''&&(+n<0||i%2===1&&temp.macro[i-1]!==''&&+temp.macro[i-1]>+n)))notice='Проверь границы КБЖУ. Минимум не может быть больше максимума.';
  else{
   if(prev==='home'||prev==='results')filters.home=f=temp;
   else filters[prev]=temp;
   if(prev==='inspire'){pos=0;undo=null}
   screen=prev;
  }
 }
 else if(a==='cancel'){if(screen==='editor'){screen=edit<0?'favs':'own';photoJob++;photoBusy=false;draft=null}else screen=prev}
 else if(a==='high')temp.macro[2]=temp.macro[2]==='30'?'':'30';
 else if(a==='low')temp.macro[1]=temp.macro[1]==='400'?'':'400';
 else if(['time','strict'].includes(a))temp[a]=v;
 else if(a==='level')temp.level=temp.level.includes(v)?temp.level.filter(x=>x!==v):[...new Set([...temp.level,...levels.map((_,i)=>i).slice(0,v+1)])].sort();
 else if(['kind','style','base'].includes(a))temp[a]=toggle(temp[a],v);
 else if(a==='pickFilter'){temp.picks=toggle(temp.picks,v);temp.must=temp.must.filter(x=>temp.picks.includes(x))}
 else if(a==='requireFilter')temp.must=toggle(temp.must,temp.picks[v]);
 else if(a==='plus'||a==='minus'){
  const d=a==='plus'?1:-1;
  if(screen==='filters')temp.q=Math.max(1,temp.q+d);
  else if(screen==='editor')draft.q=Math.max(1,draft.q+d);
  else quantity=Math.max(1,quantity+d);
 }
 else if(a==='view'){
  from=screen;active=v;offset=scroll;
  adapted=from==='favs'&&!!saved[v]?.alt;quantity=from==='favs'&&config().q===1?saved[v].q:config().q;
  screen='detail';
 }
 else if(a==='adapt')adapted=!adapted;
 else if(a==='back')screen=from;
 else if(a==='like'||a==='save'){
  const i=a==='save'?active:v,item=saved[i],alt=a==='save'&&adapted,q=a==='save'?quantity:config().q;
  if(!item||a==='save'&&isChange(item))saved[i]={alt:from==='favs'&&a==='save'&&item?item.alt:alt,q};
  else{delete saved[i];if(screen==='detail'&&from==='favs')screen='favs'}
  if(undo?.i===i)undo=null;
 }
 else if(a==='right'||a==='skip'){
  const current=deck()[pos];if(!current)return;
  const i=current.i;undo={pos,i,added:a==='right'&&!saved[i]};pos++;
  if(undo.added)saved[i]={q:filters.inspire.q,alt:false};
 }
 else if(a==='undo'&&undo){pos=undo.pos;if(undo.added)delete saved[undo.i];undo=null}
 else if(a==='restart'){pos=0;undo=null}
 else if(a==='tab')tab=v;
 else if(a==='own'){edit=v;screen='own';quantity=filters.favs.q===1?mine[v].q:filters.favs.q}
 else if(a==='new'||a==='edit'){resetFinder();edit=a==='edit'?v:-1;draft=edit<0?blank():clone(mine[edit]);screen='editor'}
 else if(a==='commit')commit();
 else if(a==='setLevel')draft.level=draft.level===v?-1:v;
 else if(a==='setKind')draft.kind=toggle(draft.kind,v);
 else if(a==='setStyle')draft.style=toggle(draft.style,v);
 else if(a==='replace'){resetFinder();replaceLine=v}
 else if(a==='stopReplace')resetFinder();
 else if(a==='product'||a==='custom'){
  const l=newLine(a==='product'?v:-1);
  if(l.id<0)l.name=ingredientQuery.trim();
  focusLine=replaceLine<0?draft.lines.length:replaceLine;
  if(replaceLine>=0)l.g=draft.lines[replaceLine].g;
  draft.lines[focusLine]=l;resetFinder();
 }
 else if(a==='remove'){draft.lines.splice(v,1);resetFinder()}
 else if(a==='delphoto'){photoJob++;photoBusy=false;draft.photo=''}
 if(['pick','reset','must','apply','like','save','undo','right'].includes(a))persist();
 paint(screen===last&&!['reset','skip','right','undo','restart','relax','tab'].includes(a));
 const pad=phone.querySelector('.pad');
 if(a==='back')pad.scrollTop=offset;
 if(a==='pick'&&selected.length&&pad.scrollHeight>pad.clientHeight)pad.scrollTop=pad.scrollHeight-pad.clientHeight;
 if(action==='time'||action==='macro')pad.scrollTop=pad.querySelector('[data-section="'+a+'"]').offsetTop-12;
 if(a==='replace'||(a==='commit'&&ingredientQuery.trim()))showFinder();
 else if(screen==='editor'&&ingredientQuery.trim())suggest();
 if(focusLine>=0){
  const attr=a==='custom'&&!draft.lines[focusLine].name?'name':'grams';
  const field=pad.querySelector('[data-'+attr+'="'+focusLine+'"]');
  field.focus({preventScroll:true});field.select();
  pad.scrollTop=Math.max(0,field.closest('.productline').offsetTop-60);
 }
}
async function setPhoto(file){
 if(!file||!draft)return;
 const current=++photoJob;
 let url;
 try{
  notice='';photoBusy=true;paint(true);
  if(inline){
   url=await new Promise((resolve,reject)=>{
    const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(file);
   });
  }else url=URL.createObjectURL(file);
  const img=new Image();img.src=url;await img.decode();
  if(current!==photoJob||!draft)return;
  const scale=Math.min(1,920/Math.max(img.naturalWidth,img.naturalHeight));
  const canvas=document.createElement('canvas');
  canvas.width=Math.round(img.naturalWidth*scale);canvas.height=Math.round(img.naturalHeight*scale);
  const c=canvas.getContext('2d');c.fillStyle='#fffdf7';c.fillRect(0,0,canvas.width,canvas.height);c.drawImage(img,0,0,canvas.width,canvas.height);
  draft.photo=canvas.toDataURL('image/jpeg',.78);
 }catch{if(current===photoJob)notice='Фото не открылось. Попробуй JPEG или PNG.'}
 finally{if(url&&!inline)URL.revokeObjectURL(url);if(current===photoJob){photoBusy=false;paint(true)}}
}
phone.addEventListener('focusin',e=>{
 if(e.target.hasAttribute('data-find')){
  highlight=-1;suggest();
  const pad=phone.querySelector('.pad'),y=e.target.closest('.finder').offsetTop;
  if(y-pad.scrollTop>pad.clientHeight-225)pad.scrollTop=Math.max(0,y-62);
 }
});
phone.addEventListener('keydown',e=>{
 if(!e.target.hasAttribute('data-find')||e.isComposing)return;
 const ids=productIds();
 if(['ArrowDown','ArrowUp'].includes(e.key)&&ids.length){
  e.preventDefault();highlight=(highlight<0?(e.key==='ArrowDown'?0:ids.length-1):(highlight+(e.key==='ArrowDown'?1:-1)+ids.length)%ids.length);suggest();
  phone.querySelector('.highlighted').scrollIntoView({block:'nearest'});
 }else if(e.key==='Enter'){
  e.preventDefault();act(ids.length?'product'+ids[Math.max(0,highlight)]:'custom');
 }else if(e.key==='Escape'){e.preventDefault();act('stopReplace')}
});
phone.addEventListener('input',e=>{
 const el=e.target;
 if(el.hasAttribute('data-library')){libraryQuery=el.value;phone.querySelector('[data-results]').innerHTML=libraryList()}
 else if(el.hasAttribute('data-find')){ingredientQuery=el.value;highlight=-1;suggest()}
 else if(el.type==='search'){query=el.value;phone.querySelector('.grid').innerHTML=tiles()}
 else if(el.hasAttribute('data-n')){
  temp.macro[+el.dataset.n]=el.value;
  for(const [id,n,x] of [['high',2,'30'],['low',1,'400']]){
   const b=phone.querySelector('[data-act="'+id+'"]');b.classList.toggle('chosen',temp.macro[n]===x);b.setAttribute('aria-pressed',temp.macro[n]===x);
  }
 }else if(screen==='editor'){
  const d=el.dataset;
  if(d.grams!==undefined)draft.lines[+d.grams].g=el.value;
  else if(d.name!==undefined)draft.lines[+d.name].name=el.value;
  else if(d.m){const [i,j]=d.m.split('-');draft.lines[i].m[j]=el.value}
  else if(el.name)draft[el.name]=el.value;
  phone.querySelector('[data-calc]').innerHTML=editorNutrition();
 }
});
phone.addEventListener('change',e=>{
 const el=e.target;
 if(el.hasAttribute('data-cat'))act('cat'+el.value);
 if(el.hasAttribute('data-file'))setPhoto(el.files[0]);
});
let start,blocked=false,busy=false;
function throwCard(dir){
 if(busy)return;
 const node=phone.querySelector('.swipe');
 if(!node||!node.animate||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){act(dir);return}
 busy=true;
 const sign=dir==='right'?1:-1;
 const animation=node.animate([{transform:node.style.transform||'none'},{transform:'translateX('+(sign*115)+'%) rotate('+(sign*16)+'deg)',opacity:0}],{duration:210,easing:'ease-in',fill:'forwards'});
 animation.onfinish=()=>{busy=false;if(screen==='inspire')act(dir)};
}
phone.addEventListener('pointerdown',e=>{
 blocked=false;
 const node=e.target.closest('.swipe');
 if(!busy&&node){start={x:e.clientX,y:e.clientY,node};node.setPointerCapture?.(e.pointerId)}
});
phone.addEventListener('pointermove',e=>{
 if(!start)return;
 const d=e.clientX-start.x,n=start.node;
 n.style.transform='translateX('+d*.67+'px) rotate('+d*.039+'deg)';
 n.style.setProperty('--pos',Math.min(1,Math.max(0,d/54)));
 n.style.setProperty('--neg',Math.min(1,Math.max(0,-d/54)));
});
function resetDrag(){if(start){start.node.style.transform='';start.node.style.setProperty('--pos',0);start.node.style.setProperty('--neg',0)}start=null}
phone.addEventListener('pointercancel',resetDrag);
phone.addEventListener('pointerup',e=>{
 if(!start)return;
 const dx=e.clientX-start.x,dy=e.clientY-start.y;
 if(Math.abs(dx)>Math.max(44,Math.abs(dy))){blocked=true;start=null;throwCard(dx>0?'right':'skip')}
 else{blocked=Math.abs(dx)>10;resetDrag()}
});
phone.addEventListener('click',e=>{
 const b=e.target.closest('button[data-act]');
 if(!b||busy||blocked&&b.classList.contains('view')&&e.detail!==0)return;
 const a=b.dataset.act;
 if(['skip','right'].includes(a))throwCard(a);else act(a);
});
window.addEventListener('openai:set_globals',e=>{
 const snapshot=e.detail?.globals?.widgetState?.privateContent;
 if(snapshot&&screen==='home'&&!phone.contains(document.activeElement)){load(snapshot);paint(true)}
});
paint();
if(globalThis.Tweak){
 const s={radius:14,main:'#bc311c',accent:'#1c603f'};
 const t=new Tweak({container:phone,onChange:()=>{phone.style.setProperty('--rad',s.radius+'px');phone.style.setProperty('--main',s.main);phone.style.setProperty('--accent',s.accent)}});
 t.addSlider(s,'radius',{min:6,max:26,step:1,label:'Скругление карточек'});
 t.addColorPicker(s,'main',{label:'Томат'});t.addColorPicker(s,'accent',{label:'Зелень'});
}
})();
