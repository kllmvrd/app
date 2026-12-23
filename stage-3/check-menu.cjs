const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(path.join(__dirname,'../stage-2/foodform',f),'utf8');
for(const f of ['index.html','prototype.html'])assert.match(read(f),/products\.js[\s\S]*recipes\.js[\s\S]*prototype\.js/);
const src=['products.js','recipes.js','prototype.js'].map(read).join('\n');
const data=new Map();
function open(){
 const handlers={},phone={querySelector:()=>({remove(){},classList:{toggle(){}},setAttribute(){},querySelector:()=>({focus(){}})}),addEventListener(key,fn){handlers[key]=fn}};
 const root={querySelector:()=>phone,hasAttribute:()=>false};
 const document={getElementById:id=>id==='fh'?root:{innerHTML:'<svg></svg>'}};
 const window={addEventListener(){}};
 const localStorage={getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)};
 vm.runInNewContext(src.replace(/\}\)\(\);\s*$/,'window.app={act,manualPlan,dishes,how,amounts,fit,data100,rank,deck,meal,tags,filters,defaults,suggestions};})();'),{window,document,localStorage});
 return {...window.app,phone,handlers};
}
const {act,dishes,how,amounts,fit,data100,rank,deck,meal,tags,filters,defaults,suggestions,phone}=open();
assert.equal(dishes.length,66);
assert.equal(new Set(dishes.map(d=>d[0])).size,66);
const artwork=new Set();
for(const [i] of dishes.entries()){
 const url='../assets/meals/'+i+'.jpg';
 for(const context of ['', 'stagepic', 'mealCover']){
  const markup=meal(i,context);
  assert(markup.includes('src="'+url+'"'));
  assert(markup.includes('loading="'+(context?'eager':'lazy')+'"'));
 }
 const file=fs.readFileSync(path.join(__dirname,'../stage-2/foodform',url));
 assert.equal(file.readUInt16BE(0),0xffd8);
 let cursor=2;
 while(cursor<file.length-9&&![0xffc0,0xffc1,0xffc2].includes(file.readUInt16BE(cursor))){
  cursor+=2+file.readUInt16BE(cursor+2);
 }
 assert(cursor<file.length-9,'JPEG header '+url);
 const height=file.readUInt16BE(cursor+5),width=file.readUInt16BE(cursor+7);
 assert(width===height&&width>=600,'Small or non-square image '+url);
 artwork.add(require('node:crypto').createHash('sha256').update(file).digest('hex'));
}
assert.equal(artwork.size,dishes.length);
console.log('Verified distinct 600+ px photos for tiles, swipe cards and recipe details.');
const p=defaults();p.macro[1]='400';p.macro[2]='35';
function verify(ids,w,m){
 assert.equal(ids.length,w.length);
 assert(w.every(n=>n>0&&Number.isInteger(n)));
 for(let j=0;j<4;j++){
  const sum=ids.reduce((s,id,k)=>s+data100[id][j]*w[k]*(id===4?.5:.01),0);
  assert(Math.abs(sum-m[j])<1e-7);
 }
}
act('results');
for(const [i,[name,ids,time,m]] of dishes.entries()){
 assert(time>0&&how[i].length>=2&&tags[i][0].length);
 verify(ids,amounts[i],m);
 const plan=fit(i,p.macro);
 verify(ids,plan.weights,plan.m);
 for(const swap of suggestions(i,p,plan)){
  assert(swap.cost<plan.cost);
  verify(swap.ids,swap.weights,swap.m);
 }
 assert(phone.innerHTML.includes('data-act="view'+i+'"'));
 act('view'+i);
 assert(phone.innerHTML.includes(name)&&phone.innerHTML.includes(how[i][0]));
 act('back');
}
assert.equal(rank().length,66);
act('inspire');
const cards=deck();
assert.equal(new Set(cards.map(r=>r.i)).size,66);
for(const [n,r] of cards.entries()){
 assert(phone.innerHTML.includes('data-act="view'+r.i+'"'));
 act(n===65?'right':'skip');
}
assert(phone.innerHTML.includes('На сегодня всё'));
act('undo');assert(phone.innerHTML.includes('66 / 66'));assert.equal(rank('favs').length,0);
act('skip');act('restart');assert(phone.innerHTML.includes('1 / 66'));
act('results');act('view49');act('plus');act('save');
const again=open();again.act('favs');again.act('view49');
assert(again.phone.innerHTML.includes('Творожная запеканка с вишней'));
assert(again.phone.innerHTML.includes('Мука рисовая<b>40 г'));
filters.inspire.kind=[4];assert(deck().every(r=>tags[r.i][0].includes(4)));
console.log('66 dishes OK, desserts:',deck().length,'protein >=30:',dishes.filter(d=>d[3][1]>=30).length,'4 ingredients:',dishes.filter(d=>d[1].length===4).length);

