/* CIRCUMSTANCE CHECKS: can you do this, as things stand? No dice. (Dice are in rolls.js.)
   Anything that needs something lists what it needs, like {open:'bakery',money:.2}:
   rows in ITEMS, choices in a conversation (needs), a date (dateNeeds).
   circumstanceCheck(needs) gives back a named result:
     {pass:true,  outcome:'circumstance_check_pass'}
     {pass:false, outcome:'circumstance_check_fail_insufficientfunds', why:'You need 20¢.'}
   At a place, a failure greys the action out and shows why. On a date, the outcome's row in
   OUTCOMES says what happens next. */

/* Each kind of need: what its failure is called, whether it's met, what you're told, and
   what you give up by going ahead (pay), if anything. */
const NEEDS={
 open:        {fail:'closed',            met:x=>!closed(x),                 say:x=>closed(x)},
 shift:       {fail:'noshift',           met:k=>!noShift(k,S.day,S.blk),    say:k=>noShift(k,S.day,S.blk)},
 before:      {fail:'toolate',           met:b=>S.blk<b,                    say:()=>'Too late, the water’s cold.'},
 whole_day:   {fail:'toolate',           met:()=>S.blk===0,                say:()=>'It takes the whole day. Start in the morning.'},
 gym_free:    {fail:'gymbusy',           met:ev=>!ev,                       say:ev=>`The gym is in use tonight (${ev.n.toLowerCase()}).`},
 hiring:      {fail:'nothiring',         met:k=>S.open[k]>=S.day,           say:()=>'No help wanted right now.'},
 muscle:      {fail:'tooweak',           met:n=>sk('mig')>=n,               say:()=>'The smith wants a man with more muscle on him.'},
 unhurt:      {fail:'injured',           met:()=>!injuredBlock(),           say:()=>injuredBlock()},
 clean:       {fail:'ungroomed',         met:n=>S.clean>=n,                 say:()=>'You’re too dirty.'},
 dirty:       {fail:'alreadyclean',      met:()=>S.clean<100,               say:()=>'You’re already clean.'},
 dressed:     {fail:'underdressed',      met:n=>(S.clothes||0)>=n,          say:()=>'You aren’t dressed for it.'},
 plainer_than:{fail:'alreadyowned',      met:n=>(S.clothes||0)<n,           say:()=>'You already dress at least this well.'},
 no_paper_yet:{fail:'alreadyowned',      met:()=>S.paper!==S.day,           say:()=>'You already have today’s paper.'},
 not_buying:  {fail:'alreadyowned',      met:()=>!(S.moving||{}).loan,          say:()=>'You’ve already signed for a home. You move in once Sunday’s rent is paid.'},
 earlier_sets:{fail:'nofurniture',       met:n=>setsOwned()>=n,                 say:()=>'Buy the set before it first.'},
 furnished:   {fail:'nofurniture',       met:n=>setsOwned()>=n,                 say:()=>'Furnish the home you have first. The State Street store sells furniture.'},
 no_book_out: {fail:'alreadyborrowed',   met:()=>!S.loan,                   say:()=>'You already have a book out. One at a time.'},
 candle:      {fail:'toolate',           met:()=>S.readNight!==S.day,       say:()=>'Your candle has burned down. No more tonight.'},
 no_date_with:{fail:'datealreadyset',    met:id=>!hasDate(id),              say:id=>`You already have a date set with ${WOMEN[id].first}.`},
 reputation:  {fail:'poorreputation',    met:n=>S.rep>n,                    say:()=>'Your name isn’t good enough.'},
 gambled_max: {fail:'gambler',           met:n=>S.gamN<=n,                  say:()=>'You gamble.'},
 traded_max:  {fail:'speculator',        met:n=>(S.jobs.trade||0)<=n,       say:()=>'You trade on the Board.'},
 item:        {fail:'noitem',            met:k=>S.inv[k]>0,                 say:()=>'You have none.',              pay:k=>{S.inv[k]--}},
 money:       {fail:'insufficientfunds', met:n=>hasCash(n),                 say:n=>`You need ${price(n)}.`,       pay:n=>spend(n)},
 savings:     {fail:'insufficientfunds', met:n=>worth()+HALF_CENT>=n,       say:n=>`You need ${price(n)}.`,       pay:n=>spendSavings(n)},
 /* You need to have it, but it isn't taken from you. */
 holds:       {fail:'insufficientfunds', met:n=>hasCash(n),                 say:n=>`You need at least ${price(n)}.`},
 has_saved:   {fail:'insufficientfunds', met:n=>worth()+HALF_CENT>=n,       say:n=>`You need at least ${price(n)}.`},
 banked:      {fail:'insufficientfunds', met:n=>S.bank+HALF_CENT>=n,        say:n=>`You need ${price(n)} in the bank.`}
};
const needValue=v=>typeof v==='function'?v():v;

/* prefix: whose check it is, when its failures lead somewhere of their own ('date_'). */
function circumstanceCheck(needs={},prefix=''){
  for(const k in needs){const N=NEEDS[k],v=needValue(needs[k]);
    if(!N.met(v))return {pass:false,outcome:`${prefix}circumstance_check_fail_${N.fail}`,why:N.say(v)}}
  return {pass:true,outcome:`${prefix}circumstance_check_pass`,why:''};
}
const can=needs=>circumstanceCheck(needs).pass;
/* Going ahead: hand over whatever the needs cost. */
function payFor(needs={}){for(const k in needs)if(NEEDS[k].pay)NEEDS[k].pay(needValue(needs[k]))}

/* What follows a check, of either sort. Both sides are written where the check is made. */
const follow=(check,{pass,fail})=>{const f=check.pass?pass:fail;return f&&f(check)};
/* Check, and if it passes, pay and go ahead. */
const attempt=(needs,{pass,fail})=>follow(circumstanceCheck(needs),{pass:c=>{payFor(needs);return pass(c)},fail});
/* What a row costs, in words: "20¢" or "$1.50". */
const price=n=>n<1?Math.round(n*100)+'¢':fmt(n);
const priceOf=item=>price(needValue(ITEMS[item].money));
