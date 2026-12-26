/* ---------- state ---------- */
const ALLW=['greta','nora','clara','eleanor','vivienne','hannah','maggie','lillian','addie','jo','isabel'];
const W=()=>({met:false,fam:TUNING.favor.start,dates:0,last:-1,notes:[],gone:false,called:false});
function newState(bg){
  return {seed:(Math.random()*1e9)|0,day:0,blk:0,rc:0,money:bg==='clerk'?25:3,food:3,coal:0,bank:0,clothes:0,health:100,clean:100,board:false,owed:{},seen:{},visited:{},hired:{},ban:{},open:{dock:4,telegraph:2},miss:{},worked:{},hiredOn:{},startAge:22,bg,
    sk:newSkills(),looks:newLooks(),
    rep:TUNING.reputation.start,inj:0,laudN:0,gamN:0,hook:{laud:false,gam:false},missedRent:0,inv:{},dates:[],jobs:{},
    women:Object.fromEntries(ALLW.map(k=>[k,W()])),roster:[...ALLW].sort(()=>Math.random()-.5).slice(0,3+Math.floor(Math.random()*5)),flags:{},over:false};
}
const wd=()=>S.day%7, season=()=>Math.floor(S.day/7)%4, year=()=>(S.startYear||1885)+Math.floor(S.day/28), age=()=>S.startAge+Math.floor(S.day/28);
const hungry=()=>!S.board&&S.food<=0;
const hpPen=()=>S.health<25?2:S.health<50?1:0;
const dirtPen=()=>S.clean<25?2:S.clean<50?1:0;
const rentAmt=()=>S.board?3.25:2;
const eat=(d,cost,what)=>{S.money-=cost;S.food=Math.min(42,S.food+d);toast(`${what}. Food for ${S.food} day${S.food>1?'s':''}.`)};
function rnd(){let a=(S.seed+S.day*7919+(S.rc++)*104729)|0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
const d20=()=>1+Math.floor(rnd()*20);
function save(){try{localStorage.setItem(SAVEKEY,JSON.stringify(S))}catch(e){}}
/* Saves whenever you're back on the map or at a place, and when the page is
   hidden. Never in the middle of a conversation or a job: a refresh there goes
   back to just before it, instead of leaving it half done. */
function autosave(){if(S&&!S.over)save()}
window.addEventListener('pagehide',()=>{if(!ovOpen)autosave()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!ovOpen)autosave()});
function load(){try{return JSON.parse(localStorage.getItem(SAVEKEY))}catch(e){return null}}
function unlocks(){try{return JSON.parse(localStorage.getItem('chi1885v2u'))||{}}catch(e){return {}}}
function setUnlock(k){try{const u=unlocks();u[k]=1;localStorage.setItem('chi1885v2u',JSON.stringify(u))}catch(e){}}
window.claude?.hot?.snapshot?.(()=>({S}));

function toast(t){logEvent('Note',t);const d=document.createElement('div');d.className='toast';d.textContent=t;const T=$('#toasts');T.append(d);while(T.children.length>3)T.firstChild.remove();setTimeout(()=>d.remove(),4200)}
/* A note is something you know about her. hide = you heard it but it didn't
   make it into your notebook (Acumen; see remembers()). The game still knows it. */
function addNote(w,k,t,hide){if(!w.notes.some(n=>n.k===k)){w.notes.push(hide?{k,t,hide:1}:{k,t});return true}return false}
const hasNote=(w,k)=>w.notes.some(n=>n.k===k);
