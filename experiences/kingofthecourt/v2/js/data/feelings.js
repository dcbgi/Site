/* HOW EACH WOMAN FEELS: one entry per woman, in js/data/feelings/. Not shown to the player.
   lines    every line she can hear → [courtship, charm, funny, why]. Two women never
            feel the same about a shared line. The why is for whoever writes more lines.
   gifts    loved (one), liked, hated. Every gift is in exactly one.
   outings  loved, hated. Anything else is neutral.
   answers  what she says when you ask about each gift (the questions: POINTS in courting/gifts.js)
   asks     questions that need putting to her differently
   thanks   what she says when you give it to her; again: when she has one from you */
const FEELINGS={};
const feelingAbout=(id,o)=>{const [court=0,charm=0,funny=0]=FEELINGS[id].lines[o.line]||[];return {court,charm,funny}};
const feelingSize=f=>Math.abs(f.court)+Math.abs(f.charm)+Math.abs(f.funny);
const feelingSum=f=>(f.court||0)+(f.charm||0)+(f.funny||0);
const howSheFinds=(id,what,x)=>['loved','liked','hated'].find(k=>[].concat(FEELINGS[id][what][k]||[]).includes(x))||'neutral';
