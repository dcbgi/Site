/* What the public lectures are about: a new subject every week, in this order. The name is how
   you'd say it (a lecture on …). What each woman makes of one is marked with it (on) in her
   own file: VIEWS and THERE. */
const LECTURES={electricity:'electricity',fossils:'fossils',astronomy:'the stars',telephone:'the telephone',arctic:'the Arctic'};
const lectureOn=()=>{const all=Object.keys(LECTURES);return all[Math.floor(S.day/7)%all.length]};
