
(()=>{
const root=document.getElementById('fh');
const products=foodformProducts.map(r=>r.name);
const names=products.map((name,i)=>i===3?'Сыр':i===4?'Яйца':name);
const categories=['Все категории',...new Set(foodformProducts.map(r=>r.category))];
const data100=foodformProducts.map(r=>r.macros);
const dishes=[
['Лосось с томатами и рукколой',[0,2,5],20],
['Омлет с томатами и сыром',[0,3,4],15],
['Салат с яйцом и авокадо',[1,2,4],12],
['Лосось с авокадо и томатами',[0,1,5],25]
];
const paths={down:'M6 9l6 6 6-6',search:'M20 20L16 16M10.5 18a7.5 7.5 0 1 1 .01 0',book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',heart:'M12 21 3.8 13C-3 5.2 7.5 0 12 7c4.5-7 15-1.8 8.2 6Z',arrow:'M3 12h17m-7-7 7 7-7 7',plus:'M5 12h14M12 5v14',check:'M4 13l5 5L20 6',time:'M12 22a10 10 0 1 1 .01 0M12 6v6l4 2',close:'M5 5l14 14M19 5 5 19',tune:'M3 7h3m5 0h10M3 17h10m5 0h3M8.5 9.5a2.5 2.5 0 1 1 .01 0M15.5 19.5a2.5 2.5 0 1 1 .01 0',spark:'M10 3Q9 11 2 13q7 1 8 9 2-8 9-9-7-2-9-10ZM19 2v6m-3-3h6',nutrition:'M5 19v-6m7 6V5m7 14V9',back:'M21 12H4m7-7-7 7 7 7',undo:'M4 6v6h6M4 12C8 3 21 4 21 13q0 7-9 7'};
const icon=n=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[n]+'"/></svg>';
const art=(n,i)=>document.getElementById('fh-'+n).innerHTML.replaceAll('id="ff-','id="ff'+i+'-').replaceAll('#ff-','#ff'+i+'-');
const btn=(a,t,c='',extra='')=>'<button type="button" class="'+c+'" data-act="'+a+'" '+extra+'>'+t+'</button>';
// Each sheet lists products in catalog order. Dairy variants share photos.
function productPhoto(i){
 if(i<6)return ['food',i,3,2];
 if(i<42)return ['pantry0',i-6,6,6];
 if(i<78)return ['pantry1',i-42,6,6];
 if(i<121){
  const cell=i<97?i-78:[19,19,20,20,20,20,21,22,22,22,22,23,24,29,26,25,27,28,25,31,32,33,34,35][i-97];
  return ['pantry2',cell,6,6];
 }
 if(i<157)return ['pantry3',i-121,6,6];
 if(i<193)return ['pantry4',i-157,6,6];
 return ['pantry5',i===199?3:Math.min(i-193,2),2,2];
}
function food(i){
 const [sheet,cell,w,h]=productPhoto(i);
 const x=cell%w*100/(w-1),y=Math.floor(cell/w)*100/(h-1);
 return '<span class="food" aria-hidden="true" style="background-image:var(--'+sheet+');background-size:'+w*100+'% '+h*100+'%;background-position:'+x+'% '+y+'%"></span>';
}
function meal(i,extra=''){
 const loading=extra?'eager':'lazy';
 return '<img class="meal '+extra+'" alt="'+escapeText(dishes[i][0])+'" src="../assets/meals/'+i+'.jpg" width="613" height="613" loading="'+loading+'" decoding="async" draggable="false">';
}
const escapeText=value=>String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const title=t=>'<h2 class="main-title">'+escapeText(t)+'</h2>';
const group=t=>'<h3 class="spaced">'+t+'</h3>';
const back=(where,text)=>btn(where,icon('back')+text,'sm');
const how=[
 ['Обсуши филе и приправь его солью и перцем.','Готовь на антипригарной сковороде без масла до полной готовности.','Нарежь томаты, смешай с рукколой и подай с лососем.'],
 ['Нарежь томаты, натри сыр. Взбей яйца.','Прогрей томаты на антипригарной сковороде без масла и залей яйцами.','Добавь сыр и готовь под крышкой до полного схватывания яиц.'],
 ['Отвари яйца вкрутую и остуди.','Нарежь авокадо и очищенные яйца.','Выложи на рукколу и приправь по вкусу.'],
 ['Разогрей духовку до 200 °C.','Приправь филе и запеки до полной готовности.','Нарежь томаты и авокадо, подай вместе с рыбой.']
];
const amounts=[[140,30,160],[100,30,2],[80,40,2],[150,70,100]];
const phone=root.querySelector('.tom'),inline=root.hasAttribute('data-inline');
const label=['Ккал','Белки','Жиры','Углеводы'];
const types=['Завтрак','Обед','Ужин','Перекус','Десерт'],styles=['Домашняя кухня','Фитнес','Ресторанная подача'];
const levels=['Низкая','Средняя','Высокая'],times=['Любое','До 15 мин','До 30 мин','До 60 мин','Больше часа'];
const tags=[[[1,2],[1,2],1],[[0,3],[0],0],[[0,1,3],[0,1],0],[[1,2],[1,2],0]];
// Legacy saved adaptations without explicit weights.
const variants=[[140,30,190],[100,30,3],[80,40,3],[150,35,100]];
const base=['Соль','Перец','Вода','Масло'],needs=[[0,1],[0],[2],[0,1]];
for(const [name,parts,minutes,kinds,level,steps] of foodformRecipes){
 const ids=parts.map(([id])=>id);
 dishes.push([name,ids,minutes]);
 amounts.push(parts.map(([,weight])=>weight));
 how.push(steps.split('|'));
 const style=[0];
 if(ids.some(id=>[5,7,9,10,16,17,18,97,99,143].includes(id)))style.push(1);
 if(level===2||ids.includes(48)||ids.includes(60))style.push(2);
 tags.push([kinds,style,level]);
 needs.push(ids.some(id=>[117,119,123,125,134,135].includes(id))||name.startsWith('Яйца со')||steps.includes('воды')||steps.includes('воду')||steps.includes('на пару')?[2]:[]);
}
function nutrition(lines){
 return label.map((_,j)=>lines.reduce((sum,l)=>sum+(l.id<0?+l.m[j]:data100[l.id][j])*l.g/100,0));
}
function dishTotals(i,weights,ids=dishes[i][1]){
 return nutrition(ids.map((id,j)=>({id,g:weights[j]*(id===4?50:1)})));
}
dishes.forEach((d,i)=>d[3]=dishTotals(i,amounts[i]));
// Prototype serving ranges [minimum, maximum, increment]. Eggs use whole units.
const ranges={
 0:[60,200,10],1:[25,120,5],2:[15,60,5],3:[10,60,5],4:[1,4,1],5:[80,240,5],
 10:[80,250,5],11:[80,220,5],24:[50,180,10],97:[40,160,10],112:[15,80,5]
};
const replacements={5:[10,11],3:[112],1:[24,97]};
const alternativeIds={16:[18],18:[16],99:[100,101],97:[98],105:[104,106,107],5:[10,11],7:[8]};
function servingRange(i,id,j){
 if(i<4)return ranges[id];
 const weight=amounts[i][j];
 // Preserve batter ratios and chia hydration. Do not scale condiments independently.
 if(i===9)return [weight/2,weight*1.5,weight/2];
 if(weight<=10||(i===8&&j!==3)||((i===46||i===49)&&j!==2))return [weight,weight,1];
 if(id===4)return [1,4,1];
 const step=weight<50?5:10;
 const delta=Math.floor(weight*.4/step)*step;
 return [weight-delta,weight+delta,step];
}
const fits=new Map();
function penalty(m,macro){
 let cost=0;
 for(let j=0;j<4;j++){
  const lo=macro[2*j],hi=macro[2*j+1],n=m[j];
  if(lo!==''&&n<+lo-1e-8)cost+=(lo-n)/Math.max(1,+lo);
  if(hi!==''&&n>+hi+1e-8)cost+=(n-hi)/Math.max(1,+hi);
 }
 return cost;
}
function fit(i,macro,ids=dishes[i][1]){
 const key=JSON.stringify([i,macro,ids]);
 if(fits.has(key))return fits.get(key);
 const base=amounts[i],m=[0,0,0,0];
 const options=ids.map((id,j)=>{
  const [min,max,step]=servingRange(i,id,j),rows=[];
  for(let n=min;n<=max;n+=step){
   rows.push({n,change:Math.abs(n-base[j])/base[j],values:data100[id].map(x=>x*n*(id===4?50:1)/100)});
  }
  return rows;
 });
 let best=null;
 const trial=[],partial=options.map(()=>[0,0,0,0]);
 function visit(j,change){
  const next=partial[j],prev=j?partial[j-1]:m;
  for(const row of options[j]){
   // Banana pancakes scale as one batter, keeping the egg count integral.
   if(i===9&&j>0&&row.n*base[0]!==trial[0]*base[j])continue;
   trial[j]=row.n;
   for(let k=0;k<4;k++)next[k]=prev[k]+row.values[k];
   const distance=change+row.change;
   if(j+1<options.length){visit(j+1,distance);continue}
   const cost=penalty(next,macro);
   if(!best||cost<best.cost-1e-10||Math.abs(cost-best.cost)<1e-10&&distance<best.change){
    best={ids,weights:trial.slice(),cost,change:distance};
   }
  }
 }
 visit(0,0);
 best.m=dishTotals(i,best.weights,ids);
 if(fits.size>=256)fits.delete(fits.keys().next().value);
 fits.set(key,best);
 return best;
}
function suggestions(i,p,nearest){
 const choices=[];
 dishes[i][1].forEach((id,j)=>{
  if(p.must.includes(id)||(p===filters.inspire&&quick.includes(3)&&chickenIds.includes(id)))return;
  for(const next of (i<4?replacements:alternativeIds)[id]||[]){
   if(p.strict&&!p.picks.includes(next))continue;
   const ids=dishes[i][1].slice();ids[j]=next;
   const option=fit(i,p.macro,ids);
   if(option.cost<nearest.cost-1e-10)choices.push({...option,id,next,j});
  }
 });
 return choices.sort((a,b)=>a.cost-b.cost||a.change-b.change);
}
function storedVersion(i){
 const item=saved[i];
 if(!item?.alt)return null;
 const ids=item.ids||dishes[i][1],weights=item.weights||variants[i];
 return {ids,weights,m:dishTotals(i,weights,ids),manual:!!item.manual};
}
function recipeText(i,ids){
 let name=dishes[i][0],steps=how[i].slice();
 const edits=ids.filter((id,j)=>id!==dishes[i][1][j]);
 if(edits.length>1||ids.some((id,j)=>id!==dishes[i][1][j]&&!(i<4?replacements:alternativeIds)[dishes[i][1][j]]?.includes(id))){
  return {name:ids.map(id=>names[id]).join(' · '),steps,originalSteps:true};
 }
 if(i>=4){
  const changed=ids.findIndex((v,j)=>v!==dishes[i][1][j]);
  if(changed>=0){
   const next=ids[changed];
   if(next===18)name=name.replace('Куриная грудка','Грудка индейки').replace('Куриное филе','Филе индейки').replace('Курица','Индейка').replace('Куриный суп','Суп из индейки').replace('Куриные тефтели','Тефтели из индейки').replace('курицей','индейкой');
   if(next===16)name=name.replace('Индейка','Курица').replace('из индейки','из курицы');
   if(next===10||next===11)name=name.replace('Лосось',next===10?'Треска':'Скумбрия');
  }
  return {name,steps};
 }
 const fish=ids.includes(10)?'Треска':ids.includes(11)?'Скумбрия':'';
 if(fish){
  name=name.replace('Лосось',fish);
  steps=steps.map(t=>t.replace('с лососем','с рыбой'));
 }
 if(ids.includes(112)){
  name=name.replace('сыром','моцареллой');
  steps=steps.map(t=>t.replace('натри сыр','нарежь моцареллу').replace('Добавь сыр','Добавь моцареллу'));
 }
 if(ids.includes(24)||ids.includes(97)){
  const curd=ids.includes(97);
  name=name.replace('авокадо',curd?'творогом':'огурцом');
  steps=steps.map(t=>t.replace('авокадо',curd?'зелень':'огурец'));
  if(curd)steps[i===2?1:2]=i===2?'Нарежь очищенные яйца и смешай с творогом.':'Нарежь томаты и подай с творогом и рыбой.';
 }
 return {name,steps};
}
let version=null,nearest=null,choices=[];
Object.assign(paths,{camera:'M3 6h4l2-3h6l2 3h4q1 0 1 1v12q0 1-1 1H3q-1 0-1-1V7q0-1 1-1M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',pencil:'M14 5l5 5M3 21l5-1L21 7q1-1 0-2l-2-2q-1-1-2 0L4 16z'});
const defaults=()=>({time:0,level:[],strict:0,kind:[],style:[],macro:Array(8).fill(''),base:[0,1,2,3],q:1,picks:[],must:[]});
const filters={home:defaults(),inspire:defaults(),favs:defaults()};
let f=filters.home,temp,selected=[],must=[],saved={},mine=[],query='',cat=0,screen='home',prev='',from='',pos=0,undo,active=0,quantity=1,adapted=false,edit=-1,draft,notice='',offset=0,tab=0,photoJob=0,photoBusy=false;
let menuQuery='',libraryQuery='',ingredientQuery='',replaceLine=-1,highlight=-1;
const normalize=s=>String(s||'').trim().toLowerCase().replaceAll('ё','е');
const matches=(q,s)=>normalize(q).split(/\s+/).every(word=>normalize(s).includes(word));
const terms=foodformProducts.map(x=>x.aliases);
const chickenIds=[16,19,20];
const cookedIds=new Set([6,17,96,118,120,122,124,126,128,130,136,138,140,142]);
const productKeywords=i=>[names[i],products[i],terms[i],chickenIds.includes(i)?'курица курицей курицы курицу куриный куриное куриная':''].join(' ');
function lookup(text,category=0){
 const term=normalize(text);
 const priority=i=>normalize(products[i]).startsWith(term)?0:1;
 return products.map((_,i)=>i).filter(i=>!cookedIds.has(i)&&(!category||foodformProducts[i].category===categories[category])&&matches(term,productKeywords(i)))
   .sort((a,b)=>priority(a)-priority(b)||a-b);
}
let filterQuery='';
function filterChoices(){
 const ids=[...new Set([...temp.picks,...(filterQuery.trim()?lookup(filterQuery):basics.slice(0,9))])];
 return ids.map(i=>productTile(i,temp.picks,'pickFilter')).join('');
}
function filterProducts(){
 return '<label class="search">'+icon('search')+'<input type="search" data-catalog placeholder="Найти продукт" value="'+escapeText(filterQuery)+'"></label><div class="grid" data-candidates>'+filterChoices()+'</div>';
}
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
const scope=()=>screen==='filters'?prev:['detail','adjust'].includes(screen)?from:screen;
const config=(area=scope())=>filters[area]||f;
function filterButton(p=config()){
 const count=[p.time,p.strict,p.level.length,p.kind.length,p.style.length,p.macro.some(x=>x!==''),p.picks.length,p.q!==1,p.base.length!==4].filter(Boolean).length;
 return btn('filters',icon('tune')+'Фильтры'+(count?' · '+count:''),count?'sm filtersApplied':'sm');
}
const options=(a,list,values)=>'<div class="opts">'+list.map((t,i)=>chip(a+i,t,values.includes(i))).join('')+'</div>';
const badMacroFields=new Set();
const nonnegativeNumber=x=>String(x).trim()!==''&&Number.isFinite(+x)&&+x>=0;
function personalMacros(r){
 if(!r.lines.length||r.lines.some(l=>!Number.isFinite(+l.g)||!(+l.g>0)||l.id===-1&&l.m.some(x=>!nonnegativeNumber(x))))return null;
 return nutrition(r.lines);
}
function deviations(m,p){
 if(!m)return p.macro.some(x=>x!=='')?['Нет данных о КБЖУ']:[];
 return m.flatMap((n,j)=>{
  const lo=p.macro[j*2],hi=p.macro[j*2+1],units=j?' г':' ккал';
  const d=lo!==''&&n<+lo?n-lo:hi!==''&&n>+hi?n-hi:0;
  if(Math.abs(d)<1e-8)return [];
  const what=['калорий','белка','жиров','углеводов'][j];
  return [(d<0?'Не хватает ':'Сверх цели ')+(Math.abs(d)<0.05?'менее 0,1':fmt(Math.abs(d)))+units+(j?' '+what:'')];
 });
}
function evaluate(id,p,isMine=false,library=false){
 const r=isMine?mine[id]:null,alt=!r&&library&&saved[id]?.alt;
 const [k,s,l]=r?[r.kind,r.style,r.level]:tags[id];
 const stored=alt?storedVersion(id):null;
 const ids=r?r.lines.map(x=>x.id):stored?.ids||dishes[id][1],t=r?+r.minutes:dishes[id][2];
 let m=r?personalMacros(r)?.map(n=>n/r.q):stored?.m||dishes[id][3];
 const plan=!r&&!library&&deviations(m,p).length?fit(id,p.macro):null;
 if(plan?.cost>0)m=plan.m;
 const absent=p.must.filter(v=>!ids.includes(v));
 const missing=p.picks.length?[...new Set([...(r?r.lines.filter(x=>!p.picks.includes(x.id)).map(x=>x.id<0?x.name:names[x.id]):ids.filter(x=>!p.picks.includes(x)).map(x=>names[x])),...(r?[]:needs[id].filter(x=>!p.base.includes(x)).map(x=>base[x]))])]:[];
 const reasons=[];
 let cost=0;
 const miss=(reason,d=1)=>{reasons.push(reason);cost+=d};
 if(absent.length)miss(absent.some(x=>x>=6)?'Не входит в состав · '+absent.map(x=>names[x]).join(', '):'Без '+absent.map(x=>['томатов','авокадо','рукколы','сыра','яиц','лосося'][x]).join(' и '),absent.length);
 if(p.strict&&missing.length)miss('Не хватает · '+missing.join(', '),missing.length);
 if(!absent.length&&p.picks.length&&!ids.some(x=>p.picks.includes(x)))miss('Нет выбранных продуктов',4);
 if(p.level.length&&!p.level.includes(l))miss(l<0?'Сложность не указана':'Сложность · '+levels[l].toLowerCase());
 if(p.kind.length&&!p.kind.some(v=>k.includes(v)))miss(k.length?'Тип · '+k.map(x=>types[x]).join(', '):'Тип блюда не указан');
 if(p.style.length&&!p.style.some(v=>s.includes(v)))miss(s.length?'Стиль · '+s.map(x=>styles[x]).join(', '):'Стиль не указан');
 const limit=[0,15,30,60][p.time];
 if(p.time&&!t)miss('Время не указано');
 else if(limit&&t>limit)miss('На '+(t-limit)+' мин дольше',(t-limit)/limit);
 else if(p.time===4&&t<=60)miss('Готовится за '+t+' мин, выбрано больше часа',(61-t)/60);
 const diff=deviations(m,p),can=plan?.cost===0;
 if(!can){
  reasons.push(...diff);
  if(m)cost+=penalty(m,p.macro);
 }
 const score=reasons.length?2:can?1:0;
 return {i:id,own:isMine,m,score,absent,missing,reasons,cost,t,name:r?r.name:recipeText(id,ids).name,l,alt,diff,plan,ids};
}
const sortRows=(a,b)=>a.score-b.score||a.absent.length-b.absent.length||(a.score===2?a.reasons.length-b.reasons.length||a.cost-b.cost:0)||a.missing.length-b.missing.length;
function searchable(row){
 const r=row.own?mine[row.i]:null;
 const parts=r?r.lines.map(l=>l.id<0?l.name:productKeywords(l.id)):row.ids.map(productKeywords);
 return [row.name,...parts,r?.legacy].join(' ');
}
function rank(area=scope()){
 const p=config(area),library=area==='favs';
 const ids=library?Object.keys(saved).map(Number).reverse():dishes.map((_,i)=>i);
 const cards=library&&tab===1?[]:ids.map(i=>evaluate(i,p,false,library));
 if(library&&tab!==2)cards.unshift(...mine.map((_,i)=>evaluate(i,p,true,true)).reverse());
 const term=library?libraryQuery:area==='results'?menuQuery:'';
 const found=term.trim()?cards.filter(row=>matches(term,searchable(row))):cards;
 const complete=found.filter(row=>!row.absent.length);
 const pool=complete.length?complete:found;
 if(!p.picks.length)return pool.sort(sortRows);
 return pool.filter(row=>row.ids.some(id=>p.picks.includes(id))).sort(sortRows);
}
const basics=[0,1,2,3,4,5,16,24,29,26,28,31,97,105,119,117,61,62];
function productTile(i,picks,action){
 const on=picks.includes(i);
 const label=names[i].replace('Зернёный творог','Творог').replace(/^Сыр /,'').replace(/^./,x=>x.toUpperCase());
 const mark='<span class="pick">'+icon(on?'check':'plus')+'</span>';
 return btn(action+i,food(i)+'<span class="even"><span>'+label+'</span>'+mark+'</span>','',pressed(on)+' aria-label="'+escapeText(names[i])+'"');
}
function tiles(){
 const ids=lookup(query,cat);
 if(!ids.length)return '<p class="note">Нет совпадений. Попробуй другое название или категорию.</p>';
 const main=basics.filter(i=>ids.includes(i)),other=ids.filter(i=>!basics.includes(i));
 const section=(title,items)=>items.length?'<h4>'+title+'</h4>'+items.map(i=>productTile(i,selected,'pick')).join(''):'';
 if(query.trim()||cat)return [...main,...other].map(i=>productTile(i,selected,'pick')).join('');
 return section('Основные',main)+section('Остальные продукты',other);
}
function categoryMenu(){
 const rows=categories.map((name,i)=>{
  const ids=lookup('',i);
  return btn('cat'+i,(i?food(ids[0]):icon('tune'))+'<span>'+name+'</span><small>'+ids.length+'</small>'+(i===cat?icon('check'):''),'categoryRow',pressed(i===cat));
 });
 return line('<h3>Категории</h3>',btn('closeCategories',icon('close'),'sm','aria-label="Закрыть"'))+'<div class="categoryRows">'+rows.join('')+'</div>';
}
function home(){
 return top(btn('reset','Сбросить','sm'))+mode()+'<h2>Что приготовим?</h2>'+
 '<label class="search">'+icon('search')+'<input type="search" aria-label="Найти продукт" placeholder="Поиск продуктов" value="'+escapeText(query)+'"></label>'+
 line('<h3>Продукты'+(selected.length?' · '+selected.length:'')+'</h3>',btn('categories',icon('tune')+'<span>'+categories[cat]+'</span>'+icon('down'),'categoryBtn'+(cat?' activeCategory':'')))+
 (selected.length?'<div class="must"><div class="sub">Что обязательно использовать?</div><div class="opts">'+selected.map(i=>chip('must'+i,(must.includes(i)?'✓ ':'')+names[i],must.includes(i))).join('')+'</div></div>':'')+
 '<div class="grid">'+tiles()+'</div>';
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
 group('Продукты')+(prev==='home'||prev==='results'?'':filterProducts()+(temp.picks.length?group('Обязательно использовать')+options('requireFilter',temp.picks.map(i=>names[i]),temp.picks.map((v,i)=>temp.must.includes(v)?i:-1)):'')+'<div class="sub">Подбор по продуктам</div>')+choose('strict',['Могу докупить','Только из того, что есть'])+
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
const noExact='<p class="noExact">Подходящих рецептов нет</p>';
const noMatch=()=>noExact+(screen==='results'&&menuQuery.trim()?btn('clearMenu','Очистить поиск','edit'):btn(screen==='results'?'home':'filters',screen==='results'?'Изменить продукты':'Изменить фильтры','edit'));
function alternatives(rows){
 const p=config(),conflict=rows[0].absent.length>0;
 const chips=conflict?'<div class="conflict"><p>В подборке нет блюда со всеми обязательными продуктами. Можно снять отметку прямо здесь.</p><div class="opts">'+
 p.must.map(i=>btn('relax'+i,names[i]+icon('close'),'release','aria-label="Снять обязательную отметку · '+names[i]+'"')).join('')+'</div></div>':'';
 const best=rows[0],r=best.own?mine[best.i]:null;
 const missing=best.missing.length&&!p.strict?'<span class="rest">Докупить · '+escapeText(best.missing.join(', '))+'</span>':'';
 const summary=[best.t?best.t+' мин':'',best.m?fmt(best.m[0])+' ккал':'',best.m?fmt(best.m[1])+' г белка':''].filter(Boolean).join(' · ');
 const lead=btn((r?'own':'view')+best.i,(r?cover(r):'<span class="bestCrop">'+meal(best.i)+'</span>')+
 '<span class="bestcopy"><span class="bestlabel">Самый близкий вариант</span><strong>'+escapeText(best.name)+'</strong><span class="stats-cell">'+summary+'</span>'+
 differences(best)+missing+'<span class="visit">Открыть рецепт '+icon('arrow')+'</span></span>','best');
 return chips+lead+(rows.length>1?group('Ещё варианты')+board(rows.slice(1)):'');
}
function listing(rows){
 const good=rows.filter(x=>x.score===0),adapt=rows.filter(x=>x.score===1),near=rows.filter(x=>x.score===2);
 if(!rows.length)return noMatch();
 if(!good.length&&!adapt.length)return noExact+group('Найдено с оговорками')+alternatives(near);
 return (good.length?board(good):'<p class="memo">Точных совпадений нет.</p>')+
 (adapt.length?group('Подойдут после адаптации')+board(adapt):'')+
 (near.length?group('Найдено с оговорками')+board(near):'');
}
function menuList(){
 const rows=rank('results');
 const exact=rows.filter(r=>!r.score).length;
 return (exact?'<div class="menuCount">Подходящих рецептов · '+exact+'</div>':'')+listing(rows);
}
function results(){
 return line(back('home','К подбору'),filterButton())+title('Рецепты')+
 '<label class="search">'+icon('search')+'<input type="search" data-menu aria-label="Поиск по названию или продукту" placeholder="Название или продукт" value="'+escapeText(menuQuery)+'"></label>'+
 '<div data-menu-list aria-live="polite">'+menuList()+'</div>';
}
const shortcuts=[
 ['До 15 мин',r=>r.t<=15],
 ['Белок от 30 г',r=>r.m[1]>=30],
 ['Десерты',r=>tags[r.i][0].includes(4)],
 ['С курицей',r=>r.ids.some(id=>chickenIds.includes(id))]
];
let quick=[],round=0;
function resetDeck(){pos=0;undo=null;round=0}
function deck(){
 const all=rank('inspire').filter(r=>quick.every(k=>shortcuts[k][1](r)));
 const good=all.filter(x=>x.score<2);
 const p=filters.inspire;
 let rows=good.length?good:all;
 if(!p.picks.length&&!p.macro.some(x=>x!=='')&&good.length){
  const groups=types.map((_,k)=>rows.filter(r=>tags[r.i][0][0]===k));
  rows=[];
  while(rows.length<good.length)for(const group of groups)if(group.length)rows.push(group.shift());
 }
 if(!round||rows.length<2)return rows;
 const shift=round%rows.length;
 return rows.slice(shift).concat(rows.slice(0,shift));
}
function inspire(){
 const rows=deck();
 const head=top(filterButton())+mode()+'<div class="quickIdeas">'+shortcuts.map(([name],j)=>
  btn('quick'+j,(quick.includes(j)?icon('check'):'')+name,'',pressed(quick.includes(j)))).join('')+'</div>';
 if(!rows.length){
  const near=rank('inspire').filter(r=>!quick.includes(3)||shortcuts[3][1](r)).map(r=>{
   const miss=quick.filter(k=>!shortcuts[k][1](r));
   const extra=miss.map(k=>k===0?'На '+(r.t-15)+' мин дольше':k===1?'Не хватает '+fmt(30-r.m[1])+' г белка':'Тип блюда · '+types[tags[r.i][0][0]]);
   return {...r,score:2,reasons:[...new Set([...r.reasons,...extra])]};
  }).sort(sortRows).slice(0,4);
  return head+noExact+btn('resetIdeas','Сбросить фильтры','edit')+(near.length?group('Найдено с оговорками')+board(near):'');
 }
 if(pos>=rows.length)return head+'<div class="finish">'+icon('spark')+title('На сегодня всё')+'<p class="memo">Ты посмотрела все блюда этой подборки.</p>'+applyBtn('favs','Сохранённое')+btn('restart',icon('undo')+'Посмотреть ещё раз','edit')+(undo?btn('undo','Отменить последний свайп','sm'):'')+'</div>';
 const r=rows[pos],i=r.i,s=dishes[i],k=saved[i],next=rows[pos+1];
 const hint=r.score===2?noExact+'<div class="nearby"><strong>Найдено с оговорками</strong>'+escapeText(r.reasons.join(' · '))+'</div>':'';
 const feedback=undo?.added?'Добавлено в сохранённое':undo?.kept?'Уже в сохранённом':undo?'Рецепт пропущен':'Влево — пропустить · Вправо — сохранить';
 const meta=tags[i][0].map(t=>types[t]).join(' · ');
 const image=idx=>'<span class="ideaImage">'+meal(idx,'stagepic')+'</span>';
 return head+hint+'<div class="deck">'+(next?'<div class="under" aria-hidden="true">'+image(next.i)+'</div>':'')+btn('view'+i,
 image(i)+'<span class="titletag">'+meta+'</span><span class="deckcount">'+(pos+1)+' / '+rows.length+'</span>'+
 '<span class="stamp neg">Пропустить</span><span class="stamp pos">'+(k?'Сохранено':'Сохранить')+'</span>'+
 '<span class="decktext"><span class="meta">'+icon('time')+s[2]+' мин · '+levels[r.l]+' сложность</span><strong>'+s[0]+'</strong>'+
 (r.score===1?'<span class="adaptTag">Можно адаптировать под твои КБЖУ</span>':'')+
 '<span class="deckNutrition">'+r.m.map((v,j)=>'<span><b>'+fmt(v)+(j?' г':'')+'</b>'+label[j].toLowerCase()+'</span>').join('')+'</span>'+
 '<span class="openDish">На 1 порцию <b>Открыть рецепт '+icon('arrow')+'</b></span></span>','view swipe','aria-label="Открыть рецепт · '+s[0]+'"')+'</div>'+
 '<div class="moves">'+btn('skip',icon('close')+'Пропустить','pass')+btn('undo',icon('undo'),'rewind','aria-label="Отменить свайп" '+(undo?'':'disabled'))+btn('right',icon('heart')+(k?'Сохранено':'Сохранить'),'keep')+'</div>'+
 '<div class="guide" role="status">'+feedback+'</div>';
}
function libraryList(){
 const rows=rank('favs');
 if(!mine.length&&!Object.keys(saved).length)return '<div class="finish">'+icon('heart')+group('Здесь будут твои блюда')+'<p class="memo">Добавь свой рецепт или сохрани понравившийся в подборке.</p>'+btn('inspire',icon('spark')+'Вдохновиться','sm')+'</div>';
 if(!rows.length&&normalize(libraryQuery))return '<div class="finish">'+icon('search')+group('Подходящих рецептов нет')+'<p class="memo">Попробуй другое название или ингредиент.</p>'+btn('clearQuery','Очистить поиск','sm')+'</div>';
 if(!rows.length&&config('favs').picks.length)return noMatch();
 if(!rows.length)return '<p class="memo">'+(tab===1?'Ты ещё не добавляла свои рецепты.':'Здесь появятся рецепты, которые ты сохранишь сердечком.')+'</p>';
 return listing(rows);
}
function ownBook(){
 return title('Сохранённое')+'<div class="booktools"><label class="search">'+icon('search')+'<input type="search" data-library aria-label="Поиск в сохранённых рецептах" placeholder="Название или продукт" value="'+escapeText(libraryQuery)+'"></label>'+filterButton()+'</div>'+
 '<div class="opts libTabs">'+['Все','Свои','Из каталога'].map((x,i)=>chip('tab'+i,x,tab===i)).join('')+'</div>'+
 '<div data-results aria-live="polite">'+libraryList()+'</div>';
}
function swapPanel(p){
 if(!choices.length)return '<p class="memo">Среди доступных замен нет варианта ближе к цели.</p>';
 return group('Что можно заменить')+choices.map((o,index)=>{
  const diff=deviations(o.m,p);
  const need=p.picks.length&&!p.picks.includes(o.next)?' · Нужно докупить':'';
  return btn('swap'+index,'<strong>'+names[o.id]+' → '+names[o.next]+' · '+o.weights[o.j]+' г</strong>'+
   '<span>На порцию · '+fmt(o.m[0])+' ккал · Б '+fmt(o.m[1])+' · Ж '+fmt(o.m[2])+' · У '+fmt(o.m[3])+'</span>'+
   '<span>'+escapeText(diff.join(' · ')||'Подходит по КБЖУ')+need+'</span><b>Применить замену '+icon('arrow')+'</b>','swapChoice');
 }).join('');
}
function noticesForRecipe(row){
 return differences({reasons:row.reasons.filter(x=>!row.diff.includes(x)&&!x.startsWith('Не хватает · '))});
}
let changes,detailScroll=0,changing=-1,swapText='';
function manualPlan(){
 const {ids,weights}=changes;
 if(weights.some((x,j)=>!Number.isFinite(+x)||+x<=0||+x>100000||ids[j]===4&&!Number.isInteger(+x)))return null;
 const values=weights.map(Number);
 return {ids:ids.slice(),weights:values,m:dishTotals(active,values,ids),manual:true};
}
function previewNutrition(){
 const plan=manualPlan(),p=config();
 if(!plan)return '<p class="memo">Укажи вес больше нуля до 100 000 г. Яйца укажи в целых штуках.</p>';
 const diff=deviations(plan.m,p);
 const report=diff.length?diff.join(' · '):p.macro.some(x=>x!=='')?'Подходит по КБЖУ':'';
 const absent=p.must.filter(x=>!plan.ids.includes(x));
 return totals(plan.m,quantity)+(report?'<div class="sub">На порцию · '+report+'</div>':'')+
 (absent.length?'<p class="memo">Без обязательных продуктов · '+absent.map(x=>names[x]).join(', ')+'</p>':'');
}
function manualChoices(){
 const matches=lookup(swapText).filter(i=>i!==changes.ids[changing]);
 return matches.map(i=>btn('useProduct'+i,food(i)+'<span>'+products[i]+'</span>'+icon('plus'),'suggestion')).join('')||'<p class="memo">Такого продукта нет. Попробуй другое название.</p>';
}
function adjust(){
 const {ids,weights}=changes;
 if(changing>=0)return line(back('stopManual','К составу'),'')+title('Вместо «'+names[ids[changing]]+'»')+
 '<label class="search">'+icon('search')+'<input type="search" data-manual-search placeholder="Название продукта" aria-label="Поиск замены" autocomplete="off"></label><div class="finder" data-options>'+manualChoices()+'</div>';
 return line(back('discardManual','Отмена'),btn('originalAmounts','Исходный состав','sm'))+title('Изменить состав')+
 '<div class="sub">Укажи количество на одну порцию. Нажми на продукт, чтобы заменить его.</div>'+
 '<div class="editParts">'+ids.map((id,j)=>'<div class="piece">'+btn('choosePart'+j,food(id)+'<span>'+names[id]+'</span>'+icon('pencil'),'replace','aria-label="Заменить · '+names[id]+'"')+
 '<label><input type="number" step="'+(id===4?'1':'any')+'" min="0" inputmode="'+(id===4?'numeric':'decimal')+'" data-weight="'+j+'" value="'+escapeText(weights[j])+'" aria-label="Количество на порцию · '+names[id]+'">'+(id===4?' шт.':' г')+'</label></div>').join('')+'</div>'+
 '<div data-preview aria-live="polite">'+previewNutrition()+'</div>';
}
function detail(){
 const i=active,p=config(),isFav=from==='favs',current=adapted?version:null;
 const ids=current?.ids||dishes[i][1],weights=current?.weights||amounts[i],m=current?.m||dishes[i][3];
 const {name,steps,originalSteps}=recipeText(i,ids),time=dishes[i][2];
 const row=evaluate(i,p,false,isFav);
 const other=current?.manual?differences({reasons:p.must.filter(x=>!ids.includes(x)).map(x=>'Без обязательного продукта · '+names[x])}):noticesForRecipe(row);

 const missing=p.picks.length?[...new Set([...ids.filter(x=>!p.picks.includes(x)).map(x=>names[x]),...needs[i].filter(x=>!p.base.includes(x)).map(x=>base[x])])]:[];
 const shopping=missing.length?'<p class="memo">'+(p.strict?'Не хватает':'Нужно докупить')+' · '+missing.join(', ')+'</p>':'';
 let adapt='';
 if(current){
  const swapped=ids.some((v,j)=>v!==dishes[i][1][j]);
  const diff=deviations(m,p);
  adapt=line('<b class="flag">'+(isFav||current.manual?'Моя версия':diff.length?'Ближайшие граммовки':'Подходит по КБЖУ')+'</b>',btn('adapt','Показать оригинал','sm'));
  if(!isFav&&nearest?.cost>0)adapt+='<div class="sub">Цель на порцию · '+p.macro.map((x,j)=>x===''?'':label[Math.floor(j/2)]+(j%2?' до ':' от ')+fmt(+x)+(j>1?' г':'')).filter(Boolean).join(' · ')+'</div>';
  if(diff.length)adapt+='<p class="memo">На порцию · '+diff.join(' · ')+'</p>';
  if(swapped)adapt+='<p class="sub">На фото исходное блюдо.</p>';
  if(current.manual&&isFav&&isChange(saved[i]))adapt+='<p class="sub">Изменения ещё не сохранены.</p>';
  if(!isFav&&!current.manual&&nearest?.cost>0)adapt+=swapped?btn('unswap','Отменить замену','edit'):swapPanel(p);
 }else if(version){
  adapt=btn('adapt',isFav||version!==nearest?'Вернуть мою версию':nearest.cost?'Показать ближайший вариант':'Адаптировать под меня','edit');
 }
 return line(back('back',isFav?'Сохранённое':from==='inspire'?'Вдохновиться':'Все рецепты'),'<span class="sub">'+time+' мин</span>')+
 '<div class="big"><div class="photo">'+meal(i,'mealCover')+'</div></div>'+title(name)+
 '<div class="sub">'+levels[tags[i][2]]+' сложность · КБЖУ по составу</div>'+counter(quantity)+totals(m,quantity)+other+adapt+shopping+line(group('Ингредиенты'),btn('adjust',icon('pencil')+'Изменить состав','sm'))+ids.map((k,j)=>'<div class="ingredient">'+food(k)+names[k]+'<b>'+Number((weights[j]*quantity).toFixed(6))+(k===4?' шт.':' г')+'</b></div>').join('')+
 '<div class="sub">Мясо, крупы и бобовые указаны в сыром весе. Дополнительное масло не учтено.'+(ids.includes(4)?' Одно яйцо — 50 г без скорлупы.':'')+'</div>'+(originalSteps?group('Приготовление оригинала')+'<p class="memo">Время и шаги относятся к исходному блюду. Для новых продуктов способ приготовления может отличаться.</p>':group('Приготовление'))+'<ol>'+steps.map(x=>'<li>'+x+'</li>').join('')+'</ol>'+
 (saved[i]?(confirmRemove?'<div class="conflict"><p>'+ (saved[i].alt?'Сохранённые граммовки и замены будут удалены.':'Рецепт исчезнет из раздела «Сохранённое».')+'</p>'+
 line(btn('cancelUnsave','Отмена','sm'),btn('unsave','Убрать рецепт','sm removeSaved'))+'</div>':
 btn('requestUnsave',icon('heart')+'Убрать из сохранённых','sm removeSaved')):'');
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
const productIds=()=>lookup(ingredientQuery);
function suggest(){
 const ids=productIds();
 phone.querySelector('[data-custom]').innerHTML=customLabel();
 phone.querySelector('[data-suggest]').innerHTML=ids.length?ids.map((i,n)=>btn('product'+i,
  food(i)+'<span><b>'+products[i]+'</b><small>'+foodformProducts[i].category+'</small></span>'+icon('plus'),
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
function isChange(item){
 if(!item)return false;
 if(item.q!==quantity)return true;
 if(from==='favs'&&!adapted)return false;
 if(!!item.alt!==adapted)return true;
 const prior=storedVersion(active);
 return adapted&&version.ids.some((id,j)=>prior.ids[j]!==id||prior.weights[j]!==version.weights[j]);
}
function snapshot(plan,q){
 return plan?{q,alt:true,weights:plan.weights,ids:plan.ids,manual:!!plan.manual}:{q,alt:false};
}
let feedbackMessage='',confirmRemove=false;
function paint(keep=false){
 const old=phone.querySelector('.pad')?.scrollTop||0;
 const book=['favs','own','editor'].includes(screen)||screen==='detail'&&from==='favs';
 const content=({adjust,categories:categoryMenu,home,results,inspire,detail,filters:settings,favs:ownBook,own:readOwn,editor})[screen]();
 const nav=['filters','editor','categories','adjust'].includes(screen)?'':'<div class="bottom">'+btn('home',icon('book')+'Рецепты',!book?'on':'')+btn('favs',icon('heart')+'Сохранённое',book?'on':'')+'</div>';
 const item=saved[active];
 const viewingOriginal=screen==='detail'&&from==='favs'&&!adapted&&item?.alt;
 const action=viewingOriginal?applyBtn('adapt','Вернуть мою версию'):screen==='adjust'?(changing<0?btn('applyManual','Применить изменения'+icon('check'),'cta'):''):screen==='home'?homeActions():screen==='filters'?applyBtn('apply','Применить'):
 screen==='favs'?btn('new',icon('plus')+'Добавить свой рецепт','addNew'):
 screen==='editor'?btn('commit',(photoBusy?'Загрузка фото…':edit<0?'Сохранить рецепт':'Сохранить изменения')+icon('check'),'cta',photoBusy?'disabled':''):
 screen==='detail'?(item&&!isChange(item)?btn('savedState','Рецепт сохранён'+icon('check'),'cta savedState','disabled'):
 applyBtn('save',item?'Сохранить изменения':adapted?'Сохранить мою версию':'Сохранить рецепт')):'';
 phone.innerHTML='<div class="pad" data-page="'+screen+'">'+content+'</div><div class="dock" aria-live="polite">'+(notice?'<div role="alert">'+notice+'</div>':feedbackMessage?'<div class="actionFeedback" role="status">'+feedbackMessage+'</div>':'')+action+'</div>'+nav;
 phone.querySelector('.pad').scrollTop=keep?old:0;
}
function commit(){
 if(photoBusy||!draft)return;
 if(phone.querySelector('[name=minutes]')?.validity?.badInput){notice='Введи общее время в целых минутах.';return}
 if(ingredientQuery.trim()){notice='Выбери продукт в подсказках или очисти строку поиска.';return}
 const r=clone(draft);
 r.name=r.name.trim();r.steps=r.steps.trim();
 if(!r.name&&!r.steps&&!r.lines.length&&!r.photo&&!r.legacy){notice='Добавь название, ингредиент или фото.';return}
 if(r.minutes!==''&&(!Number.isInteger(+r.minutes)||+r.minutes<1)){notice='Введи общее время в целых минутах.';return}
 if(r.lines.some(l=>!Number.isFinite(+l.g)||!(+l.g>0))){notice='Для каждого ингредиента нужен вес больше нуля.';return}
 if(r.lines.some(l=>l.id<0&&(!l.name.trim()||l.m.some(x=>!nonnegativeNumber(x))))){notice='Для своего продукта укажи название и все четыре значения КБЖУ.';return}
 if(edit<0)edit=mine.length;
 if(!r.name)r.name='Мой рецепт '+(edit+1);
 if(!r.uid)r.uid=Date.now();
 mine[edit]=r;quantity=r.q;draft=null;tab=1;libraryQuery='';persist();screen='own';feedbackMessage='Рецепт сохранён. Его можно открыть в «Сохранённом».';
}
function act(action){
 let a=action.replace(/[0-9]+$/,''),v=+action.slice(a.length),last=screen,scroll=phone.querySelector('.pad').scrollTop;
 notice='';feedbackMessage='';
 let focusLine=-1;
 if(!['requestUnsave','unsave'].includes(a))confirmRemove=false;
 if(['home','results','inspire','favs'].includes(a)){screen=a;if(a==='results')menuQuery=!selected.length?query.trim():'';query='';cat=0;if(a==='favs'&&last!=='own')tab=0}
 else if(a==='quick'){quick=toggle(quick,v);resetDeck()}
 else if(a==='resetIdeas'){quick=[];filters.inspire=defaults();resetDeck();persist()}
 else if(a==='clearMenu')menuQuery='';
 else if(a==='clearQuery')libraryQuery='';
 else if(a==='relax'){
  const p=config();p.must=p.must.filter(x=>x!==v);
  if(p===f)must=p.must;
  persist();
 }
 else if(a==='reset'){query='';cat=0;selected=[];must=[];filters.home=f=defaults()}
 else if(a==='categories'){offset=scroll;screen='categories'}
 else if(a==='closeCategories')screen='home';
 else if(a==='cat'){cat=v;screen='home'}
 else if(a==='pick'){selected=toggle(selected,v);must=must.filter(x=>selected.includes(x))}
 else if(a==='must')must=toggle(must,v);
 else if(['filters','time','macro'].includes(action)){filterQuery='';badMacroFields.clear();temp=clone(config());prev=screen;screen='filters'}
 else if(a==='clear'){filterQuery='';badMacroFields.clear();temp=defaults();if(prev==='home'||prev==='results'){temp.picks=selected;temp.must=must}}
 else if(a==='apply'&&screen==='filters'){
  if(badMacroFields.size||temp.macro.some(n=>n!==''&&!nonnegativeNumber(n)))notice='Введи неотрицательные числа для КБЖУ.';
  else if(temp.macro.some((n,i)=>n!==''&&(+n<0||i%2===1&&temp.macro[i-1]!==''&&+temp.macro[i-1]>+n)))notice='Проверь границы КБЖУ. Минимум не может быть больше максимума.';
  else{
   if(prev==='home'||prev==='results')filters.home=f=temp;
   else filters[prev]=temp;
   if(prev==='inspire')resetDeck();
   screen=prev;feedbackMessage='Фильтры применены.';
  }
 }
 else if(a==='cancel'){if(screen==='editor'){screen=edit<0?'favs':'own';photoJob++;photoBusy=false;draft=null}else screen=prev}
 else if(a==='high'){badMacroFields.delete(2);temp.macro[2]=temp.macro[2]==='30'?'':'30'}
 else if(a==='low'){badMacroFields.delete(1);temp.macro[1]=temp.macro[1]==='400'?'':'400'}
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
  nearest=from==='favs'?null:evaluate(v,config()).plan;
  choices=nearest?.cost>0?suggestions(v,config(),nearest):[];
  version=from==='favs'?storedVersion(v):nearest;
  adapted=from==='favs'?!!version:!!nearest?.cost;
  quantity=from==='favs'&&config().q===1?saved[v].q:config().q;
  screen='detail';
 }
 else if(a==='adjust'||a==='originalAmounts'){
  if(a==='adjust')detailScroll=scroll;
  const source=a==='adjust'&&adapted?version:null;
  changes={ids:(source?.ids||dishes[active][1]).slice(),weights:(source?.weights||amounts[active]).slice()};
  changing=-1;screen='adjust';
 }
 else if(a==='choosePart'){changing=v;swapText=''}
 else if(a==='stopManual')changing=-1;
 else if(a==='useProduct'){
  const old=changes.ids[changing],g=+changes.weights[changing]*(old===4?50:1);
  changes.ids[changing]=v;
  changes.weights[changing]=v===4?Math.max(1,Math.round(g/50)):g;
  changing=-1;
 }
 else if(a==='discardManual'){screen='detail';changes=null}
 else if(a==='applyManual'){
  const plan=manualPlan();
  if(!plan)notice='Проверь количество ингредиентов.';
  else{
   const original=plan.ids.every((id,j)=>id===dishes[active][1][j]&&plan.weights[j]===amounts[active][j]);
   const unchanged=adapted&&plan.ids.every((id,j)=>id===version.ids[j]&&plan.weights[j]===version.weights[j]);
   if(!unchanged){version=original?(from==='favs'?storedVersion(active):nearest):plan;adapted=!original}
   screen='detail';changes=null;feedbackMessage='Состав обновлён. Сохрани рецепт, чтобы оставить эту версию.';
  }
 }
 else if(a==='adapt')adapted=!adapted;
 else if(a==='swap'&&choices[v])version=choices[v];
 else if(a==='unswap')version=nearest;
 else if(a==='back')screen=from;
 else if(a==='like'||a==='save'){
  const i=a==='save'?active:v,item=saved[i],alt=a==='save'&&adapted,q=a==='save'?quantity:config().q;
  if(!item||a==='save'&&isChange(item)){
   const plan=a==='save'?(alt?version:from==='favs'?storedVersion(i):null):evaluate(i,config()).plan;
   saved[i]=snapshot(a==='like'&&!plan?.cost?null:plan,q);
  }
  else if(a==='like')delete saved[i];
  if(undo?.i===i)undo=null;
 }
 else if(a==='requestUnsave')confirmRemove=true;
 else if(a==='unsave'&&screen==='detail'&&saved[active]&&confirmRemove){
  confirmRemove=false;
  delete saved[active];
  if(undo?.i===active)undo=null;
  feedbackMessage='Рецепт убран из сохранённых.';
  if(from==='favs')screen='favs';
 }
 else if(a==='right'||a==='skip'){
  const current=deck()[pos];if(!current)return;
  const i=current.i;undo={pos,i,added:a==='right'&&!saved[i],kept:a==='right'&&!!saved[i]};pos++;
  if(undo.added)saved[i]=snapshot(current.plan?.cost?current.plan:null,filters.inspire.q);
  if(pos===deck().length&&a==='right')feedbackMessage=undo.added?'Рецепт добавлен в «Сохранённое».':'Рецепт уже в «Сохранённом».';
 }
 else if(a==='undo'&&undo){pos=undo.pos;if(undo.added)delete saved[undo.i];undo=null;feedbackMessage='Последний свайп отменён.'}
 else if(a==='restart'){pos=0;undo=null;round++}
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
 if(['pick','reset','must','apply','like','save','unsave','undo','right'].includes(a))persist();
 paint(screen===last&&!['reset','skip','right','undo','restart','relax','tab','quick','resetIdeas'].includes(a));
 const pad=phone.querySelector('.pad');
 if(a==='back'||a==='closeCategories')pad.scrollTop=offset;
 if(['cat','useProduct','choosePart','stopManual'].includes(a))pad.scrollTop=0;
 if(a==='choosePart')pad.querySelector('[data-manual-search]').focus({preventScroll:true});
 if(screen==='detail'&&last==='adjust')pad.scrollTop=detailScroll;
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
 if(el.hasAttribute('data-weight')){
  changes.weights[+el.dataset.weight]=el.value;
  phone.querySelector('[data-preview]').innerHTML=previewNutrition();
  if(notice){notice='';phone.querySelector('[role="alert"]')?.remove()}
 }
 else if(el.hasAttribute('data-manual-search')){swapText=el.value;phone.querySelector('[data-options]').innerHTML=manualChoices()}
 else if(el.hasAttribute('data-menu')){menuQuery=el.value;phone.querySelector('[data-menu-list]').innerHTML=menuList()}
 else if(el.hasAttribute('data-catalog')){filterQuery=el.value;phone.querySelector('[data-candidates]').innerHTML=filterChoices()}
 else if(el.hasAttribute('data-library')){libraryQuery=el.value;phone.querySelector('[data-results]').innerHTML=libraryList()}
 else if(el.hasAttribute('data-find')){ingredientQuery=el.value;highlight=-1;suggest()}
 else if(el.type==='search'){query=el.value;phone.querySelector('.grid').innerHTML=tiles()}
 else if(el.hasAttribute('data-n')){
  const index=+el.dataset.n;
  if(el.validity?.badInput)badMacroFields.add(index);
  else badMacroFields.delete(index);
  temp.macro[index]=el.value;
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
 if(el.hasAttribute('data-file'))setPhoto(el.files[0]);
});
let start,blocked=false,busy=false;
function throwCard(dir){
 if(busy)return;
 const node=phone.querySelector('.swipe');
 const advance=()=>{
  if(screen!=='inspire')return;
  const focused=node&&document.activeElement===node;
  act(dir);
  if(focused)phone.querySelector('.swipe, [data-act="restart"]')?.focus?.({preventScroll:true});
 };
 if(!node||!node.animate||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){advance();return}
 busy=true;
 const sign=dir==='right'?1:-1;
 const animation=node.animate([{transform:node.style.transform||'none'},{transform:'translateX('+(sign*115)+'%) rotate('+(sign*16)+'deg)',opacity:0}],{duration:210,easing:'ease-in',fill:'forwards'});
 animation.onfinish=()=>{busy=false;advance()};
 animation.oncancel=()=>{busy=false};
}
phone.addEventListener('pointerdown',e=>{
 blocked=false;
 const node=e.target.closest('.swipe');
 if(!busy&&!start&&node){start={id:e.pointerId,x:e.clientX,y:e.clientY,node};node.setPointerCapture?.(e.pointerId)}
});
phone.addEventListener('pointermove',e=>{
 if(!start||e.pointerId!==start.id)return;
 const d=e.clientX-start.x,n=start.node;
 if(Math.abs(e.clientY-start.y)>Math.max(10,Math.abs(d))){blocked=true;resetDrag();return}
 if(Math.abs(d)<6&&!n.style.transform)return;
 n.style.transform='translateX('+d*.67+'px) rotate('+d*.039+'deg)';
 n.style.setProperty('--pos',Math.min(1,Math.max(0,d/54)));
 n.style.setProperty('--neg',Math.min(1,Math.max(0,-d/54)));
});
function resetDrag(){if(start){start.node.style.transform='';start.node.style.setProperty('--pos',0);start.node.style.setProperty('--neg',0)}start=null}
phone.addEventListener('pointercancel',resetDrag);
phone.addEventListener('keydown',e=>{
 if(screen!=='inspire'||busy||!e.target.closest?.('.swipe')||!['ArrowLeft','ArrowRight'].includes(e.key))return;
 e.preventDefault();
 throwCard(e.key==='ArrowRight'?'right':'skip');
});
phone.addEventListener('pointerup',e=>{
 if(!start||e.pointerId!==start.id)return;
 const dx=e.clientX-start.x,dy=e.clientY-start.y;
 if(Math.abs(dx)>Math.max(44,Math.abs(dy))){blocked=true;start=null;throwCard(dx>0?'right':'skip')}
 else{blocked=Math.abs(dx)>10;resetDrag()}
});
phone.addEventListener('click',e=>{
 const b=e.target.closest('button[data-act]');
 if(!b||busy||blocked&&b.classList.contains('view')&&e.detail!==0)return;
 const a=b.dataset.act;
 if(e.detail>1&&['skip','right','undo','unsave','requestUnsave','like'].includes(a.replace(/[0-9]+$/,'')))return;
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
