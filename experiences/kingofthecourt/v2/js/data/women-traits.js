/* Each woman's hidden card (see docs/SPEC.txt → HER VIEW OF YOU, WOMEN, HER ANSWER).
   Never shown to the player. Written by Claude; the designer has asked not to see them (the women are a surprise).
   ht        her height in inches (≤ 68)
   tall      height preference: 'tall' (> 7" taller), 'normal' (> 2"), or null
   hair      hair colors she prefers, or null (no preference)
   face      'cute' | 'average' | 'rough' | null
   dress     her own taste in your clothes: handsome ± per suit level (designer)
   w         attraction weights: handsome, charming, funny (sum 1)
   standing  her family's place in society, 0–10 (separate from wealth)
   money     her love for money, 0–10: how unwilling she is to give things up for love
   waits     days without a date before she stops waiting for you: short if she (or her family) is set
             on a wedding, long if she isn't looking for one (drafts)
   notLooking she isn't looking for a husband: when she's done waiting she stops seeing you and can be
             won back. Without it, she says yes to somebody else and is gone
   yes       her own bar: liking (0–10) she needs to say yes, from her character
   mind      what changes her mind: returns a new bar, or null
   dream     (some) what she aims for; she gives up her dream, not her current life
   wantsOut  (some) wants to leave her life behind; giving it up costs her nothing
   P         parents (what they make of work and homes: data/family-views.js): who, wealth (0–10), love for money (0–10), means they
             what else they value */
const TRAITS={
 greta:   {waits:24,standing:2,money:3,yes:8,mind:w=>hasNote(w,'bakery')?7:null,dress:{2:-1},ht:66,tall:'normal',hair:null,face:null,w:{h:.3,c:.2,f:.5},
           P:{who:'Heinrich Hoffmann, baker',wealth:3,love:4,values:'honest work, no gambling, the Lutheran church'}},
 nora:    {waits:18,standing:1,money:8,yes:7,dream:6,dress:{1:1,2:1},ht:64,tall:'normal',hair:['black','red'],face:'cute',w:{h:.45,c:.35,f:.2},
           P:{who:'the Quinns of Bridgeport',wealth:2,love:6,values:'the Catholic church'}},
 clara:   {waits:56,notLooking:1,standing:3,money:1,yes:9.5,mind:w=>hasNote(w,'secret')?7.5:null,ht:65,tall:null,hair:null,face:null,w:{h:.15,c:.25,f:.6},
           P:{who:'Mrs. Abernathy, her landlady (no family in Chicago)',wealth:2,love:2,values:'respectability'}},
 eleanor: {waits:35,standing:6,money:2,yes:8,wantsOut:1,mind:w=>hasNote(w,'runaway')?6.5:null,ht:67,tall:'tall',hair:null,face:'average',w:{h:.35,c:.3,f:.35},
           P:{who:'Walter Price, merchant',wealth:7,love:6,values:'business sense'}},
 vivienne:{waits:16,standing:10,money:3,yes:9,mind:w=>hasNote(w,'failing')?8:null,ht:68,tall:'tall',hair:['black','brown'],face:'average',w:{h:.4,c:.4,f:.2},
           P:{who:'Mrs. Ashford of Prairie Avenue',wealth:10,love:9,values:'society, an old name'}},
 hannah:  {waits:17,standing:1,money:2,yes:7.5,mind:w=>hasNote(w,'minnesota')?6.5:null,ht:68,tall:'tall',hair:null,face:'rough',w:{h:.35,c:.15,f:.5},
           P:{who:'her uncle Lars Lindqvist',wealth:3,love:4,values:'hard work, the Lutheran church'}},
 maggie:  {waits:26,standing:1,money:5,yes:8,mind:w=>S.gamN>0?10:hasNote(w,'tommyrocks')?7.5:null,ht:63,tall:'normal',hair:null,face:null,w:{h:.25,c:.25,f:.5},
           P:{who:'her mother, Mrs. Keane',wealth:2,love:6,values:'sobriety, no gambling, being good to Tommy'}},
 lillian: {waits:20,standing:4,money:4,yes:6.5,mind:w=>hasNote(w,'books')||hasNote(w,'stockyards')?6:null,ht:66,tall:'normal',hair:['blond','brown'],face:'cute',w:{h:.4,c:.35,f:.25},
           P:{who:'Big Ed Shaw, meatpacker',wealth:9,love:7,values:'self-made men, business'}},
 addie:   {waits:38,standing:5,money:4,yes:8.5,mind:w=>w.dates>=3?7.5:null,ht:65,tall:'normal',hair:null,face:null,w:{h:.25,c:.3,f:.45},
           P:{who:'Mr. and Mrs. Monroe',wealth:6,love:3,values:'character, education, the church'}},
 jo:      {waits:50,notLooking:1,standing:0,money:1,yes:8.5,mind:w=>S.clothes===2?9.5:hasNote(w,'notashamed')&&hasNote(w,'liesl')?7.5:null,ht:67,tall:null,hair:null,face:'rough',w:{h:.3,c:.2,f:.5},
           P:{who:'no family to speak of (she left home for the stage)',wealth:0,love:0,values:'—'}},
 isabel:  {waits:45,notLooking:1,standing:8,money:1,yes:9.5,mind:w=>hasNote(w,'kentucky')?8:null,ht:68,tall:'tall',hair:null,face:'rough',w:{h:.4,c:.15,f:.45},
           P:{who:'her father, Mr. Crane',wealth:9,love:6,values:'horsemanship, plain speaking'}}
};
