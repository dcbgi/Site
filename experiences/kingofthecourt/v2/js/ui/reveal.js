/* Reveal of a hidden check (see docs/SPEC.txt → ROLLS):
   the chosen option blinks green (success) or red (failure); on a failure the
   option picked for you at random then lights up. Then `then()` runs. */
function reveal(chosenEl,ok,pickedEl,then){
  const box=chosenEl.parentElement;
  box.querySelectorAll('button').forEach(b=>b.disabled=true);
  chosenEl.classList.add(ok?'rv-ok':'rv-bad');
  setTimeout(()=>{
    if(!ok&&pickedEl){pickedEl.classList.add('rv-pick');setTimeout(then,1100)}
    else then();
  },1000);
}

/* Tag shown on an option that rests on chance: only the skill's name, or a
   note that it might fail. */
const chkTag=k=>`<span class="chk">${k?SK[k]:'Might fail'}</span> `;
