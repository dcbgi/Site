/* HOMES: where you can live, humblest first (families judge by this order). Real Chicago
   prices from the 1880s, set by the designer on 2026-12-27; sources are in docs/PROPOSALS.md.
   A game week is a season, so everything weekly here is three months' worth.
     at      the place on the map
     week    rent (board: with meals)
     buy     ways to buy it: price, down (paid when you agree), week, and weeks until it's
             paid off. No weeks: the payments only cover the interest, so they never end.
   Where the real figure is a range, this is the middle of it. */
const HOMES={
 boarding:{n:'boarding house',at:'home',week:39,board:78,
   waits:'The landlady is still waiting for her rent. She won’t wait past Sunday.',
   out:'Two Sundays without rent, and the landlady put your trunk on the street.'},
 cottage:{n:'cottage flat',at:'bridgeport',week:30,here:'You live here now, in a cottage flat.',
   waits:'The landlord is still waiting for his rent. He won’t wait past Sunday.',
   out:'Two Sundays without rent, and the landlord put your trunk on the street.'},
 apartment:{n:'apartment above the bakery',at:'bakery',week:112.5,here:'You live upstairs.',
   waits:'The landlord is still waiting for his rent. He won’t wait past Sunday.',
   out:'Two Sundays without rent, and the landlord put your trunk on the street.'},
 house:{n:'house in Bridgeport',at:'bridgeport',here:'Your own house is here.',buy:[
   {how:'through a building and loan',price:1230,down:308,week:28,weeks:47},
   {how:'from the builder',price:1275,down:100,week:30}],
   waits:'The payment on your house is still owing. They won’t wait past Sunday.',
   out:'Two Sundays without a payment, and they took the house back.'},
 mansion:{n:'mansion on Prairie Avenue',at:'prairie',here:'Your own mansion is here.',buy:[
   {how:'with a mortgage',price:20000,down:5000,week:450,weeks:47}],
   waits:'The payment on your mansion is still owing. They won’t wait past Sunday.',
   out:'Two Sundays without a payment, and they took the mansion back.'}
};
