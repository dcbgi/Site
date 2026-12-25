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
   yes       her own bar: liking (0–10) she needs to say yes, from her character
   mind      what changes her mind: returns a new bar, or null
   dream     (some) what she aims for; she gives up her dream, not her current life
   wantsOut  (some) wants to leave her life behind; giving it up costs her nothing
   P.rank    how her family ranks careers, lowest to highest (their own taste)
   P.job     the lowest career they accept; P.home the lowest home they accept
   P         parents: who, wealth (0–10), love for money (0–10), means they
             what else they value */
const TRAITS={
 greta:   {standing:2,money:3,yes:8,mind:w=>hasNote(w,'bakery')?7:null,dress:{2:-1},ht:66,tall:'normal',hair:null,face:null,w:{h:.3,c:.2,f:.5},
           P:{rank:['brawl','trade','bartend','clerk','dock','telegraph','smithy','druggist','professor','architect','doctor','lawyer'],job:'dock',home:'boarding',who:'Heinrich Hoffmann, baker',wealth:3,love:4,values:'honest work, no gambling, the Lutheran church'}},
 nora:    {standing:1,money:8,yes:7,dream:6,dress:{1:1,2:1},ht:64,tall:'normal',hair:['black','red'],face:'cute',w:{h:.45,c:.35,f:.2},
           P:{rank:['brawl','bartend','dock','smithy','telegraph','clerk','trade','druggist','professor','architect','doctor','lawyer'],job:'smithy',home:'boarding',who:'the Quinns of Bridgeport',wealth:2,love:6,values:'the Catholic church'}},
 clara:   {standing:3,money:1,yes:9.5,mind:w=>hasNote(w,'secret')?7.5:null,ht:65,tall:null,hair:null,face:null,w:{h:.15,c:.25,f:.6},
           P:{rank:['brawl','bartend','trade','dock','smithy','clerk','telegraph','druggist','architect','doctor','lawyer','professor'],job:'dock',home:'boarding',who:'Mrs. Abernathy, her landlady (no family in Chicago)',wealth:2,love:2,values:'respectability'}},
 eleanor: {standing:6,money:2,yes:8,wantsOut:1,mind:w=>hasNote(w,'runaway')?6.5:null,ht:67,tall:'tall',hair:null,face:'average',w:{h:.35,c:.3,f:.35},
           P:{rank:['brawl','bartend','dock','smithy','clerk','telegraph','professor','druggist','trade','architect','doctor','lawyer'],job:'trade',home:'apartment',who:'Walter Price, merchant',wealth:7,love:6,values:'business sense'}},
 vivienne:{standing:10,money:3,yes:9,mind:w=>hasNote(w,'failing')?8:null,ht:68,tall:'tall',hair:['black','brown'],face:'average',w:{h:.4,c:.4,f:.2},
           P:{rank:['brawl','bartend','dock','smithy','clerk','telegraph','druggist','trade','professor','architect','doctor','lawyer'],job:'lawyer',home:'mansion',who:'Mrs. Ashford of Prairie Avenue',wealth:10,love:9,values:'society, an old name'}},
 hannah:  {standing:1,money:2,yes:7.5,mind:w=>hasNote(w,'letter')?6.5:null,ht:68,tall:'tall',hair:null,face:'rough',w:{h:.35,c:.15,f:.5},
           P:{rank:['brawl','trade','bartend','clerk','telegraph','dock','smithy','druggist','professor','architect','doctor','lawyer'],job:'dock',home:'boarding',who:'her uncle Lars Lindqvist',wealth:3,love:4,values:'hard work, the Lutheran church'}},
 maggie:  {standing:1,money:5,yes:8,mind:w=>S.gamN>0?10:hasNote(w,'tommyrocks')?7.5:null,ht:63,tall:'normal',hair:null,face:null,w:{h:.25,c:.25,f:.5},
           P:{rank:['bartend','brawl','trade','dock','smithy','clerk','telegraph','druggist','professor','architect','doctor','lawyer'],job:'dock',home:'boarding',who:'her mother, Mrs. Keane',wealth:2,love:6,values:'sobriety, no gambling, being good to Tommy'}},
 lillian: {standing:4,money:4,yes:6.5,mind:w=>hasNote(w,'numbers')||hasNote(w,'stockyards')?6:null,ht:66,tall:'normal',hair:['blond','brown'],face:'cute',w:{h:.4,c:.35,f:.25},
           P:{rank:['professor','bartend','clerk','telegraph','brawl','dock','smithy','druggist','architect','doctor','lawyer','trade'],job:'trade',home:'apartment',who:'Big Ed Shaw, meatpacker',wealth:9,love:7,values:'self-made men, business'}},
 addie:   {standing:5,money:4,yes:8.5,mind:w=>w.dates>=3?7.5:null,ht:65,tall:'normal',hair:null,face:null,w:{h:.25,c:.3,f:.45},
           P:{rank:['brawl','bartend','trade','dock','smithy','clerk','telegraph','architect','druggist','lawyer','professor','doctor'],job:'telegraph',home:'cottage',who:'Mr. and Mrs. Monroe',wealth:6,love:3,values:'character, education, the church'}},
 jo:      {standing:0,money:1,yes:8.5,mind:w=>S.clothes===2?9.5:hasNote(w,'notashamed')&&hasNote(w,'envelope')?7.5:null,ht:67,tall:null,hair:null,face:'rough',w:{h:.3,c:.2,f:.5},
           P:{rank:[],job:'',home:'boarding',who:'no family to speak of (she left home for the stage)',wealth:0,love:0,values:'—'}},
 isabel:  {standing:8,money:1,yes:9.5,mind:w=>hasNote(w,'kentucky')?8:null,ht:68,tall:'tall',hair:null,face:'rough',w:{h:.4,c:.15,f:.45},
           P:{rank:['bartend','clerk','telegraph','professor','dock','brawl','smithy','druggist','architect','doctor','lawyer','trade'],job:'trade',home:'house',who:'her father, Mr. Crane',wealth:9,love:6,values:'horsemanship, plain speaking'}}
};
