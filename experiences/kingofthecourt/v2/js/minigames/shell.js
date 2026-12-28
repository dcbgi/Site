/* Buttons for quick games: they answer on finger-down, not on release, and light up at once.
   keys: {'#id':what it does}. A click with detail 0 is the keyboard. */
function quickKeys(keys){
  for(const id in keys){const k=$(id);
    k.onpointerdown=e=>{e.preventDefault();k.classList.add('is-down');setTimeout(()=>k.classList.remove('is-down'),110);keys[id]()};
    k.onclick=e=>{if(e.detail===0)keys[id]()};k.oncontextmenu=e=>e.preventDefault()}
}
/* One bar you slide a thumb along. slideBar() is the markup; slider(move) wires it up and calls move(x) with
   x from -1 (left end) to 1 (right end). rest:true springs back to the middle when you let go. */
const slideBar=label=>`<div class="game-slider" id="sl" role="slider" tabindex="0" aria-label="${label}" aria-valuemin="-1" aria-valuemax="1" aria-valuenow="0"><b></b></div>`;
function slider(move,rest){
  const el=$('#sl'),knob=el.querySelector('b');let x=0;
  const to=v=>{x=Math.max(-1,Math.min(1,v));knob.style.left=50+x*40+'%';el.setAttribute('aria-valuenow',x.toFixed(2));move(x)};
  const at=e=>{const r=el.getBoundingClientRect();to(((e.clientX-r.left)/r.width-.5)/.4)};
  el.onpointerdown=e=>{e.preventDefault();try{el.setPointerCapture(e.pointerId)}catch(_){}el.classList.add('is-down');at(e)};
  el.onpointermove=e=>{if(el.classList.contains('is-down'))at(e)};
  el.onpointerup=el.onpointercancel=()=>{el.classList.remove('is-down');if(rest)to(0)};
  el.onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();to(x+d/3)}};
  to(0);
}
/* Shared minigame frame. How a job's game plays comes from your step on the ladder: step(job).game */
const COUNT=['no','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen'],Count=n=>COUNT[n][0].toUpperCase()+COUNT[n].slice(1);
/* Pay for games where you can spoil things: none is a perfect score, one costs little, it gets worse faster, and
   `lost` of them is the lowest pay. */
const missScore=(missed,lost)=>Math.max(0,1-(missed/lost)**2);
/* How the day went: rows of [went well, what happened], then on to being paid. */
function dayTally(rows,next){
  openOv(`<h2>The day’s work</h2><ul class="game-tally">${rows.map(([ok,t])=>`<li class="${ok?'is-right':'is-wrong'}">${ok?'✓':'✕'} ${t}</li>`).join('')}</ul><div class="ui-row"><button class="ui-primary" id="cont2">Continue</button></div>`);
  $('#cont2').onclick=next}
function mgShell(title,intro,go){openOv(`<h2>${title}</h2><p>${intro}</p><div class="ui-row"><button class="ui-primary" id="go">Begin</button></div>`);$('#go').onclick=go}
