/* ITEMS: everything you can buy or pay to do at a place, one row each. A row lists what
   you need for it (the kinds are in NEEDS, systems/circumstances.js); money is the price,
   charged when you press it. Order matters: the first need you don't meet is the reason shown.
   Prices are written here and nowhere else. Gifts have theirs in GIFTS, outings in VENUES. */
const PAPER_PRICES=[[1888,.02],[1919,.01],[1937,.02],[1947,.03],[Infinity,.05]];   // [before this year, price]
const COAL_WEEK=.7;   // for a boarding house room; a bigger home burns more (data/homes.js)
const ITEMS={
 wash_at_basin:   {before:3},
 bath_and_laundry:{dirty:true,money:.15},
 own_tub:         {dirty:true},
 newspaper:       {no_paper_yet:true,money:()=>PAPER_PRICES.find(([y])=>year()<y)[1]},
 groceries_week:  {open:'store',money:1.5},
 /* half a session by candlelight, once a night */
 night_reading:   {candle:true},
 bread:           {open:'bakery',money:.2},
 trading_floor:   {open:'trade',banked:10},
 saloon_tables:   {open:'saloon',holds:.25},
 poker_hand:      {holds:.5},
 pool_table:      {open:'saloon',money:TUNING.pool.price},
 opera_tickets:   {open:'boxoffice',money:3},
 opera_seat:      {open:'operashow',money:.75},
 coal_week:       {open:'coal',money:()=>todays(COAL_WEEK*coalUse())},
 beer:            {open:'beer',money:.05},
 beer_concert:    {open:'beerconcert',money:.05},
 beer_dance:      {open:'beerdance',money:.05},
 lecture:         {open:'lecture',money:.1},
 ice_cream:       {open:'ice',money:.1},
 races:           {open:'races',holds:.25},
 theater_show:    {open:'theater',money:.5},
 turner_dance:    {money:TUNING.turner.priceDance},
 turner_lecture:  {money:TUNING.turner.priceLecture},
 laudanum:        {money:TUNING.injury.laudanumCost},
 sweat_it_out:    {whole_day:true},
 laudanum_habit:  {money:.4}
};
/* A plain number is the starting price: it rises with the years (systems/economy.js). */
for(const k in ITEMS){const n=ITEMS[k].money;if(typeof n==='number')ITEMS[k].money=()=>todays(n)}
