/* Bug report, from the button in the top bar. It has its own layer above the
   game's pop-ups, so it works on top of any screen (or a frozen one) and Back
   returns to exactly what was there. The player types what they didn't like;
   the report adds the game as it is right now and the log (core/log.js). It
   only reads the game, never saves it.
   - Send: the site creates the GitHub issue itself (/api/bug-report at the
     site root). Limits here match the ones there.
   - Download: the same report as a text file. */
const BUG_LOG_MAX=50000,BUG_NOTE_MAX=5000,BUG_SAVE_MAX=7000;
const bugState=()=>S||load();   // the game in play, or the save if none is open
function bugReport(){
  const B=$('#bugov'),shut=()=>{B.hidden=true;B.innerHTML=''};
  if(!B.hidden)return;
  B.innerHTML=`<div class="bug-form"><h2>Report</h2><p>What didn’t you like at this point?</p><textarea id="bugtx" rows="5" maxlength="${BUG_NOTE_MAX}"></textarea><p class="ui-muted" id="bugmsg">Your latest screens and choices, and your saved game, are added for you. Reports are public on GitHub.</p><div class="ui-row"><button class="ui-primary" id="bugsend">Send</button><button id="bugdl">Download</button></div><div class="ui-row"><button id="bugcl">Back</button></div></div>`;
  B.hidden=false;
  /* Taken as it opens, so the report is about this moment. */
  const rep={where:bugWhere(),log:bugLog(BUG_LOG_MAX)},packed=packSave(bugState()).catch(()=>'');
  const note=()=>$('#bugtx').value.trim(),msg=t=>{$('#bugmsg').textContent=t};
  $('#bugcl').onclick=shut;
  const hint=$('#bugmsg').textContent;$('#bugtx').oninput=()=>msg(hint);
  $('#bugsend').onclick=async()=>{
    const b=$('#bugsend');if(!note()){msg('Type what you didn’t like first.');return}
    b.disabled=true;b.textContent='Sending…';
    try{
      const z=await packed,stop=new AbortController();setTimeout(()=>stop.abort(),20000);
      const r=await fetch('/api/bug-report',{method:'POST',headers:{'Content-Type':'application/json'},signal:stop.signal,body:JSON.stringify({what:note(),...rep,save:z.length<=BUG_SAVE_MAX?z:''})});
      const j=await r.json();if(!r.ok)throw new Error(j.error);
      shut();toast(`Report sent. Issue #${j.number}.`);
    }catch(e){
      if(!b.isConnected)return;
      b.disabled=false;b.textContent='Send';msg('It didn’t send. Your note is still here: try again, or download the report instead.');
    }
  };
  $('#bugdl').onclick=async()=>{
    const text=['KING OF THE COURT — REPORT','','WHAT I DIDN’T LIKE',note()||'(left blank)','','WHERE THE GAME WAS',rep.where,'','WHAT HAPPENED BEFORE THAT (newest at the bottom)',rep.log,'','SAVE (compressed; contains spoilers)',await packed||'none',''].join('\n');
    const u=URL.createObjectURL(new Blob([text],{type:'text/plain'})),a=document.createElement('a'),d=new Date(),z=n=>String(n).padStart(2,'0');
    a.href=u;a.download=`king-of-the-court-report-${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}-${z(d.getHours())}${z(d.getMinutes())}.txt`;
    document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);toast('Report downloaded.');
  };
}
/* Compressed, which also keeps the women's secrets unreadable in the report. */
async function packSave(s){
  if(!s)return '';
  const plain=new TextEncoder().encode(JSON.stringify(s));let bytes=plain;
  if(typeof CompressionStream!=='undefined')bytes=new Uint8Array(await new Response(new Blob([plain]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());
  let t='';for(const c of bytes)t+=String.fromCharCode(c);
  return btoa(t).replace(/\+/g,'-').replace(/\//g,'_').replace(/=/g,'');
}
/* Where the game is, and what it's being played on. */
function bugWhere(){
  const s=bugState(),out=[];
  if(s)out.push(`${dayOf(s.day).name} ${BL[s.blk]}, ${dayOf(s.day).seasonName} ${dayOf(s.day,s.startYear||1885).year}${s.over?' (this life is over)':''}`,`Cash ${fmt(s.money)}, bank ${fmt(s.bank||0)}, health ${Math.round(s.health)}`,`Jobs: ${Object.keys(s.hired||{}).map(k=>jobTitle(k)).join(', ')||'none'}`);
  else out.push('No saved game.');
  return [...out,navigator.userAgent,`Screen ${innerWidth}×${innerHeight}`,new Date().toString()].join('\n').slice(0,2000);
}
/* The log as text, newest last, going back as far as max characters allow. */
function bugLog(max){
  const lines=[];let at=null;
  for(const e of LOG){if(e.at!==at){at=e.at;lines.push(`-- ${at||'title screen'}`)}lines.push(`${e.k}: ${e.x}${e.n>1?` (×${e.n})`:''}`)}
  let i=lines.length,n=0;while(i>0&&n+lines[i-1].length+1<=max){i--;n+=lines[i].length+1}
  return lines.slice(i).join('\n')||'Nothing logged yet.';
}
