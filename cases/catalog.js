const catalogGrid=document.querySelector('#catalogGrid');
const categoryButtons=[...document.querySelectorAll('[data-category]')];
function showCategory(category){
 const selected=category==='all'?cases:cases.filter(c=>c.tags.includes(category));
 categoryButtons.forEach(b=>{const active=b.dataset.category===category;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});
 catalogGrid.innerHTML=selected.map(c=>cardHtml(c,cases.indexOf(c),false)).join('');
 const n=selected.length;document.querySelector('#catalogCount').textContent=n+' '+(n===1?'кейс':n<5?'кейса':'кейсов');
 if(!reduceMotion)catalogGrid.querySelectorAll('.case-card').forEach((el,i)=>el.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:400,delay:i*35,easing:'ease-out',fill:'backwards'}));
}
categoryButtons.forEach(b=>b.addEventListener('click',()=>showCategory(b.dataset.category)));showCategory('all');
if(location.hash.startsWith('#case/'))openCase(location.hash.slice(6));
function updateCatalogNav(){document.querySelector('.nav').classList.toggle('scrolled',scrollY>30)}
addEventListener('scroll',updateCatalogNav,{passive:true});updateCatalogNav();
mediaMotion.addEventListener('change',e=>{reduceMotion=e.matches});
