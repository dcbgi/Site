/* ---------- overlay ---------- */
function openOv(html){$('#ovc').innerHTML=html;$('#ov').classList.add('open');ovOpen=true;$('#ovc').scrollTop=0;logScreen()}
function closeOv(){$('#ov').classList.remove('open');ovOpen=false;render()}
function choose(title,text,btns){
  openOv(`<h2>${title}</h2><p>${text}</p><div class="row">${btns.map((b,i)=>`<button data-i="${i}" class="${i===0?'pri':''}">${b.t}</button>`).join('')}</div>`);
  $('#ovc').querySelectorAll('[data-i]').forEach(el=>el.onclick=()=>btns[+el.dataset.i].f(el));
}
