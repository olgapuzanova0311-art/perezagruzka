const video=document.querySelector('#robotVideo');
const control=document.querySelector('#robotVideoControl');
if(video&&control){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');let pausedByUser=reduced.matches;let inView=true;
 const label=()=>{control.innerHTML=video.paused?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 5 11 7-11 7Z" fill="currentColor"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>';control.setAttribute('aria-label',video.paused?'Включить анимацию робота':'Приостановить анимацию робота')};
 const sync=()=>{if(pausedByUser||!inView||document.hidden)video.pause();else video.play().catch(label)};
 control.addEventListener('click',()=>{pausedByUser=!video.paused;sync();if(!pausedByUser)video.play().catch(label)});
 video.addEventListener('play',label);video.addEventListener('pause',label);video.addEventListener('loadeddata',()=>{video.closest('.clarity-robot').classList.add('robot-video-ready');sync()});
 new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;sync()},{rootMargin:'100px'}).observe(video);
 document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',()=>{pausedByUser=reduced.matches;sync()});
 if(reduced.matches)video.pause();label();
}
