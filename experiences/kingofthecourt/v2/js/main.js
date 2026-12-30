/* ---------- boot ---------- */
$('#obt').onclick=()=>{const b=$('#obt'),v=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',v);try{localStorage.setItem('chi1885ob',v?'1':'')}catch(e){}if(S)render()};
try{if(localStorage.getItem('chi1885ob'))$('#obt').setAttribute('aria-pressed','true')}catch(e){}
/* Menu: save, then the title screen. Continue picks the life back up. */
$('#bMenu').onclick=()=>{if(!ovOpen&&S&&!S.over){save();title()}};
$('#bBug').onclick=bugReport;
$('#bNote').onclick=()=>{if(!ovOpen&&S)notebook()};
$('#bWait').onclick=()=>{if(!ovOpen&&S&&!S.over){if(S.blk===3){toast('It is late. Go home and sleep.');return}advance(1);render()}};
$('#bUndo').onclick=undo;
$('#bHome').onclick=()=>{if(!ovOpen&&S&&!S.over)openHome()};
buildMap();
/* Saves from before it mattered who you'd been out with last: count the outings running that we can
   be sure of. (Before ownWaits, which changes the day of the last one.) */
const countRow=s=>{if(s.counted)return;s.counted=1;const all=Object.values(s.women),latest=Math.max(...all.map(w=>w.last)),now=all.filter(w=>w.dates>0&&w.last===latest);
  for(const w of all){w.row=0;w.serious=!!w.invited}
  if(now.length===1){const [w]=now;w.row=all.every(o=>o===w||!o.dates)?w.dates:1;if(w.row>=TUNING.courtship.seriousAfter&&!w.gone&&!w.apart)w.serious=true}};
/* Saves from when every woman waited the same time: nobody leaves without a week's chance. */
const ownWaits=s=>{if(s.ownWaits)return;s.ownWaits=1;for(const id in s.women){const w=s.women[id];w.last=Math.max(w.last,s.day-TRAITS[id].waits+7)}};
/* Saves from when gambling alone could become a habit: nobody was keeping count of the trading, so it's gone. */
const keepTradeDays=s=>{if(s.tradeDays)return;s.tradeDays=s.lastTrade==null?[]:[s.lastTrade];delete s.lastTrade;if(s.hook)s.hook.gam=false;s.gamFrom=s.gamN;s.gamPast=0};
const fix=s=>{if(s){countRow(s);ownWaits(s);keepTradeDays(s);if(s.food==null)s.food=3;if(s.bank==null)s.bank=0;if(!s.visited)s.visited={};if(!s.hired){s.hired={};for(const j in s.jobs||{})if(j!=='trade')s.hired[j]=1}if(!s.ban)s.ban={};if(s.rentDue==null)s.rentDue=0;if(s.boardNext!=null){if(s.boardNext!==s.board)s.moving={home:'boarding',board:s.boardNext};delete s.boardNext}for(const k of ['checks','checkNo','word','left'])if(!s[k])s[k]={};if(!s.open)s.open={dock:s.day+3};if(!s.miss)s.miss={};if(!s.worked)s.worked={};if(!s.hiredOn)s.hiredOn={};if(s.clothes==null)s.clothes=0;if(s.health==null)s.health=100;for(const k in s.women||{})if(s.women[k].met)s.women[k].named=true;if(!s.roster)s.roster=[...FIRST_WOMEN];for(const k of ALLW)if(!s.women[k])s.women[k]=W();for(const k of ALLW){const w=s.women[k];if(w.gone===true&&(w.notes||[]).some(n=>n.k==='refused'))w.gone='refused'}if(!s.dinners){for(const k of ALLW){const w=s.women[k];if(w.gone==='refused')Object.assign(w,{gone:false,last:s.day,notes:w.notes.filter(n=>n.k!=='refused')})}s.dinners=true}if(s.dates)s.dates=s.dates.filter(d=>!s.women[d.who].gone);if(s.coal==null)s.coal=0;if(s.clean==null)s.clean=100;if(s.board==null)s.board=false;if(!s.owed)s.owed={};if(!s.seen)s.seen={}}return s};
achievementsFromLog();
const boot=d=>{if(d&&d.S&&!d.S.over){S=fix(d.S);render()}else title()};
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);
