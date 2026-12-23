(()=>{
 const root=document.getElementById('fh');
 const resize=()=>{
   const w=root.clientWidth;
   const two=w>=660;
   root.style.setProperty('--scale',Math.min(1,Math.max(0.45,(two?w-46:w-18)/(two?844:422))));
 };
 resize();
 new ResizeObserver(resize).observe(root);
 const toggles=root.querySelectorAll('.switch button');
 toggles.forEach((b,i)=>b.onclick=()=>{
   root.dataset.show=String(i);
   toggles.forEach((t,k)=>t.setAttribute('aria-pressed',String(i===k)));
   const pads=root.querySelectorAll('.pad');
   pads[i].scrollTop=Number(root.dataset.offset)||0;
 });
 root.addEventListener('scroll',ev=>{
   if(!ev.target.classList?.contains('pad'))return;
   const dy=ev.target.scrollTop;
   root.dataset.offset=String(dy);
   for(const box of root.querySelectorAll('.pad'))if(box!==ev.target&&box.clientHeight&&Math.abs(box.scrollTop-dy)>1)box.scrollTop=dy;
 },true);
})();
