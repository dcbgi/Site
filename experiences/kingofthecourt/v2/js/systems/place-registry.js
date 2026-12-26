/* Extra place actions added by the place modules in js/places/.
   Each module registers: onPlace('saloon', add=>{ add(label,sub,needs,run) }). */
const PLACE_ACTIONS={};
const onPlace=(id,f)=>{(PLACE_ACTIONS[id]=PLACE_ACTIONS[id]||[]).push(f)};
