/* Looks: random each life, fixed for life (clothes are bought separately).
   See docs/SPEC.txt → LOOKS. Height is kept in inches. */
const HAIR=['black','brown','blond','red'];
const FACE=['cute','average','rough'];

function newLooks(){
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  return {height:65+Math.floor(Math.random()*11),hair:pick(HAIR),face:pick(FACE)};
}

const feetIn=n=>`${Math.floor(n/12)}′${n%12}″`;
const looksText=L=>`${feetIn(L.height)}, ${L.hair} hair, ${L.face==="average"?"an":"a"} ${L.face} face`;
