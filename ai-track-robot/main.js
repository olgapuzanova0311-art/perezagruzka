const $=s=>document.querySelector(s);
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const examples=[
 {
  "kind": "ИДЕИ И СЦЕНАРИИ",
  "title": "Контент-завод",
  "description": "Идеи, сценарии, проверка, монтаж и публикация — весь процесс подготовки контента на одном экране",
  "image": "content-factory",
  "alt": "Контент-завод: этапы подготовки и публикации",
  "url": "../ai-track/assets/content-factory.webp"
 },
 {
  "kind": "КОМАНДА ПОМОЩНИКОВ",
  "title": "ИИ-офис",
  "description": "Помощники для маркетинга, продаж, контента и аналитики — у каждого своя роль и задачи",
  "image": "ai-office",
  "alt": "ИИ-офис с отделами и помощниками",
  "url": "../ai-track/assets/ai-office.webp"
 },
 {
  "kind": "СТРАНИЦА ДЛЯ ЗАПУСКА",
  "title": "Сайт «Перезагрузка»",
  "description": "Страница наставничества Александра — истории участников, результаты и каталог кейсов",
  "image": "site-real",
  "alt": "Сайт Перезагрузка с историями участников",
  "url": "../cases/index.html"
 },
 {
  "kind": "ЗВОНКИ И ЗАЯВКИ",
  "title": "CallOS — контроль звонков и заявок",
  "description": "Звонки, заявки, стоимость привлечения клиента и задачи для менеджеров — пример с учебными цифрами",
  "image": "services-dashboard",
  "alt": "CallOS: звонки, заявки и показатели продаж",
  "url": "https://claude.ai/artifact/Nwrp5aKoFNGgxNRTBVZnxQ"
 },
 {
  "kind": "КЛИЕНТЫ И ФИНАНСЫ",
  "title": "BalanceOS — клиенты и команда",
  "description": "Клиенты, тарифы, часы работы, маржа и задолженности — пример учёта с учебными цифрами",
  "image": "client-table",
  "alt": "BalanceOS: таблица клиентов и финансов",
  "url": "https://claude.ai/artifact/TYzba9VQ713h92BCc4Pui9#analytics"
 }
];
function setExample(i){const ex=examples[i];if(!ex)return;document.querySelectorAll('[data-example]').forEach((b,j)=>{b.classList.toggle('active',i===j);b.setAttribute('aria-selected',i===j?'true':'false');b.tabIndex=i===j?0:-1});$('#examplePanel').setAttribute('aria-labelledby','exampleTab'+i);$('#exampleKind').textContent=ex.kind;$('#exampleTitle').textContent=ex.title;$('#exampleDescription').textContent=ex.description;$('#exampleLink').href=ex.url;$('#exampleLink').innerHTML='Открыть проект <span><svg class="ui-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg></span>';$('#exampleStage').innerHTML=`<button class="screenshot-button" data-zoom="${ex.image}" aria-label="Увеличить ${ex.alt}"><img src="../ai-track/assets/${ex.image}.webp?v=real3" alt="${ex.alt}" loading="lazy"><span class="screenshot-zoom">Увеличить <svg class="ui-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg></span></button>`;if(!reduced)$('#exampleStage').animate([{opacity:.25,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:350,easing:'ease-out'})}
document.querySelectorAll('[data-example]').forEach(b=>b.addEventListener('click',()=>setExample(Number(b.dataset.example))));setExample(0);
$('.example-tabs').addEventListener('keydown',e=>{const b=e.target.closest('[data-example]');if(!b)return;let n=Number(b.dataset.example);if(e.key==='ArrowRight')n=(n+1)%examples.length;else if(e.key==='ArrowLeft')n=(n+examples.length-1)%examples.length;else return;e.preventDefault();setExample(n);$('#exampleTab'+n).focus()});
let priorFocus=null;document.addEventListener('click',e=>{const b=e.target.closest('[data-zoom]');if(!b)return;priorFocus=b;const ex=examples.find(x=>x.image===b.dataset.zoom);$('#largeImage').src=`../ai-track/assets/${ex.image}.webp?v=real3`;$('#largeImage').alt=ex.alt;$('#fullImageLink').href=`../ai-track/assets/${ex.image}.webp?v=real3`;$('#imageDialog').showModal();document.body.classList.add('dialog-open')});function closeImage(){if($('#imageDialog').open)$('#imageDialog').close();document.body.classList.remove('dialog-open');priorFocus?.focus({preventScroll:true})}$('.image-close').addEventListener('click',closeImage);$('#imageDialog').addEventListener('cancel',e=>{e.preventDefault();closeImage()});$('#imageDialog').addEventListener('click',e=>{if(e.target===$('#imageDialog'))closeImage()});
const pipelineNodes=[...document.querySelectorAll('.pipeline-step')];
const pipelineLogs=['Координатор получает цель и распределяет задачи','Аналитик выделяет главное и формирует направление','Создатель готовит первый вариант материала','Редактор проверяет результат и вносит корректировки','Менеджер собирает результат и предлагает следующий шаг'];
let pipelineTimer=null,pipelineVisible=false;
function showPipelineStep(index){pipelineNodes.forEach((node,i)=>{node.classList.toggle('active',i===index);node.classList.toggle('done',i<index);node.querySelector('.node-status').textContent=i<index?'Готово':i===index?'В работе':'Ожидает'});$('#pipeline').style.setProperty('--pipeline-progress',String(Math.min(index+1,5)/5));$('#pipelineLog').textContent=index<5?pipelineLogs[index]:'Готово — проверь результат и используй его в работе';}
function runPipeline(){clearTimeout(pipelineTimer);if(reduced){showPipelineStep(5);return}let step=0;showPipelineStep(step);const next=()=>{if(!pipelineVisible)return;step++;showPipelineStep(step);if(step<5)pipelineTimer=setTimeout(next,1400)};pipelineTimer=setTimeout(next,1400)}
new IntersectionObserver(([entry])=>{const visible=entry.isIntersecting&&entry.intersectionRatio>=.08;if(visible&&!pipelineVisible){pipelineVisible=true;runPipeline()}else if(!visible){pipelineVisible=false;clearTimeout(pipelineTimer)}},{threshold:[0,.08]}).observe($('.pipeline-shell'));
const weeks=[
 {
  "title": "Сайт за вечер",
  "description": "Создаёшь страницу для продукта, услуги или запуска и учишься менять тексты и дизайн",
  "tasks": [
   "Выбрать цель страницы — заявка, запись или продажа",
   "Собрать структуру, тексты и дизайн с ИИ",
   "Внести правки и подготовить страницу к публикации"
  ],
  "result": "Страница для своего продукта и навык самостоятельных правок",
  "visual": "web"
 },
 {
  "title": "Таблицы и дашборды",
  "description": "Собираешь данные о клиентах, заказах и деньгах в таблицу или наглядный экран с показателями",
  "tasks": [
   "Собрать нужные данные бизнеса",
   "Привести таблицы и клиентскую базу в порядок",
   "Выбрать показатели и собрать дашборд"
  ],
  "result": "Таблица или дашборд с показателями твоего бизнеса",
  "visual": "data"
 },
 {
  "title": "ИИ-агенты и продажи",
  "description": "Выбираешь повторяющуюся задачу в продажах и разбираешь, как поручить её ИИ-помощнику",
  "tasks": [
   "Выбрать одну задачу для помощника",
   "Подготовить ответы, материалы и правила работы",
   "Собрать и проверить сценарий общения"
  ],
  "result": "Первый сценарий ИИ-помощника для работы с клиентами",
  "visual": "agents"
 },
 {
  "title": "Маркетинг и контент-завод",
  "description": "Выстраиваешь понятный порядок подготовки контента — от идеи до публикации",
  "tasks": [
   "Выбрать темы и задачи продвижения",
   "Подготовить идеи и сценарии с ИИ",
   "Собрать повторяемый процесс выпуска контента"
  ],
  "result": "План работы с контентом и материалы для первых публикаций",
  "visual": "factory"
 },
 {
  "title": "Фото и видео",
  "description": "Создаёшь визуальные материалы для своего продукта и продвижения",
  "tasks": [
   "Подобрать стиль для своего продукта",
   "Создать фотографии с помощью ИИ",
   "Подготовить видео для публикаций"
  ],
  "result": "Фото и видео для задач своего бизнеса",
  "visual": "visual"
 },
 {
  "title": "ИИ-директор и итоговый проект",
  "description": "Собираешь управленческие задачи для ИИ и подводишь итоги своей работы на треке",
  "tasks": [
   "Выбрать показатели и задачи для контроля",
   "Объединить данные и помощь ИИ в управлении",
   "Представить свой проект и наметить следующие шаги"
  ],
  "result": "Свой проект и план его дальнейшего развития",
  "visual": "system"
 }
];
$('.week-nav').innerHTML=weeks.map((w,i)=>`<button role="tab" id="weekTab${i}" data-week="${i}" aria-selected="${i===0}" aria-controls="weekPanel" tabindex="${i===0?0:-1}" class="${i===0?'active':''}"><span>НЕДЕЛЯ</span><strong>0${i+1}</strong><i></i></button>`).join('');
const weekPreview=(image,label)=>`<button class="week-real-preview screenshot-button" data-zoom="${image}" aria-label="Увеличить ${label}"><img src="../ai-track/assets/${image}.webp?v=real3" alt="${label}" loading="lazy"><span class="screenshot-zoom">Рассмотреть пример</span></button>`;
const visuals={web:weekPreview('site-real','Сайт Перезагрузка'),data:weekPreview('client-table','Таблица клиентов BalanceOS'),agents:weekPreview('services-dashboard','Пульт голосового ИИ-агента CallOS'),factory:weekPreview('content-factory','Контент-завод'),visual:'<div class="week-visual-art"><div></div><span>ФОТО И ВИДЕО</span><strong>КОНТЕНТ ДЛЯ<br>ТВОЕГО ПРОДУКТА</strong></div>',system:weekPreview('ai-office','ИИ-офис')};
function setWeek(i,animate=true){const w=weeks[i];document.querySelectorAll('[data-week]').forEach((b,j)=>{b.classList.toggle('active',i===j);b.setAttribute('aria-selected',i===j?'true':'false');b.tabIndex=i===j?0:-1});$('#weekPanel').setAttribute('aria-labelledby','weekTab'+i);$('#weekLabel').textContent=`НЕДЕЛЯ 0${i+1} / 06`;$('#weekTitle').textContent=w.title;$('#weekDescription').textContent=w.description;$('#weekTasks').innerHTML=w.tasks.map(t=>`<li><span><svg class="ui-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg></span>${t}</li>`).join('');$('#weekResult').textContent=w.result;$('#weekVisual').innerHTML=visuals[w.visual];if(animate&&!reduced){$('.week-panel-copy').animate([{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:450,easing:'cubic-bezier(.2,.7,.2,1)'});$('#weekVisual').animate([{opacity:0,transform:'scale(.94)'},{opacity:1,transform:'scale(1)'}],{duration:550,easing:'cubic-bezier(.2,.7,.2,1)'})}}
document.querySelectorAll('[data-week]').forEach(b=>b.addEventListener('click',()=>setWeek(Number(b.dataset.week))));$('.week-nav').addEventListener('keydown',e=>{const b=e.target.closest('[data-week]');if(!b)return;let i=Number(b.dataset.week);if(e.key==='ArrowRight')i=(i+1)%6;else if(e.key==='ArrowLeft')i=(i+5)%6;else if(e.key==='Home')i=0;else if(e.key==='End')i=5;else return;e.preventDefault();setWeek(i);$('#weekTab'+i).focus()});setWeek(0,false);
const niches=[['Услуги','Звонки, заявки и продажи','https://claude.ai/artifact/Nwrp5aKoFNGgxNRTBVZnxQ'],['Бухгалтерия','Клиенты, тарифы и учёт','https://claude.ai/artifact/TYzba9VQ713h92BCc4Pui9'],['Консалтинг','Проекты, планы и результаты','https://claude.ai/artifact/Ao3bUj13AAJVBtQoUMbHpx'],['Маркетплейсы','Бренд, товары и направления','https://brandos-production-cd7b.up.railway.app/#/home'],['Производство','Этапы производства и задачи','https://claude.ai/artifact/G5NCcDMXfYZk3jaBJLzQEJ']];
const nichePreviews=['../ai-track/assets/services-dashboard.webp','../ai-track/assets/client-table.webp','./assets/niche-consulting.webp',null,'./assets/niche-production.webp'];
$('#nicheGrid').innerHTML=niches.map(([name,sub,url],i)=>{const preview=nichePreviews[i]?`<img src="${nichePreviews[i]}" alt="Реальный пример для ниши ${name}" loading="lazy">`:`<div class="niche-cover"><span>МАРКЕТПЛЕЙСЫ</span><strong>BrandOS</strong><p>Личный кабинет проекта</p><small>Открывается после входа</small></div>`;return `<a class="niche-card" href="${url}" target="_blank" rel="noopener" aria-label="Открыть пример — ${name}"><div class="niche-preview">${preview}<span class="niche-number">0${i+1}</span></div><div class="niche-copy"><h3>${name}</h3><p>${sub}</p><span class="niche-open">Открыть пример <svg class="ui-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg></span></div></a>`}).join('');
function calculateScenario({hours,share,rate,cost,weeks,orders,profit}){const clamp=(v,a,b)=>Math.min(b,Math.max(a,Number.isFinite(Number(v))?Number(v):a));hours=clamp(hours,1,80);share=clamp(share,0,90)/100;rate=clamp(rate,0,1000000);cost=clamp(cost,0,1000000);weeks=clamp(weeks,1,5);orders=clamp(orders,0,10000);profit=clamp(profit,0,10000000);const saved=hours*share*weeks;return{saved,resource:saved*rate-cost,income:orders*profit,hours,share}}
const money=v=>new Intl.NumberFormat('ru-RU',{maximumFractionDigits:0}).format(v)+' ₽';const number=v=>new Intl.NumberFormat('ru-RU',{maximumFractionDigits:1}).format(v);
function calculate(){const result=calculateScenario({hours:$('#hours').value,share:$('#automation').value,rate:$('#hourRate').value,cost:$('#subscription').value,weeks:$('#weeksPerMonth').value,orders:$('#extraOrders').value,profit:$('#orderProfit').value});$('#hoursDisplay').textContent=number(result.hours)+' ч';$('#automationDisplay').textContent=Math.round(result.share*100)+'%';$('#savedHours').textContent=number(result.saved);$('#resourceValue').textContent=money(result.resource);$('#potentialIncome').textContent=money(result.income);$('#timeBar').style.width=(result.share*100)+'%';$('#hours').style.setProperty('--range-fill',((result.hours-1)/79*100)+'%');$('#automation').style.setProperty('--range-fill',(result.share/.9*100)+'%')}
$('#calculatorForm').addEventListener('input',calculate);$('#extraOrders').addEventListener('input',calculate);$('#orderProfit').addEventListener('input',calculate);$('#calculatorForm').addEventListener('reset',()=>requestAnimationFrame(calculate));calculate();
document.querySelectorAll('.faq-list details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)document.querySelectorAll('.faq-list details').forEach(o=>{if(o!==d)o.open=false})}));
const reveals=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('revealed');reveals.unobserve(e.target)}}),{threshold:.1});document.querySelectorAll('.reveal').forEach(e=>reveals.observe(e));requestAnimationFrame(()=>document.body.classList.add('ready'));
let scrollTick=false;function updateScroll(){const max=document.documentElement.scrollHeight-innerHeight;$('.scroll-progress').style.transform=`scaleX(${max?scrollY/max:0})`;$('.nav').classList.toggle('scrolled',scrollY>40);scrollTick=false}addEventListener('scroll',()=>{if(!scrollTick){requestAnimationFrame(updateScroll);scrollTick=true}},{passive:true});updateScroll();
if(!reduced&&matchMedia('(pointer:fine)').matches){document.querySelectorAll('.outcome-card,.niche-card,.calculator-results').forEach(card=>{card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect();card.style.setProperty('--mx',`${e.clientX-r.left}px`);card.style.setProperty('--my',`${e.clientY-r.top}px`)},{passive:true})})}

const heroProductLabels={0:['Контент-завод','От идеи до публикации — весь конвейер на экране'],2:['Сайт «Перезагрузка»','Счётчики, кейсы и интерактивный каталог'],3:['ИИ-дашборд','Звонки, лиды и решения — в одном интерфейсе'],4:['Умная таблица','Клиенты, тарифы, маржа и статусы на одном экране']};
document.querySelectorAll('[data-product]').forEach(button=>button.addEventListener('click',()=>{const i=Number(button.dataset.product),ex=examples[i],labels=heroProductLabels[i],screen=$('#heroScreenshot');document.querySelectorAll('[data-product]').forEach(b=>{const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});screen.dataset.zoom=ex.image;screen.setAttribute('aria-label','Увеличить '+ex.alt);screen.querySelector('img').src='../ai-track/assets/'+ex.image+'.webp?v=real3';screen.querySelector('img').alt=ex.alt;$('#heroProductName').textContent=labels[0];$('#heroProductDescription').textContent=labels[1];if(!reduced)screen.animate([{opacity:.4,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:280,easing:'ease-out'})}));
