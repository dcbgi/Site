/* HOW EACH WOMAN FEELS: one entry per woman, in js/data/feelings/. Not shown to the player.
   lines    every line she can hear → [courtship, charm, funny, why]. Two women never
            feel the same about a shared line. The why is for whoever writes more lines.
   gifts    loved (one), liked, hated. Every gift is in exactly one.
   outings  loved, hated. Anything else is neutral.
   hints    three ways each gift can come up, by something she says or does
   thanks   what she says when you give it to her
   A woman without an entry still uses the old scoring (e: and tags on the choice,
   gift categories, PREF) until it's her turn. */
const FEELINGS={};
const feels=id=>FEELINGS[id];
const feelingAbout=(id,o)=>{const [court=0,charm=0,funny=0]=feels(id).lines[o.line]||[];return {court,charm,funny}};
const feelingSize=f=>Math.abs(f.court)+Math.abs(f.charm)+Math.abs(f.funny);
const feelingSum=f=>(f.court||0)+(f.charm||0)+(f.funny||0);
const howSheFinds=(id,what,x)=>['loved','liked','hated'].find(k=>[].concat(feels(id)[what][k]||[]).includes(x))||'neutral';