const feed=open();
feed.act('inspire');
feed.act('quick0');
assert(feed.deck().length>0&&feed.deck().every(r=>r.t<=15));
feed.act('quick1');
assert(feed.deck().length>0&&feed.deck().every(r=>r.t<=15&&r.m[1]>=30));
feed.act('quick2');
assert.equal(feed.deck().length,0);
assert(feed.phone.innerHTML.includes('Подходящих рецептов нет')&&feed.phone.innerHTML.includes('Найдено с оговорками'));
feed.act('resetIdeas');
assert.equal(feed.deck().length,66);
feed.act('quick2');
assert.equal(feed.deck().length,9);
assert(feed.deck().every(r=>feed.tags[r.i][0].includes(4)));
assert.equal(feed.rank('home').length,66);
const first=feed.deck()[0].i;
feed.act('right');
assert(feed.rank('favs').some(r=>r.i===first));
feed.act('undo');
assert(!feed.rank('favs').some(r=>r.i===first));
feed.act('view'+first);feed.act('save');feed.act('back');
feed.act('right');feed.act('undo');
assert(feed.rank('favs').some(r=>r.i===first));
feed.act('skip');feed.act('undo');
assert(feed.phone.innerHTML.includes('1 / 9'));
console.log('Quick filters, empty results, independent home filters and undo for prior saves passed.');
const chicken=open();
chicken.act('inspire');chicken.act('quick3');
assert.equal(chicken.deck().length,21);
assert.equal(chicken.deck().filter(row=>row.ids.includes(16)).length,18);
chicken.act('quick2');
assert.equal(chicken.deck().length,0);
assert(chicken.phone.innerHTML.includes('Подходящих рецептов нет'));
assert(chicken.phone.innerHTML.includes('Найдено с оговорками'));
chicken.act('home');chicken.act('results');
const search=value=>chicken.handlers.input({target:{value,hasAttribute:k=>k==='data-menu'}});
search('курица');
assert.equal(chicken.rank('results').length,21);
search('курицей');
assert.equal(chicken.rank('results').length,21);
search('xyz');assert.equal(chicken.rank('results').length,0);
chicken.act('home');chicken.act('pick16');chicken.act('filters');chicken.act('strict1');chicken.act('apply');chicken.act('results');
const output=chicken.phone.innerHTML;
assert(output.includes('Подходящих рецептов нет')&&output.indexOf('Найдено с оговорками')>output.indexOf('Подходящих рецептов нет'));
assert(output.includes('Не хватает · '));
assert(chicken.rank('results').every(r=>r.ids.includes(16)));
console.log('Chicken search, deck, incompatible filters, strict mode and missing items OK');

data.clear();
const manual=open();
const weight=value=>manual.handlers.input({target:{value,dataset:{weight:'0'},hasAttribute:k=>k==='data-weight'}});
for(const a of ['results','view50','plus','adjust','choosePart0','useProduct18'])manual.act(a);
verify([18,135,0],[160,70,180],manual.manualPlan().m);
weight('0');manual.act('applyManual');
assert(manual.phone.innerHTML.includes('Проверь количество'));
weight('190');verify([18,135,0],[190,70,180],manual.manualPlan().m);
manual.act('discardManual');assert(manual.phone.innerHTML.includes('Куриная грудка<b>320 г'));
for(const a of ['adjust','choosePart0','useProduct18'])manual.act(a);
weight('190');manual.act('applyManual');manual.act('save');
const stored=open();
stored.act('favs');stored.act('view50');
assert(stored.phone.innerHTML.includes('Грудка индейки<b>380 г'));
verify([18,135,0],[190,70,180],stored.rank('favs')[0].m);
stored.act('adapt');assert(stored.phone.innerHTML.includes('Куриная грудка<b>320 г'));
stored.act('adapt');assert(stored.phone.innerHTML.includes('Грудка индейки<b>380 г'));
stored.act('adjust');stored.act('choosePart0');stored.act('useProduct4');
assert.equal(stored.manualPlan().weights[0],4);
stored.act('applyManual');stored.act('save');
assert.equal(open().rank('favs')[0].ids[0],4);
console.log('Manual nutrition, invalid weight, cancel, edit, save, reopen, original and whole eggs OK');

data.clear();
const refusal=open();
const field=(key,dataset,value,validity)=>refusal.handlers.input({
 target:{value,dataset,validity,hasAttribute:name=>name===key}
});
refusal.act('results');
assert.equal(refusal.rank('results').length,66);
refusal.act('filters');
field('data-n',{n:0},'500');
field('data-n',{n:1},'400');
refusal.act('apply');
assert(refusal.phone.innerHTML.includes('Минимум не может быть больше максимума'));
field('data-n',{n:0},'',{badInput:true});
refusal.act('level0');
refusal.act('apply');
assert(refusal.phone.innerHTML.includes('Введи неотрицательные числа'));
field('data-n',{n:0},'');
refusal.act('apply');
assert(refusal.phone.innerHTML.includes('Фильтры применены'));
assert(refusal.phone.innerHTML.includes('Фильтры · 2'));
refusal.act('view0');
refusal.act('save');
refusal.act('save');
assert.equal(refusal.rank('favs').length,1);
assert(refusal.phone.innerHTML.includes('Рецепт сохранён'));
refusal.act('requestUnsave');
assert.equal(refusal.rank('favs').length,1);
refusal.act('cancelUnsave');
assert.equal(refusal.rank('favs').length,1);
refusal.act('requestUnsave');
refusal.act('unsave');
assert.equal(refusal.rank('favs').length,0);
refusal.act('favs');
refusal.act('new');
refusal.act('commit');
assert(refusal.phone.innerHTML.includes('Добавь название, ингредиент или фото'));
refusal.act('cancel');
refusal.act('inspire');
const click=(act,detail)=>refusal.handlers.click({detail,target:{closest:()=>({dataset:{act}})}});
click('right',1);
click('right',2);
assert.equal(refusal.rank('favs').length,1);
click('undo',1);
click('undo',2);
assert.equal(refusal.rank('favs').length,0);
assert(refusal.phone.innerHTML.includes('Последний свайп отменён'));
console.log('Empty input, invalid goals, repeated save, explicit removal and double clicks passed.');
