/* HOMES: where you can live, humblest first (families judge by this order). Real Chicago
   prices from the 1880s, set by the designer on 2026-12-27; sources are in docs/PROPOSALS.md.
   A day costs what a day cost then: monthly prices are divided into real weeks.
     at      the place on the map
     week    rent (board: with meals)
     coal    how much it burns on a winter night, next to a boarding house room
     ad      what the listing says: one line, then what the place has
     furniture  what this home needs on top of the last one's: bought once, yours to keep
     buy     ways to buy it: price, down (paid when you agree) and week, the payment. The rest
             of the price is what you owe. rate: yearly interest on it. No rate: the payment is
             all interest, so what you owe only falls if you pay extra at the bank. */
const HOMES={
 boarding:{n:'boarding house',
   ad:['Furnished room for a single gentleman.','A bed, a washstand and a lamp','Clean sheets once a week','A parlor and dining room shared with the other boarders','A basin to wash at, and a bath for a few cents','Meals at the common table, if wanted'],
   at:'home',coal:1,week:2,board:5,
   waits:'The landlady is still waiting for her rent. She won’t wait past Sunday.',
   out:'Two Sundays without rent, and the landlady put your trunk on the street.'},
 cottage:{n:'cottage flat',
   ad:['Four rooms, suited to a workingman.','A kitchen, a living room and two bedrooms','A closet to each bedroom','A door of your own and nobody’s landlady','Heated by stove, lit by lamp','Water and the privy are in the yard'],
   at:'bridgeport',coal:1.5,week:2.3,here:'You live here now, in a cottage flat.',
   furniture:{n:'a stove, a bedroom set, a kitchen table and four chairs',price:33.85},
   waits:'The landlord is still waiting for his rent. He won’t wait past Sunday.',
   out:'Two Sundays without rent, and the landlord put your trunk on the street.'},
 apartment:{n:'apartment above the bakery',
   ad:['A first-class flat of seven rooms. All modern improvements.','A parlor, dining room, kitchen and bedrooms','Gas light in every room','A bathroom, with hot water','A range in the kitchen','A janitor in the building'],
   at:'bakery',coal:2.5,week:8.65,here:'You live upstairs.',
   furniture:{n:'a parlor set, a dining table and six chairs',price:46},
   waits:'The landlord is still waiting for his rent. He won’t wait past Sunday.',
   out:'Two Sundays without rent, and the landlord put your trunk on the street.'},
 house:{n:'house in Bridgeport',
   ad:['A new two-story house of seven rooms, on its own lot.','Four rooms below and three above','A parlor, a dining room and a kitchen','Closets throughout','Your own front steps and back yard','Heated by stoves'],
   at:'bridgeport',coal:3,here:'Your own house is here.',
   furniture:{n:'an oak bedroom set, a sideboard and a mirror',price:44},buy:[
   {how:'through a building and loan',price:1230,down:308,week:2.12,rate:.06},
   {how:'from the builder',price:1275,down:100,week:2.3}],
   waits:'The payment on your house is still owing. They won’t wait past Sunday.',
   out:'Two Sundays without a payment, and they took the house back.'},
 mansion:{n:'mansion on Prairie Avenue',
   ad:['A gentleman’s residence on the finest street in the city.','A drawing room, a library and a dining room for twenty','Several bathrooms, with hot water','Furnace heat in every room','Gas light, and wired for electric light','Eight bedrooms for the servants','A carriage house and stable'],
   at:'prairie',coal:24,here:'Your own mansion is here.',
   furniture:{n:'mahogany for every room, the best in the catalogue',price:1396},buy:[
   {how:'with a mortgage',price:20000,down:5000,week:34.6,rate:.06}],
   waits:'The payment on your mansion is still owing. They won’t wait past Sunday.',
   out:'Two Sundays without a payment, and they took the mansion back.'}
};
