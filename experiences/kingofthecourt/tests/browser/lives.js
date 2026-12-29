/* Whole lives, played through the real screens by a player with a goal: courting, one trade or
   another, or a bit of everything. Looks for what no life should ever have: errors, screens you
   can't leave, broken text, money below zero, a page that scrolls. The minigames are swapped for
   typical scores (an operator's pay barely covers rent, so theirs is a good one with savings); how they feel is for people to judge.
   The same lives are played every time. Try others with: SEED=5 npm run test:browser */
const { open } = require("./lib");
const GOALS = ["court", "dock", "smithy", "telegraph", "clerk", "bartend", "trade", "everything"], DAYS = 112;

/* Runs inside the page. Presses only what a player could press. */
const play=async({goal,days,skill,money})=>{
 const bugs=[],ev=[],any=a=>a[Math.floor(Math.random()*a.length)];
 const bug=(k,t)=>{if(bugs.length<60&&!bugs.some(b=>b.k===k&&b.t===t))bugs.push({k,t:String(t).slice(0,400),day:S.day,blk:S.blk})};
 window.addEventListener('error',e=>bug('error',e.message+' '+(e.error&&e.error.stack||'').split('\n').slice(0,3).join(' ')));
 const note=t=>ev.push(`${S.day}: ${t}`);
 const score=()=>{let u=0;for(let i=0;i<4;i++)u+=Math.random();return Math.max(0,Math.min(1,skill+(u-2)*.35))>.93?1:Math.max(0,Math.min(.93,skill+(u-2)*.35))};
 for(const [k,j] of Object.entries({mgLumber:'dock',mgBarrow:'dock',mgHiring:'dock',mgBerths:'dock',mgIrons:'smithy',mgShape:'smithy',mgMorse:'telegraph',mgClerk:'clerk',mgBar:'bartend'}))window[k]=()=>payout(j,score());
 window.mgFight=done=>{const won=Math.floor(Math.random()*4);done({won,shift:0,quit:false})};
 for(const a of ACTS)a.mg=done=>done(Math.random());
 /* know what's on offer in a conversation */
 let cur=null;const rs=runScene;window.runScene=(id,st,end,o)=>rs(id,st.map(s=>(...now)=>{const x=typeof s==='function'?s(...now):s;if(x)cur={id,st:x};return x}),end,o);
 const rich=()=>S.money+S.bank;
 const check=()=>{const t=$('#ovc').innerText;if(badText())bug('bad text',t);if(S.money<-.001||S.bank<-.001)bug('money below zero',S.money+' '+S.bank);
  for(const k of ['money','bank','health','clean','food','coal','rep'])if(typeof S[k]!=='number'||!isFinite(S[k]))bug('bad number',k+' '+S[k]);
  if(document.documentElement.scrollHeight>innerHeight+1)bug('page scrolls',t.slice(0,120));const c=$('#ovc');if(c.scrollWidth>c.clientWidth+1)bug('too wide',t.slice(0,120))};
 const btns=choices;
 const NEWSUP=["The new Lake Shore line opens ahead of schedule", "A rich new vein is struck at the Comstock", "Drought in Kansas — the harvest will be short"];
 let steps=0,stall=0;
 async function settle(){let n=0,same='';while(ovOpen&&!S.over&&n++<260){await tick();if(!ovOpen||S.over)break;check();steps++;
   const B=btns(),q=s=>{const e=document.querySelector('#ovc '+s);return e&&!e.disabled?e:null};
   if([...document.querySelectorAll('#ovc .ui-actions .ui-action')].some(b=>b.innerText==='Back to the map')){closeOv();break}
   if(!B.length){if(++stall>80){bug('stuck: nothing to press',$('#ovc').innerText);closeOv();stall=0}continue}stall=0;
   if(q('.ending-page [data-i]')){note('MARRIED '+S.flags.vows+(S.flags.eloped?' (eloped)':''));any([...document.querySelectorAll('#ovc .ending-page [data-i]')]).click();continue}
   const lines=[...document.querySelectorAll('#ovc .ui-options [data-j]')].filter(b=>!b.disabled);
   if(lines.length&&cur){const os=lines.map(b=>{const o=(cur.st.opts||[]).find(o=>{const d=document.createElement('i');d.innerHTML=o.t;return d.textContent===b.textContent});return {b,o}});
     const ask=os.find(x=>/I mean to ask/.test(x.b.textContent)),out=decide(cur.id);
     if(ask&&(goal==='court'||goal==='everything'||S.day>60)&&(out==='yes'||(S.day>days*.8&&Math.random()<.3))){note(`asked ${cur.id}, liking ${liking(cur.id).toFixed(1)}, would be ${out}`);ask.b.click();continue}
     const rest=os.filter(x=>x!==ask);const pool=rest.length?rest:os;
     const call=pool.find(x=>/May I call|come out with me/i.test(x.b.textContent));if(call&&Math.random()<.8){call.b.click();continue}
     const val=x=>{try{const v=x.o?feelingSum(feelingAbout(cur.id,shown(x.o))):0;return isFinite(v)?v:0}catch(e){return 0}};
     (Math.random()<skill?pool.reduce((a,b)=>val(b)>val(a)?b:a):any(pool)).b.click();continue}
   if(lines.length){any(lines).click();continue}
   if(q('#pay')&&/Your stake/.test($('#ovc h2').textContent)){const want=Math.max(1,Math.floor(S.bank*.6));if(+$('#pay').innerText.replace(/[^\d.]/g,'')<want&&n<60){const o=[100,10,1].find(x=>+$('#pay').innerText.replace(/[^\d.]/g,'')+x<=want);const e=[...document.querySelectorAll('#ovc [data-s]')].find(x=>x.innerText==='+$'+o);if(e){e.click();continue}}q('#pay').click();continue}
   if(q('#buy')&&q('#sell')){const t=$('#ovc').innerText,up=NEWSUP.some(x=>t.includes(x)),ok=/wire|telegram/.test(t);(ok?(up?q('#buy'):q('#sell')):q('#pass')).click();continue}
   const go=q('#cont')||q('#cont2')||q('#go')||q('#buy');if(go){go.click();continue}
   if($('#ovc h2')&&/^See .* again/.test($('#ovc h2').textContent)){const s=[...document.querySelectorAll('#ovc [data-i]')].filter(b=>+b.dataset.i>=0);if(s.length){const sl=cur?possibleDates(cur.id):[],free=s.filter(b=>{const d=sl[+b.dataset.i];return !d||!Object.keys(S.hired).some(k=>onShift(k,d.day,d.blk))&&!S.dates.some(x=>x.day===d.day&&x.blk===d.blk)});if(!free.length){any([...document.querySelectorAll('#ovc [data-i]')].filter(b=>+b.dataset.i<0).concat(s)).click();continue}if(free.length<s.length){any(free).click();continue}(s.find(b=>/call|dinner|tea/i.test(b.textContent)&&Math.random()<.6)||any(s)).click();continue}}
   if(n>40){(q('#cl')||B[B.length-1]).click();if(n>200)bug('goes round in circles',$('#ovc').innerText);continue}
   const T=B.filter(b=>!/^Quit|^Back/.test(b.innerText));any(T.length?T:B).click()}
  if(n>=260&&ovOpen){bug('never closes',$('#ovc').innerText);closeOv()}}
 async function press(place,label){if(ovOpen)await settle();if(S.over)return false;const go=()=>place==='@home'?openHome():openLoc(place),name=(place==='@home'?HOMES[myHome()].name:LOC[place].n).toLowerCase();go();await tick();check();
   if(!document.querySelector('#ovc .ui-actions')||!$('#ovc h2').textContent.toLowerCase().includes(name)){note('boss: '+$('#ovc').innerText.replace(/\n+/g,' ').slice(0,110));const y=btns().find(b=>/Take it/.test(b.innerText));(y||btns()[0])?.click();await settle();if(S.over)return false;go();await tick()}
   const b=btns().find(b=>b.classList.contains('ui-action')&&(label instanceof RegExp?label.test(b.innerText):b.innerText.startsWith(label)));
   if(!b){closeOv();return false}did.push(place+': '+b.innerText.split('\n')[0].slice(0,40));b.click();await tick();return true}
 const washUp=async()=>{const c0=S.clean;openHome();const all=()=>[...document.querySelectorAll('#ovc .ui-action')];all().find(x=>/^Wash/.test(x.innerText))?.click();const w=all().filter(x=>!x.disabled),t=(S.money>1&&w.find(x=>/^Bath/.test(x.innerText)))||w.find(x=>/^Basin/.test(x.innerText));if(t)t.click();closeOv();await settle();return S.clean>c0};
 const doIt=async(p,l)=>{const r=await press(p,l);if(r)await settle();return r};
 const PL={dock:'docks',smithy:'smithy',telegraph:'telegraph',clerk:'store',bartend:'saloon'},main=PL[goal]?goal:null;
 nextStart=1885+Math.floor(Math.random()*6);begin();closeOv();S.money=money;const did=[],rungs={};let lastDay=-1,guard=0,home=myHome();
 const shiftLabel=k=>{const a=actions(PL[k]).filter(a=>a.needs&&a.needs.shift===k&&a.check.pass);const m=a.find(x=>x.label==='Mindless shift');return (m&&skill<.7?m:a.find(x=>x.label!=='Mindless shift')||{label:'~none'}).label};
 const LAB=/shift|Work the|Tend bar|Load|Mindless/;
 while(!S.over&&S.day<days){
  await settle();if(S.over)break;
  const keep=()=>S.rentDue+(wd()===6?0:rentAmt())*(wd()>=3||!Object.keys(S.hired).length?1:.5)+(S.board||S.food>2?0:1.6);
  if(S.day!==lastDay){lastDay=S.day;guard=0;
   for(const k in S.rung||{})if(S.rung[k]!==(rungs[k]||0)){rungs[k]=S.rung[k];if(S.rung[k])note('promoted: '+jobTitle(k))}
   if(myHome()!==home){home=myHome();note('moved: '+home)}if(Object.keys(S.hired).length&&!S.__h){S.__h=1;note('first job '+Object.keys(S.hired))}}
  if(guard++>40){bug('day will not end',`${S.day} ${S.blk}`);S.blk=3;}
  const h='@home',b=S.blk;
  if(S.rentDue>0&&rich()>=S.rentDue&&await doIt(h,/^(Pay the rent|Make your payment)/))continue;
  if(b===3){sleep();await tick();continue}
  const due=S.dates.find(d=>d.day===S.day&&d.blk===b);if(due&&!S.inj){if(S.clean<60&&S.money>.5)await washUp();const x=await doIt(HOME[due.who],dateButton(due));if(x)continue;note('date not kept: '+due.who+' '+due.kind+' '+(due.venue||''));S.dates=S.dates.filter(x=>x!==due)}
  for(const k in S.checks)if(S.checks[k])if(await doIt(PL[k],'Collect your pay'))break;
  /* rent comes first; bread will do until there's enough for both */
  if(!S.board&&S.food<=2&&S.money>=1.6&&rich()-1.6>=S.rentDue+(wd()===6?0:rentAmt())&&await doIt('store','Buy groceries'))continue;
  if(!S.board&&S.food<=1&&S.money>=.1&&await doIt('bakery',/^Buy (a loaf|bread)/))continue;
  if(season()>=2&&coalNights()<3&&S.money>1.5&&await doIt('coal','Buy coal'))continue;
  if(S.clean<45&&await washUp())continue;
  const keep2=()=>S.rentDue+rentAmt()+2;
  /* homes */
  if(b<2&&S.money>4&&wd()<5&&!S.moving&&['smithy','everything','trade','telegraph','dock','clerk'].includes(goal)){
   const names=Object.keys(HOMES),up=names[names.indexOf(myHome())+1],H=HOMES[up],wage=Object.keys(S.hired).reduce((t,k)=>t+wageAt(step(k),.7)*(k==='bartend'?3:6),0);
   const F=names.indexOf(myHome())>(S.furniture||0)?HOMES[names[(S.furniture||0)+1]]:null;
   if(F&&rich()>todays(F.furniture.price)+10&&await doIt('store','Furniture'))  {note('furnished '+S.furniture);continue}
   if(!F&&H){const w=H.week||H.buy[0].week,d=H.week?0:Math.min(...H.buy.map(x=>x.down));if(rich()>todays(d)+w*2+10&&wage+rich()/20>w+3){await press(H.at,H.name);const t=[...document.querySelectorAll('#ovc .ui-action')].reverse().find(x=>!x.disabled&&/^(Rent it|Buy it)/.test(x.innerText));if(t){t.click();note('took '+up)}closeOv();if(t)continue}}}
  /* work */
  /* the floor is only open mornings, so a trader goes there before any other work */
  /* and what they trade with is in the bank */
  if(goal==='trade'&&b<2&&!closed('bank')&&S.money>keep()+4){const a=cents(S.money-keep()-3);S.money=cents(S.money-a);S.bank=cents(S.bank+a)}
  if(goal==='trade'&&b===0&&rich()>keep()+6&&await doIt('trade','Trade on the floor'))continue;
  let worked=false;for(const k of Object.keys(S.hired)){if(expected(k)&&S.worked[k]!==S.day&&!S.inj&&can({shift:k})&&!(goal==='court'&&Math.random()<.05)){if(await doIt(PL[k],shiftLabel(k))){worked=true;break}}}if(worked)continue;
  if(b<3&&Object.keys(S.hired).length<(main||S.hired.dock||S.hired.smithy||S.hired.clerk?1:2)&&!(b>0&&S.food>1&&Object.keys(S.hired).length)){if(S.paper!==S.day&&b<2&&S.money>.2)await doIt('store','Newspaper');const n0=Object.keys(S.hired).length,w=n0?['bartend']:main?[main,...(S.day>=(main==='bartend'?0:4)?['dock','smithy','telegraph','clerk']:[])]:['smithy','dock','telegraph','clerk'];let got=false;for(const k of w)if(!S.hired[k]&&S.open[k]>=S.day&&await doIt(PL[k],jobTitle(k))){got=true;break}if(got)continue}
  /* another job only until their own trade is hiring: the paper says when */
  if(main&&b<2&&!S.hired[main]&&S.open[main]>=S.day&&S.paper!==S.day&&S.money>.2)await doIt('store','Newspaper');
  if(main&&Object.keys(S.hired).some(k=>k!==main)&&S.open[main]>=S.day&&!S.hired[main]&&await doIt(PL[main],jobTitle(main))){const o=Object.keys(S.hired).find(k=>k!==main);if(o)quitJob(o);continue}
  if(goal!=='trade'&&wd()<5&&S.money>40&&b<2&&!closed('bank')){const a=S.money-15;S.money=cents(S.money-a);S.bank=cents(S.bank+a)}
  if(b<2&&S.clothes<1&&rich()>todays(CLOTHES[1][2])+keep2()+4&&await doIt('tailor',CLOTHES[1][1]))continue;
  /* women here now, then anything else that can be done */
  const cost=a=>(a.sub.match(/\$[\d.]+/)?+a.sub.match(/\$([\d.]+)/)[1]:a.sub.match(/(\d+)¢/)?+a.sub.match(/(\d+)¢/)[1]/100:0);
  const ways=[];for(const p in LOC)for(const a of actions(p))if(a.check.pass&&(!cost(a)||rich()-cost(a)>=keep())&&!/^(Sleep|Go to bed|Quit|Rest a while|Pay the|Make your|Buy|Ask for|Gifts|Furniture|Newspaper|Bath|Wash|Sweat|Collect|Mindless|My |Go home|Rent|Trade)/.test(a.label)&&!Object.values(HOMES).some(H=>H.name===a.label)&&!Object.keys(LADDER).some(k=>jobTitle(k)===a.label)&&!(a.needs&&a.needs.shift))ways.push([p,a.label]);
  const spots=Object.keys(LOC).filter(p=>womanAt(p).some(w=>!hasDate(w))),see=ways.filter(([p,l])=>spots.includes(p)&&!/^(Stroll|Skate|Read|Fight|Gamble)/.test(l));
  let went=false;if(see.length&&Math.random()<(goal==='court'?1:.7)){const [p,l]=any(see);went=await doIt(p,l)}
  if(!went&&ways.length&&Math.random()<.85){let w=ways;if(goal!=='everything')w=ways.filter(x=>!/Gamble|Fight|Bet on/.test(x[1]));if(w.length){const [p,l]=any(w);went=await doIt(p,l)}}
  if(!went&&!S.over&&!ovOpen){advance(1);render();await tick()}
 }
 if(!S.over)await settle();
 return {trade:main?!!S.jobs[main]:goal==="trade"?!!S.jobs.trade:true,day:S.day,over:S.over,steps,did:new Set(did.map(x=>x.split(':')[0])).size,bugs,story:ev.slice(-6)}};

