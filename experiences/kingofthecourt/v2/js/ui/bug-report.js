/* Bug report, from the button in the top bar. It has its own layer above the
   game's pop-ups, so it works on top of any screen (or a frozen one) and Back
   returns to exactly what was there. The player says what happened, and the
   report adds the game as it is right now and the log (core/log.js). It only
   reads the game, never saves it. Two ways out, either or both:
   - Download: a text file with everything.
   - Send to GitHub: opens a new issue already filled in; the player submits it
     there. It has to fit in a web address, so it carries a compressed save and
     as many of the latest events as fit. */
const BUG_ISSUES='https://github.com/dcbgi/Site/issues/new',BUG_URL_MAX=7000;
const bugState=()=>S||load();   // the game in play, or the save if none is open
const b64=bytes=>{let s='';for(const c of bytes)s+=String.fromCharCode(c);return btoa(s)};
function bugReport(){
  const B=$('#bugov'),shut=()=>{B.hidden=true;B.innerHTML=''};
  if(!B.hidden)return;
  B.innerHTML=`<div class="bug"><h2>Report a bug</h2><p>What happened?</p><textarea id="bugtx" rows="5"></textarea><p class="muted">Your saved game and the last things that happened in it are added for you. Reports sent to GitHub are public, and you press Submit there.</p><div class="row"><button class="pri" id="bugdl">Download</button><button class="pri" id="buggh">Send to GitHub</button></div><div class="row"><button id="bugcl">Back</button></div></div>`;B.hidden=false;
  /* Compressed ahead of time: the new tab must open straight from the tap. */
  let packed='';
  packSave(bugState()).then(z=>{packed=z}).catch(()=>{});
  $('#bugcl').onclick=shut;
  $('#buggh').onclick=()=>{window.open(bugIssueUrl($('#bugtx').value,packed),'_blank','noopener')};
  $('#bugdl').onclick=()=>{
    const u=URL.createObjectURL(new Blob([bugText($('#bugtx').value)],{type:'text/plain'})),a=document.createElement('a'),d=new Date(),z=n=>String(n).padStart(2,'0');
    a.href=u;a.download=`king-of-the-court-bug-${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}-${z(d.getHours())}${z(d.getMinutes())}.txt`;
    document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);toast('Report downloaded.');
  };
}
async function packSave(s){
  if(!s||typeof CompressionStream==='undefined')return '';
  const st=new Blob([JSON.stringify(s)]).stream().pipeThrough(new CompressionStream('gzip'));
  return b64(new Uint8Array(await new Response(st).arrayBuffer())).replace(/\+/g,'-').replace(/\//g,'_').replace(/=/g,'');
}
/* Where the saved game is, and what it's being played on. */
function bugWhere(){
  const s=bugState(),out=['WHERE THE GAME IS'];
  if(s)out.push(`${WD[s.day%7]} ${BL[s.blk]}, ${SEAS[Math.floor(s.day/7)%4]} ${(s.startYear||1885)+Math.floor(s.day/28)}${s.over?' (this life is over)':''}`,`Cash ${fmt(s.money)}, bank ${fmt(s.bank||0)}, health ${Math.round(s.health)}`,`Jobs: ${Object.keys(s.hired||{}).map(k=>TITLE[k]).join(', ')||'none'}`);
  else out.push('No saved game.');
  return [...out,'','PHONE',navigator.userAgent,`Screen ${innerWidth}×${innerHeight}`];
}
function bugLog(log,cut){
  const out=[];let at=null;
  for(const e of log){if(e.at!==at){at=e.at;out.push(`-- ${at||'title screen'}`)}const x=e.x.length>cut?e.x.slice(0,cut)+'…':e.x;out.push(`${e.k}: ${x}${e.n>1?` (×${e.n})`:''}`)}
  return out.length?out:['Nothing logged yet.'];
}
function bugText(what){
  const s=bugState();
  return ['KING OF THE COURT — BUG REPORT','','WHAT HAPPENED',what.trim()||'(left blank)','',...bugWhere(),`Reported ${new Date().toString()}`,'','LAST THINGS THAT HAPPENED (newest at the bottom)',...bugLog(LOG,400),'',
    /* Encoded so opening the file doesn't give away what the women hide. */
    'SAVE (encoded; contains spoilers)',s?b64(new TextEncoder().encode(JSON.stringify(s))):'none',''].join('\n');
}
function bugIssueUrl(what,packed){
  what=what.trim()||'(left blank)';
  const url=(w,log,z)=>{
    const code=l=>['```',...l.map(x=>x.replace(/`/g,"'")),'```'];
    const body=['**What happened**',w,'',...code(bugWhere()),'','**Last things that happened** (newest at the bottom)',...code(bugLog(log,160)),'',z?'**Save** (compressed; contains spoilers)':'The save was too big to fit here; it is in the downloaded file.',...(z?code([z]):[])].join('\n');
    return `${BUG_ISSUES}?title=${encodeURIComponent('King of the Court: '+w.split('\n')[0].slice(0,60))}&body=${encodeURIComponent(body)}`};
  /* [...] keeps characters whole, so a cut never breaks the address */
  const w=[...what].length>1200?[...what].slice(0,1200).join('')+'… (cut; the rest is in the downloaded file)':what;
  const z=packed&&url(w,LOG.slice(-8),packed).length<=BUG_URL_MAX?packed:'';
  let n=LOG.length;while(n>0&&url(w,LOG.slice(-n),z).length>BUG_URL_MAX)n--;
  return url(w,n?LOG.slice(-n):[],z);
}
