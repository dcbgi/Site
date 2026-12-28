/* Public Library (see docs/SPEC.txt → PUBLIC LIBRARY).
   Free to borrow. A loan lasts one week. A book takes 2–5 reading sessions
   (fixed per book). Read at home or in Lincoln Park, any time of day; each
   session takes that part of the day. Finishing raises Acumen 0.25–0.45;
   a skill book raises its skill(s) by the same. Returning a book unfinished
   resets its progress. Late books cost 1¢ a day, paid on return.
   University books need school, which v2 leaves out; for now they count like
   any other book. One book out at a time (draft). */
const bookName=i=>`${CATALOG[i].title}${CATALOG[i].author?' by '+CATALOG[i].author:''}`;
const LIB=TUNING.library;
/* Finished books, including one read but not yet returned. */
const hasRead=i=>!!(S.read&&S.read[i]!=null||S.loan&&S.loan.i===i&&S.loan.done>=S.loan.need);
const bookLen=i=>{S.bookLen=S.bookLen||{};return S.bookLen[i]=S.bookLen[i]||LIB.sessionsMin+Math.floor(rnd()*(LIB.sessionsMax-LIB.sessionsMin+1))};

onPlace('library',add=>{
  const shut=closed('library');if(shut)return add.notice('The library is closed',shut);
  if(S.loan){
    const late=Math.max(0,S.day-S.loan.due),fee=late*LIB.lateFeePerDay;
    add(`Return ${CATALOG[S.loan.i].title}`,`${readSoFar()} read${late?` · ${late} day${late>1?'s':''} late, ${Math.round(fee*100)}¢`:''} · no time taken`,{money:fee},()=>{
      const unfinished=S.loan.done<S.loan.need;S.loan=null;toast(unfinished?'Returned. Your place in it is lost.':'Returned.');openLoc('library')});
  }
  add('Browse the shelves','Free to borrow · one week',{no_book_out:true},()=>libraryShelves());
});

/* One tab per kind of book: university books by subject, then the rest. */
function libraryShelves(tab){
  const x=swipeAt();
  const on=CATALOG.map((b,i)=>[b,i]).filter(([b])=>b.year<=year());
  const kind=b=>b.kind==='uni'?b.major:b.kind==='skill'?'Self-improvement':'Popular';
  const tabs=[...new Set(on.map(([b])=>kind(b)))];if(!tabs.includes(tab))tab=tabs[0];
  openOv(`<h2>The shelves</h2><div class="ui-tabs ui-swipe">${tabs.map(t=>`<button data-t="${t}" class="${t===tab?'is-selected':''}">${t}</button>`).join('')}</div><div class="ui-options">${on.filter(([b])=>kind(b)===tab).map(([b,i])=>`<button data-b="${i}">${b.title}${b.author?`<small class="ui-muted"> — ${b.author}</small>`:''}${hasRead(i)?'<small class="library-read">✓ Read</small>':''}</button>`).join('')}</div><div class="ui-row"><button id="cl">Back</button></div>`);
  keepSwipe(x);
  $('#ovc').querySelectorAll('[data-t]').forEach(el=>el.onclick=()=>libraryShelves(el.dataset.t));
  $('#ovc').querySelectorAll('[data-b]').forEach(el=>el.onclick=()=>{const i=+el.dataset.b;S.loan={i,due:S.day+LIB.loanDays,need:bookLen(i),done:0};toast(`Borrowed ${CATALOG[i].title}. Due back ${dayOf(S.day+LIB.loanDays).name} next week.`);openLoc('library')});
  $('#cl').onclick=()=>openLoc('library');
}

function readSession(){
  const L=S.loan,B=CATALOG[L.i];if(S.blk===3){L.done+=.5;S.readNight=S.day}else{L.done++;advance(1)}
  if(L.done>=L.need){
    const g=LIB.gainMin+rnd()*(LIB.gainMax-LIB.gainMin);gain('acu',g);if(B.skills)for(const k of B.skills)gain(k,g);
    L.done=L.need;(S.read=S.read||{})[L.i]=S.day;toast(`You finish ${B.title}.`);
  }else toast(`${B.title}: ${readSoFar()}.`);
  closeOv();
}
const readSoFar=()=>{const n=S.loan.done,w=Math.floor(n);return `${n%1?(w||'')+'½':w}/${S.loan.need}`};
const readAction=add=>{if(S.loan&&S.loan.done<S.loan.need)add(`Read ${CATALOG[S.loan.i].title}`,`${readSoFar()} · ${S.blk===3?'half a sitting by candlelight, once a night':'takes this part of the day'}`,S.blk===3?ITEMS.night_reading:{},()=>readSession())};
/* At home it's on the home menu (systems/places.js). */
onPlace('park',readAction);
