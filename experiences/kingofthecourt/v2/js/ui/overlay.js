/* ---------- overlay ---------- */
function openOv(html){$('#ovc').innerHTML=html;$('#ov').classList.add('open');ovOpen=true;$('#ovc').scrollTop=0;logScreen();
  /* the bug button, in the corner of every pop-up */
  const b=$('#bBug').cloneNode(true);b.id='ovBug';b.onclick=bugReport;$('#ovc').append(b)}
function closeOv(){$('#ov').classList.remove('open');ovOpen=false;autosave();render()}
function choose(title,text,btns){
  openOv(`<h2>${title}</h2><p>${text}</p><div class="row">${btns.map((b,i)=>`<button data-i="${i}" class="${i===0?'pri':''}" ${can(b.needs)?'':'disabled'}>${b.t}</button>`).join('')}</div>`);
  $('#ovc').querySelectorAll('[data-i]').forEach(el=>el.onclick=()=>btns[+el.dataset.i].f(el));
}
/* A row of tabs you swipe sideways (library shelves, the store). Take swipeAt() before
   redrawing, then keepSwipe(x): it stays where it was, with the open tab in view. */
const swipeAt=()=>$('#ovc .swipe')?.scrollLeft||0;
function keepSwipe(x){const row=$('#ovc .swipe'),on=row.querySelector('.sel');row.scrollLeft=x;
  row.scrollLeft=Math.max(Math.min(row.scrollLeft,on.offsetLeft-row.offsetLeft-30),on.offsetLeft-row.offsetLeft+on.offsetWidth+30-row.clientWidth)}
