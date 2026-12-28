/* HOMES: where you can live, humblest first. Real Chicago
   prices from the 1880s, set by the designer on 2026-12-27; sources are in docs/PROPOSALS.md.
   A day costs what a day cost then: monthly prices are divided into real weeks.
     is      labels for what living there says about you; what people make of each one is in data/family-views.js
     offers  what it adds to the life you can offer her, 0–10 with your pay (draft)
     at      the place on the map
     week    rent (board: with meals)
     coal    how much it burns on a winter night, next to a boarding house room
     ad      what the listing says it has, in a word or two each
     furniture  what this home needs on top of the last one's: bought once, yours to keep
     buy     ways to buy it: price, down (paid when you agree) and week, the payment. The rest
             of the price is what you owe. rate: yearly interest on it. No rate: the payment is
             all interest, so what you owe only falls if you pay extra at the bank. */
const HOMES={
 boarding:{is:['rents_a_room'],offers:0,n:'boarding house',
   ad:['Furnished room','Shared parlor','Shared dining room','Clean sheets weekly','Basin, bath extra','Meals optional'],
   at:'home',coal:1,week:2,board:5,
   waits:'The landlady is still waiting for her rent. She won’t wait past Sunday.',
   out:'Two Sundays without rent, and the landlady put your trunk on the street.'},
 cottage:{is:['rents_plain_rooms'],offers:.5,n:'cottage flat',
   ad:['2BR','Living room','Eat-in kitchen','Closets','Private entrance','Stove heat','Water in yard','Outdoor privy'],
   at:'bridgeport',coal:1.5,week:2.3,here:'You live here now, in a cottage flat.',
   furniture:{n:'a stove, a pine bed and bureau, a kitchen table and four chairs',price:22.85},
   waits:'The landlord is still waiting for his rent. He won’t wait past Sunday.',
   out:'Two Sundays without rent, and the landlord put your trunk on the street.'},
 apartment:{is:['rents_with_comforts'],offers:1,n:'apartment above the bakery',
   ad:['3BR','Parlor and dining room','Gas light','Hot water','Private bath','Kitchen range','Janitor'],
   at:'bakery',coal:2.5,week:8.65,here:'You live upstairs.',
   furniture:{n:'a parlor set, a dining table and six chairs',price:46},
   waits:'The landlord is still waiting for his rent. He won’t wait past Sunday.',
   out:'Two Sundays without rent, and the landlord put your trunk on the street.'},
 house:{is:['owns_home'],offers:1.5,n:'house in Bridgeport',
   ad:['3BR','2 floors','New build','Parlor and dining room','Closets','Yard','Stove heat'],
   at:'bridgeport',coal:3,here:'Your own house is here.',
   furniture:{n:'an oak bedroom set, a sideboard and a mirror',price:44},buy:[
   {how:'through a building and loan',price:1230,down:308,week:2.12,rate:.06},
   {how:'from the builder',price:1275,down:100,week:2.3}],
   waits:'The payment on your house is still owing. They won’t wait past Sunday.',
   out:'Two Sundays without a payment, and they took the house back.'},
 brick:{is:['owns_home','good_address'],offers:2.5,n:'brick house on the North Side',
   ad:['4BR','Private bath','Hot water','Parlor and sitting room','Fireplaces','Furnace heat, gas light','Pantry and cellar','Servants’ rooms in the attic'],
   at:'nearnorth',coal:4.5,here:'Your own house is here.',
   furniture:{n:'a walnut parlor set and two walnut bedroom sets',price:81},buy:[
   {how:'through a building and loan',price:6150,down:1537.5,week:10.64,rate:.06}],
   waits:'The payment on your house is still owing. They won’t wait past Sunday.',
   out:'Two Sundays without a payment, and they took the house back.'},
 mansion:{is:['owns_home','prairie_avenue'],offers:4,n:'mansion on Prairie Avenue',
   ad:['Library','Drawing room','Multiple baths','Hot water','Furnace heat','Gas and electric light','8 servants’ rooms','Carriage house and stable'],
   at:'prairie',coal:24,here:'Your own mansion is here.',
   furniture:{n:'mahogany for every room, the best in the catalogue',price:1396},buy:[
   {how:'with a mortgage',price:20000,down:5000,week:34.6,rate:.06}],
   waits:'The payment on your mansion is still owing. They won’t wait past Sunday.',
   out:'Two Sundays without a payment, and they took the mansion back.'}
};
