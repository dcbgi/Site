/* The beer garden, spring to autumn. A nickel buys a beer and a table. Saturday evenings have a
   program that changes each week; Sunday afternoons have a band and dancing, the day Chicago's
   German families went. */
const BEER_PROGRAM=[
  {n:'Brass band concert',txt:'A brass band under the trees, playing marches first and waltzes once the lamps are lit.'},
  {n:'Singing society concert',txt:'Forty men with beer mugs sing in four parts. By the third song the tables are singing too.'},
  {n:'Shooting match',txt:'The rifle club shoots at a painted wooden eagle. The man who brings it down is carried round the garden.'},
  {n:'Lantern festival',txt:'Paper lanterns in every tree, a merry-go-round, and children up far too late.'}
];
/* Counted in open seasons (three a year), so each one comes round in every season. */
const beerProgram=()=>BEER_PROGRAM[(today().years*NOT_WINTER.length+season())%BEER_PROGRAM.length];
onPlace('beer',add=>{
  const P=beerProgram(),sub=x=>`${priceOf(x)} for a beer and a table`;
  add('Have a beer',`${priceOf('beer')} · takes this part of the day`,ITEMS.beer,()=>{advance(1);toast('Cold lager under the trees.');closeOv()});
  add(P.n,`${sub('beer_concert')} · takes the evening`,ITEMS.beer_concert,()=>{advance(1);choose(P.n,P.txt,[{t:'Continue',f:closeOv}])});
  add('Sunday dancing',`${sub('beer_dance')} · takes the afternoon`,ITEMS.beer_dance,()=>{advance(1);gain('cha',.1);choose('Sunday dancing','The band plays on a plank floor between the tables. Grandmothers dance with grandsons, and nobody sits for long.',[{t:'Continue',f:closeOv}])});
});
