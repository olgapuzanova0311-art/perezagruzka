(()=>{
 const belt=document.querySelector('#caseBelt'),track=document.querySelector('#beltTrack');
 if(!belt||!track||document.body.classList.contains('catalog-page'))return;
 const viewport=belt.closest('.belt-viewport')||belt;
 const group=track.querySelector('.belt-group');if(!group)return;
 const previous='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4m8-8-8 8 8 8"/></svg>';
 const next='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-8-8 8 8-8 8"/></svg>';
 const controls=document.createElement('div');controls.className='gallery-manual';controls.innerHTML='<span>ЛИСТАЙ САМ <small>Свайпом или кнопками</small></span><div><button type="button" aria-label="Предыдущие кейсы">'+previous+'</button><button type="button" aria-label="Следующие кейсы">'+next+'</button></div>';viewport.after(controls);
 let manual=false,offset=0,timer=0,gesture=null,suppress=false;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const duration=parseFloat(getComputedStyle(track).animationDuration)||100;
 const width=()=>group.getBoundingClientRect().width;
 function normalize(){const w=width();if(!w)return;while(offset>0)offset-=w;while(offset<=-w)offset+=w}
 function paint(){normalize();track.style.transform=`translate3d(${offset}px,0,0)`}
 function begin(){clearTimeout(timer);if(manual)return;const transform=getComputedStyle(track).transform;offset=transform==='none'?0:new DOMMatrixReadOnly(transform).m41;track.style.animation='none';manual=true;paint()}
 function resume(){if(!manual||gesture||belt.classList.contains('paused')||reduced)return;const phase=-offset/width();track.style.transform='';track.style.animation='';track.style.animationDelay=`-${phase*duration}s`;manual=false}
 function later(){clearTimeout(timer);timer=setTimeout(resume,5000)}
 function step(direction){if(reduced){viewport.scrollBy({left:direction*(group.querySelector('.case-card').offsetWidth+24),behavior:'smooth'});return}begin();offset-=direction*(group.querySelector('.case-card').offsetWidth+24);paint();later()}
 const buttons=controls.querySelectorAll('button');buttons[0].addEventListener('click',()=>step(-1));buttons[1].addEventListener('click',()=>step(1));
 viewport.style.touchAction='pan-y';
 viewport.addEventListener('pointerdown',e=>{if(e.button!==0||reduced)return;gesture={id:e.pointerId,x:e.clientX,y:e.clientY,started:false,last:e.clientX};clearTimeout(timer)});
 viewport.addEventListener('pointermove',e=>{if(!gesture||gesture.id!==e.pointerId)return;const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;if(!gesture.started){if(Math.abs(dy)>12&&Math.abs(dy)>Math.abs(dx)){gesture=null;later();return}if(Math.abs(dx)<8)return;begin();gesture.started=true;suppress=true;viewport.setPointerCapture(e.pointerId);viewport.classList.add('is-dragging')}offset+=e.clientX-gesture.last;gesture.last=e.clientX;paint()});
 function end(){if(!gesture)return;const moved=gesture.started;gesture=null;viewport.classList.remove('is-dragging');later();if(moved)setTimeout(()=>suppress=false,0)}
 viewport.addEventListener('pointerup',end);viewport.addEventListener('pointercancel',end);viewport.addEventListener('lostpointercapture',end);
 viewport.addEventListener('click',e=>{if(suppress){e.preventDefault();e.stopImmediatePropagation()}},true);
 document.querySelector('#pauseBelt')?.addEventListener('click',()=>{if(!belt.classList.contains('paused'))resume()});
 belt.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}});
})();
