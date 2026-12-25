/* Public Library (see docs/SPEC.txt → PUBLIC LIBRARY).
   Free to borrow. A loan lasts one week. A book takes 2–5 reading sessions
   (fixed per book). Read at home or in Lincoln Park, any time of day; each
   session takes that part of the day. Finishing raises Acumen 0.25–0.45;
   a skill book raises its skill(s) by the same. Returning a book unfinished
   resets its progress. Late books cost 1¢ a day, paid on return.
   University books need school, which v2 leaves out; for now they count like
   any other book. One book out at a time (draft). */
const libOpen=()=>wd()!==6&&S.blk<3&&!holiday();
const bookName=i=>`${CATALOG[i].title}${CATALOG[i].author?' by '+CATALOG[i].author:''}`;
const LIB=TUNING.library;
/* Finished books, including one read but not yet returned. */
const hasRead=i=>!!(S.read&&S.read[i]!=null||S.loan&&S.loan.i===i&&S.loan.done>=S.loan.need);
const bookLen=i=>{S.bookLen=S.bookLen||{};return S.bookLen[i]=S.bookLen[i]||LIB.sessionsMin+Math.floor(rnd()*(LIB.sessionsMax-LIB.sessionsMin+1))};

onPlace('library',add=>{
  if(!libOpen()){add('The library is closed','',false,wd()===6?'Closed on Sunday.':S.blk===3?'Closed for the night.':`Closed for ${holiday()}.`,null);return}
  if(S.loan){
    const late=Math.max(0,S.day-S.loan.due),fee=late*LIB.lateFeePerDay;
    add(`Return ${CATALOG[S.loan.i].title}`,`${S.loan.done}/${S.loan.need} read${late?` · ${late} day${late>1?'s':''} late, ${Math.round(fee*100)}¢`:''} · no time taken`,S.money>=fee,`You need ${Math.round(fee*100)}¢ for the late fee.`,()=>{
      S.money-=fee;const unfinished=S.loan.done<S.loan.need;S.loan=null;toast(unfinished?'Returned. Your place in it is lost.':'Returned.');openLoc('library')});
  }
  add('Browse the shelves','Free to borrow · one week',!S.loan,'You already have a book out. One at a time.',()=>libraryShelves());
});

/* One tab per kind of book: university books by subject, then the rest. */
function libraryShelves(tab){
  const x=$('#ovc .swipe')?.scrollLeft||0;
  const on=CATALOG.map((b,i)=>[b,i]).filter(([b])=>b.year<=year());
  const kind=b=>b.kind==='uni'?b.major:b.kind==='skill'?'Self-improvement':'Popular';
  const tabs=[...new Set(on.map(([b])=>kind(b)))];if(!tabs.includes(tab))tab=tabs[0];
  openOv(`<h2>The shelves</h2><div class="tabs swipe">${tabs.map(t=>`<button data-t="${t}" class="${t===tab?'sel':''}">${t}</button>`).join('')}</div><div class="opts">${on.filter(([b])=>kind(b)===tab).map(([b,i])=>`<button data-b="${i}">${b.title}${b.author?`<small class="muted"> — ${b.author}</small>`:''}${hasRead(i)?'<small class="readmk">✓ Read</small>':''}</button>`).join('')}</div><div class="row"><button id="cl">Back</button></div>`);
  /* keep the row where it was, then bring the open tab fully into view */
  const row=$('#ovc .swipe'),on1=row.querySelector('.sel');row.scrollLeft=x;
  row.scrollLeft=Math.max(Math.min(row.scrollLeft,on1.offsetLeft-row.offsetLeft-30),on1.offsetLeft-row.offsetLeft+on1.offsetWidth+30-row.clientWidth);
  $('#ovc').querySelectorAll('[data-t]').forEach(el=>el.onclick=()=>libraryShelves(el.dataset.t));
  $('#ovc').querySelectorAll('[data-b]').forEach(el=>el.onclick=()=>{const i=+el.dataset.b;S.loan={i,due:S.day+LIB.loanDays,need:bookLen(i),done:0};toast(`Borrowed ${CATALOG[i].title}. Due back ${WD[(S.day+LIB.loanDays)%7]} next week.`);openLoc('library')});
  $('#cl').onclick=()=>openLoc('library');
}

function readSession(){
  const L=S.loan,B=CATALOG[L.i];L.done++;advance(1);
  if(L.done>=L.need){
    const g=LIB.gainMin+rnd()*(LIB.gainMax-LIB.gainMin);gain('acu',g);if(B.skills)for(const k of B.skills)gain(k,g);
    L.done=L.need;(S.read=S.read||{})[L.i]=S.day;toast(`You finish ${B.title}.`);
  }else toast(`${B.title}: ${L.done}/${L.need}.`);
  closeOv();
}
const readAction=add=>{if(S.loan&&S.loan.done<S.loan.need)add(`Read ${CATALOG[S.loan.i].title}`,`${S.loan.done}/${S.loan.need} · takes this part of the day`,true,'',readSession)};
onPlace('home',readAction);
onPlace('park',readAction);
