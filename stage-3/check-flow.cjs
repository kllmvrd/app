// Run with node stage-3/check-flow.cjs. Tests prototype event handlers without a browser.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const catalog=fs.readFileSync(path.join(__dirname,'../stage-2/foodform/products.js'),'utf8');
const src = catalog+fs.readFileSync(path.join(__dirname,'../stage-2/foodform/recipes.js'),'utf8')+'\n'+fs.readFileSync(path.join(__dirname,'../stage-2/foodform/prototype.js'),'utf8');
const storage = new Map();
function openApp(){
  const handlers = {};
  const field = {focus(){},select(){},closest:()=>({offsetTop:0}),classList:{toggle(){}},setAttribute(){}};
  const phone = {addEventListener:(k,fn)=>handlers[k]=fn,querySelector:()=>field};
  const root = {querySelector:()=>phone,hasAttribute:()=>false};
  const document = {getElementById:id=>id==='fh'?root:{innerHTML:'<svg></svg>'}};
  const localStorage = {getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)};
  vm.runInNewContext(src,{window:{addEventListener(){}},document,localStorage});
  return {
    see(text){assert(phone.innerHTML.includes(text),'Missing '+text)},
    tap(act){
      this.see('data-act="'+act+'"');
      handlers.click({target:{closest:()=>({dataset:{act}})}});
    },
    goal(n,value){
      this.see('data-n="'+n+'"');
      handlers.input({target:{hasAttribute:k=>k==='data-n',dataset:{n},value:String(value)}});
    },
    weights(){
      return ['Томаты','Руккола','Лосось'].map(name=>{
        const text=phone.innerHTML.split(name+'<b>')[1];
        assert(text,'Missing weight for '+name);
        return parseFloat(text.replace(',','.'));
      });
    },
    values(){
      const panel=phone.innerHTML.split('class="stats">')[1].split('</div>')[0];
      return [...panel.matchAll(/<b>([^<]+)<[/]b>/g)].map(x=>parseFloat(x[1].replace(',','.')));
    }
  };
}
const app=openApp();
for(const action of ['pick0','pick2','pick5','must5','filters','strict1','time2']) app.tap(action);
app.goal(1,450);
app.goal(2,40);
for(const action of ['apply','results','view0','adapt']) app.tap(action);
app.see('Приготовление');
const [calories,protein]=app.values();
const grams=app.weights();
const productRows=fs.readFileSync(path.join(__dirname,'products.md'),'utf8')
  .split(String.fromCharCode(10)).filter(s=>s.startsWith('| ')&&s.includes('food-details/')).map(s=>s.split('|').slice(3,7).map(x=>Number(x.trim().replace(',','.'))));
assert.equal(productRows.length,200);
const expected=[0,1].map(j=>[0,2,5].reduce((s,id,i)=>s+productRows[id][j]*grams[i]/100,0));
console.log('Displayed vs ingredient total', [calories,protein],expected);
app.tap('plus');
assert.deepEqual(app.values().slice(0,2),expected.map(x=>+((2*x).toFixed(1))));
app.tap('save');
const again=openApp();
again.tap('favs');
again.tap('view0');
assert.deepEqual(again.values(),app.values());
console.log('Selection, adaptation UI, scaling and reopening passed.');
if(Math.abs(expected[0]-calories)>0.5||Math.abs(expected[1]-protein)>0.05||expected[0]>450||expected[1]<40){
 console.error('Mismatch with listed ingredients or protein goal.');
 process.exitCode=1;
}

// Impossible with salmon, achievable with cod. Check explicit choice and actual persistence.
storage.clear();
const test=openApp();
for(const action of ['pick0','pick2','pick5','filters'])test.tap(action);
test.see('data-act="strict1" aria-pressed="false">Только из того, что есть');
test.goal(1,300);test.goal(2,40);
for(const action of ['apply','results','view0'])test.tap(action);
test.see('Ближайшие граммовки');
test.see('Не хватает');
test.see('Лосось → Треска');
const nearestValues=test.values();
test.tap('swap0');
test.see('Треска с томатами и рукколой');
test.see('Подходит по КБЖУ');
assert(test.values()[0]<=300&&test.values()[1]>=40);
console.log('Nearest and confirmed substitution',nearestValues,test.values());
test.tap('unswap');
assert.deepEqual(test.values(),nearestValues);
test.tap('swap0');test.tap('plus');test.tap('save');
const reopened=openApp();
reopened.tap('favs');reopened.tap('view0');
reopened.see('Треска с томатами и рукколой');
assert.deepEqual(reopened.values(),test.values());
reopened.tap('adapt');reopened.see('Лосось с томатами и рукколой');
reopened.tap('adapt');assert.deepEqual(reopened.values(),test.values());
for(const protect of ['must5','strict1']){
 storage.clear();
 const app=openApp();
 for(const a of ['pick0','pick2','pick5'])app.tap(a);
 if(protect==='must5')app.tap(protect);
 app.tap('filters');
 if(protect==='strict1')app.tap(protect);
 app.goal(1,300);app.goal(2,40);
 for(const a of ['apply','results','view0'])app.tap(a);
 app.see('Среди доступных замен нет варианта ближе');
}
console.log('Swap, undo, portions, original, saved version and product constraints passed.');
