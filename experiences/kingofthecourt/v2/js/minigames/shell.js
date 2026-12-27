/* Buttons for quick games: they answer on finger-down, not on release, and light up at once.
   keys: {'#id':what it does}. A click with detail 0 is the keyboard. */
function quickKeys(keys){
  for(const id in keys){const k=$(id);
    k.onpointerdown=e=>{e.preventDefault();k.classList.add('down');setTimeout(()=>k.classList.remove('down'),110);keys[id]()};
    k.onclick=e=>{if(e.detail===0)keys[id]()};k.oncontextmenu=e=>e.preventDefault()}
}
/* Shared minigame frame. How a job's game plays comes from your step on the ladder: step(job).game */
const COUNT=['no','one','two','three','four','five','six','seven','eight'],Count=n=>COUNT[n][0].toUpperCase()+COUNT[n].slice(1);
function mgShell(title,intro,go){openOv(`<h2>${title}</h2><p>${intro}</p><div class="row"><button class="pri" id="go">Begin</button></div>`);$('#go').onclick=go}