module.exports = async (browser) => {
  const seed = +process.env.SEED || 1;
  return Promise.all(GOALS.map(async (goal, n) => {
    const { page, errors, close } = await open(browser, seed * 100 + n);
    const late = new Promise((r) => setTimeout(() => r({ bugs: [{ k: "never finished", t: "still going after four minutes", day: "?" }], story: [] }), 240000).unref());
    const life = page.evaluate(play, { goal, days: DAYS, skill: n % 2 && goal !== "telegraph" ? 0.55 : 0.75, money: n % 3 ? 3 : 25 })
      .catch((e) => ({ bugs: [{ k: "crashed", t: e.message.slice(0, 500), day: "?" }], story: [] }));
    const r = await Promise.race([life, late]);
    await close();
    const problems = [...r.bugs.map((b) => `day ${b.day}, ${b.k}: ${b.t.replace(/\s+/g, " ")}`), ...new Set(errors)];
    if (r.day != null && !r.over && r.day < DAYS) problems.push(`stopped on day ${r.day} of ${DAYS}`);
    if (r.trade === false && (r.day >= 28 || !r.over)) problems.push(`never worked as ${goal}`);
    if (r.day != null && r.did < 4) problems.push(`only got into ${r.did} places`);
    return { name: `a life of ${goal}${r.day == null ? "" : `, ${r.day} days`}`, problems: problems.length ? [...problems, "what led up to it: " + r.story.join("; ")] : [] };
  }));
};
