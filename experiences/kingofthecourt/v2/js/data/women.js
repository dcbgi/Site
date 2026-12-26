/* ---------- women ---------- */
const WOMEN={
 greta:{name:'Greta Hoffmann',first:'Greta',hair:'#d8b25e',dress:'#46613c',bg:'#efe2bf',
   slots:w=>w.called?outSlots()
                    :[{wd:6,blk:1,kind:'call',label:'Sunday afternoon — call at the Hoffmann home'}],
   gift:{useful:2,fun:2,book:1,fashion:-1,showy:-2,romance:-1}},
 nora:{name:'Nora Quinn',first:'Nora',hair:'#b4472a',dress:'#6b2b4b',bg:'#f0d8cd',
   slots:()=>outSlots(),
   gift:{useful:-2,fun:1,book:0,fashion:3,showy:1,romance:2}},
 clara:{name:'Clara Whitfield',first:'Clara',hair:'#6b4a32',dress:'#4a4f5c',bg:'#e5e1d6',specs:1,
   slots:w=>w.called?outSlots()
                    :[{wd:6,blk:1,kind:'call',label:'Sunday afternoon — call at Mrs. Abernathy’s boarding house'}],
   gift:{book:2,science:4,useful:1,fashion:-2,showy:-3,romance:-1,travel:1,poetry:1}},
 eleanor:{name:'Eleanor Price',first:'Eleanor',hair:'#7a4425',dress:'#2f5d6b',bg:'#e2ebe6',hat:1,card:1,receive:()=>S.clothes>=1&&S.clean>=50&&S.rep>2,
   slots:w=>w.called?outSlots()
                    :[{wd:6,blk:1,kind:'call',label:'Sunday afternoon — call at the Price home'}],
   gift:{travel:4,fun:2,fashion:1,romance:1,book:1,science:1}},
 vivienne:{name:'Vivienne Ashford',first:'Vivienne',hair:'#2b1d18',dress:'#4b1f3a',bg:'#e8dde4',card:1,receive:()=>S.clothes>=2&&worth()>=50&&S.rep>3,
   slots:w=>w.called?outSlots()
                    :[{wd:6,blk:1,kind:'call',label:'Sunday afternoon — call at the Ashford mansion on Prairie Avenue'}],
   gift:{poetry:5,book:2,romance:1,showy:-3,fashion:-1,useful:-1}}
};
const GIFTS={
 pin:{n:'A quality rolling pin',p:1.2,tags:['useful']},
 cook:{n:'A cookbook',p:1.0,tags:['useful','book']},
 novel:{n:'A romance novel',p:.6,tags:['romance','book']},
 dance:{n:'Dance hall tickets',p:.5,tags:['fun']},
 gloves:{n:'Fine kid gloves',p:2.5,tags:['fashion']},
 hat:{n:'A fashionable hat',p:4,tags:['fashion','showy']},
 perfume:{n:'French perfume',p:3,tags:['showy','fashion']},
 opera:{n:'Two opera tickets',p:3,tags:['showy','opera']},
 sci:{n:'A book on geology',p:1.5,tags:['book','science']},
 compass:{n:'A brass pocket compass',p:2,tags:['travel']},
 poetry:{n:'A rare book of poetry',p:5,tags:['book','poetry','romance']},
 cards:{n:'A pack of calling cards',p:.5,tags:[],nogift:1}
};
function giftScore(id,g){
  const w=S.women[id];
  if(g==='opera'){
    if(id==='greta') return hasNote(w,'opera')&&likes(w,'level8')?6:-2;
    return 3;
  }
  return GIFTS[g].tags.reduce((a,t)=>a+(WOMEN[id].gift[t]||0),0);
}
function giftReact(id,g,v){
  const f=WOMEN[id].first;
  if(id==='nora'&&noraGift(g,v))return noraGift(g,v);
  if(id==='greta'&&g==='opera') return v>0?"She goes completely still. Then, very quietly: 'Lohengrin. You remembered.' She doesn't let go of your hand for a long while.":"'Opera? What do you take me for, a Prairie Avenue lady?' She hands them back.";
  if(v>=3) return f+" lights up. She can't stop turning it over in her hands.";
  if(v>=1) return f+" smiles. 'Thank you. Truly.'";
  if(v===0) return f+" thanks you politely, and sets it aside.";
  return f+"'s smile is a beat too late. 'You shouldn't have.' She means it.";
}

function portrait(id){
  const p=WOMEN[id]||{hair:'#5a4636',dress:'#3a3a3a',bg:'#e2d6c0'},sk=p.skin||'#f0d3b4',nk=p.skin||'#e9c9a8';
  const curls=id==='nora'?[[33,40],[67,40],[36,30],[64,30],[50,24]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" fill="${p.hair}"/>`).join(''):`<circle cx="50" cy="24" r="10" fill="${p.hair}"/>`;
  return `<svg class="cam" viewBox="0 0 100 124" aria-hidden="true"><ellipse cx="50" cy="62" rx="46" ry="58" fill="${p.bg}" stroke="#a67c2e" stroke-width="4"/>
  <path d="M18 112 Q22 84 50 82 Q78 84 82 112 Q66 118 50 118 Q34 118 18 112Z" fill="${p.dress}"/>
  <rect x="44" y="64" width="12" height="18" fill="${nk}"/>${curls}
  <ellipse cx="50" cy="50" rx="17" ry="20" fill="${sk}"/>
  <path d="M33 47 Q34 28 50 28 Q66 28 67 47 Q60 36 50 37 Q40 36 33 47Z" fill="${p.hair}"/>
  <circle cx="43" cy="51" r="1.8" fill="#3a2418"/><circle cx="57" cy="51" r="1.8" fill="#3a2418"/>${p.specs?'<g fill="none" stroke="#5a4636" stroke-width="1.4"><circle cx="43" cy="51" r="5"/><circle cx="57" cy="51" r="5"/><path d="M48 51h4"/></g>':''}${p.hat?`<path d="M30 32 Q50 18 72 30 L74 34 Q50 26 28 36Z" fill="${p.dress}"/><circle cx="66" cy="26" r="3" fill="#e0697a"/>`:''}
  <path d="M45 60 Q50 63 55 60" stroke="#a0524a" stroke-width="1.6" fill="none"/></svg>`;
}
