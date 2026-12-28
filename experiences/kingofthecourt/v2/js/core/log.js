/* A running log of the last things that happened, for bug reports: screens
   shown, what was tapped, pop-up notes and errors. Kept in its own slot so it
   survives a refresh when the game freezes. It never leaves the phone unless
   the player sends or downloads a report (ui/bug-report.js). */
const LOGKEY='chi1885v2log',LOG_MAX=60000;   // characters kept; a report uses the last 50,000
let LOG=[];try{LOG=JSON.parse(localStorage.getItem(LOGKEY))||[]}catch(e){}
function logEvent(kind,text){
  try{
    const x=String(text).trim().replace(/\s*\n\s*/g,' | ').replace(/\s+/g,' ').slice(0,2000);if(!x)return;
    const at=typeof S!=='undefined'&&S?`${today().name} ${BL[S.blk]}, ${today().seasonName} ${year()} · ${fmt(S.money)}, health ${Math.round(S.health)}`:'';
    const last=LOG[LOG.length-1];
    if(last&&last.k===kind&&last.x===x&&last.at===at)last.n=(last.n||1)+1;
    else LOG.push({at,k:kind,x});
    let n=0,i=LOG.length;while(i>0&&(n+=LOG[i-1].x.length+12)<=LOG_MAX)i--;
    if(i)LOG=LOG.slice(i);localStorage.setItem(LOGKEY,JSON.stringify(LOG));
  }catch(e){}
}
/* The title screen isn't part of the story. */
function logScreen(){const o=$('#ovc');if(!o.querySelector('.title-page'))logEvent('Screen',o.innerText)}
document.addEventListener('click',e=>{
  const b=e.target.closest&&e.target.closest('button,.map-place');
  if(b&&!b.closest('.telegraph-keys,#bugov,.bug-button'))logEvent('Tapped',b.innerText||b.getAttribute('aria-label')||b.textContent);
},true);
window.addEventListener('error',e=>logEvent('ERROR',`${e.message} (${String(e.filename).split('/').pop()}:${e.lineno})`));
window.addEventListener('unhandledrejection',e=>logEvent('ERROR',e.reason));
