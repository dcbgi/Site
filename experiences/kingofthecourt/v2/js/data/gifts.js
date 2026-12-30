/* Gifts. kind: its tab at the store. at: sold somewhere else.
   likes: what liking it says about her (her notes say Loves, Likes or Can't stand this).
   usedUp: it's been eaten, or worn out, so she can't send it back.
   What each woman makes of them is in FEELINGS. */
const GIFTS={
 novel:{n:'A romance novel',likes:'reading romances',p:.6,kind:'Books'},
 cook:{n:'A cookbook',likes:'cooking',p:1,kind:'Books'},
 sci:{n:'A book on geology',likes:'science and rocks',p:1.5,kind:'Books'},
 western:{n:'A dime-novel western',likes:'cowboy stories',p:.1,kind:'Books'},
 poetry:{n:'A rare book of poetry',likes:'poetry',p:5,kind:'Books'},
 ribbon:{n:'A length of silk ribbon',likes:'ribbons',p:.3,kind:'Fashion'},
 gloves:{n:'Fine kid gloves',likes:'fine gloves',p:2.5,kind:'Fashion'},
 perfume:{n:'French perfume',likes:'perfume',p:3,kind:'Fashion'},
 brooch:{n:'A cameo brooch',likes:'jewelry',p:3.5,kind:'Fashion'},
 hat:{n:'A fashionable hat',likes:'fashionable hats',p:4,kind:'Fashion'},
 peppermint:{n:'A bag of peppermint sticks',likes:'peppermints',p:.05,kind:'Sweets',usedUp:1},
 pickles:{n:'A jar of good pickles',likes:'pickles',p:.3,kind:'Sweets',usedUp:1},
 chocolates:{n:'A box of chocolates',likes:'chocolates',p:.8,kind:'Sweets',usedUp:1},
 violets:{n:'A bunch of violets',likes:'flowers',p:.15,kind:'Fun',usedUp:1},
 music:{n:'Sheet music for a parlor song',likes:'playing and singing',p:.4,kind:'Fun'},
 dance:{n:'Dance hall tickets',likes:'dancing',p:.5,kind:'Fun',usedUp:1},
 opera:{n:'Two opera tickets',likes:'the opera',p:3,kind:'Fun',at:'opera',usedUp:1},
 comb:{n:'A fine curry comb for a horse',likes:'looking after horses',p:.6,kind:'Useful'},
 pin:{n:'A quality rolling pin',likes:'baking',p:1.2,kind:'Useful'},
 shawl:{n:'A warm wool shawl',likes:'wrapping up warm',p:1.5,kind:'Useful'},
 compass:{n:'A brass pocket compass',likes:'exploring',p:2,kind:'Useful'},
 cards:{n:'A pack of calling cards',p:.5,kind:'Useful',nogift:1}
};
