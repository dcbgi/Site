/* A running log of the last things that happened, for bug reports: screens
   shown, what was tapped, pop-up notes and errors. Kept in its own slot so it
   survives a refresh when the game freezes. It never leaves the phone unless
   the player downloads or sends a report (ui/bug-report.js). */
const LOGKEY='chi1885v2log',LOG_MAX=150;
let LOG=[];try{LOG=JSON.parse(localStorage.getItem(LOGKEY))||[]}catch(e){}
function logEvent(kind,text){
  try{
    const x=String(text).replace(/\s+/g,' ').trim().slice(0,400);if(!x)return;
    const at=typeof S!=='undefined'&&S?`${WD[wd()]} ${BL[S.blk]}, ${SEAS[season()]} ${year()}`:'';
    const last=LOG[LOG.length-1];
    if(last&&last.k===kind&&last.x===x&&last.at===at)last.n=(last.n||1)+1;
    else LOG.push({at,k:kind,x});
    LOG=LOG.slice(-LOG_MAX);localStorage.setItem(LOGKEY,JSON.stringify(LOG));
  }catch(e){}
}
/* The title and report screens aren't part of the story. */
function logScreen(){const o=$('#ovc');if(!o.querySelector('.title,.bug'))logEvent('Screen',o.innerText)}
document.addEventListener('click',e=>{
  const b=e.target.closest&&e.target.closest('button,.bld');
  if(b&&!b.closest('.keys,.bug'))logEvent('Tapped',b.innerText||b.getAttribute('aria-label')||b.textContent);
},true);
window.addEventListener('error',e=>logEvent('ERROR',`${e.message} (${String(e.filename).split('/').pop()}:${e.lineno})`));
window.addEventListener('unhandledrejection',e=>logEvent('ERROR',e.reason));
