/* ---------- state ---------- */
const W=()=>({met:false,fam:TUNING.favor.start,dates:0,last:-1,row:0,serious:false,notes:[],gone:false,called:false});
function newState(){
  return {seed:(Math.random()*1e9)|0,day:0,blk:0,rc:0,money:startMoney(),food:3,coal:0,bank:0,clothes:0,health:100,clean:100,board:false,rentDue:0,owed:{},checks:{},checkNo:{},word:{},left:{},seen:{},visited:{},hired:{},ban:{},open:{dock:4,telegraph:2},miss:{},worked:{},hiredOn:{},startAge:22,
    sk:newSkills(),looks:newLooks(),
    ownWaits:1,counted:1,rep:TUNING.reputation.start,inj:0,laudN:0,gamN:0,tradeDays:[],hook:{laud:false,gam:false},missedRent:0,inv:{},dates:[],jobs:{},
    women:Object.fromEntries(ALLW.map(k=>[k,W()])),roster:[...ALLW].sort(()=>Math.random()-.5).slice(0,3+Math.floor(Math.random()*5)),flags:{},dinners:true,undone:0,over:false};
}
const age=()=>S.startAge+today().years;
const hungry=()=>!S.board&&S.food<=0;
/* What the top bar says. unfed: nights in a row you've gone to bed with nothing. */
const hungerWord=()=>!hungry()?'Fed':(S.unfed||0)>=TUNING.health.starvingAfter?'Starving':'Hungry';
const hpPen=()=>S.health<25?2:S.health<50?1:0;
const dirtPen=()=>S.clean<25?2:S.clean<50?1:0;
const eat=(d,what)=>{S.food=Math.min(42,S.food+d);S.unfed=0;toast(`${what}. Food for ${S.food} day${S.food>1?'s':''}.`)};
function rnd(){let a=(S.seed+S.day*7919+(S.rc++)*104729)|0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
const d20=()=>1+Math.floor(rnd()*20);
function save(){noteAchievements(S);try{localStorage.setItem(SAVEKEY,JSON.stringify(S))}catch(e){}}
/* Saves whenever you're back on the map or at a place, and when the page is
   hidden. Never in the middle of a conversation or a job: a refresh there goes
   back to just before it, instead of leaving it half done. */
function autosave(){if(S&&!S.over)save()}
window.addEventListener('pagehide',()=>{if(!ovOpen)autosave()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!ovOpen)autosave()});
/* The other save on the main menu, if there is one. Playing it puts the one you were in where it was. */
function otherSave(){try{return JSON.parse(localStorage.getItem(OTHERKEY))}catch(e){return null}}
function swapSaves(){const now=localStorage.getItem(SAVEKEY);localStorage.setItem(SAVEKEY,localStorage.getItem(OTHERKEY));now?localStorage.setItem(OTHERKEY,now):localStorage.removeItem(OTHERKEY);forgetUndo()}
function load(){try{return JSON.parse(localStorage.getItem(SAVEKEY))}catch(e){return null}}
window.claude?.hot?.snapshot?.(()=>({S}));

function toast(t){logEvent('Note',t);const d=document.createElement('div');d.className='ui-toast';d.textContent=t;const T=$('#toasts');T.append(d);while(T.children.length>3)T.firstChild.remove();setTimeout(()=>d.remove(),4200)}
/* Things that happen while you sleep and can be seen elsewhere: kept for the bug log, not shouted at you. */
const quietly=t=>logEvent('Overnight',t);
/* A note is something you know about her. hide = you heard it but it didn't
   make it into your notebook (Acumen; see remembers()). The game still knows it. */
/* hide: how many times you've heard it without it reaching your notebook. Hearing it again is another chance. */
function addNote(w,k,t,hide){const n=w.notes.find(x=>x.k===k);
  if(n){if(n.hide&&!hide){delete n.hide;w.notes=[...w.notes.filter(x=>x!==n),n];return true}if(n.hide)n.hide=Number(n.hide)+1;return false}
  w.notes.push(hide?{k,t,hide:1}:{k,t});return true}
const hasNote=(w,k)=>w.notes.some(n=>n.k===k);
