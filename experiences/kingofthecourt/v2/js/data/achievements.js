/* ---------- achievements ---------- */
/* What you've done, across every life (designer, 2026-12-30). Each one is done or it isn't: no counts.
     group: the heading it's under, if it has one    done: has this life done it? (s: the life)
     name:  what the page calls it    who: a woman, shown by her portrait. Until it's done, nothing says who.
   A new one is only a new row: whatever saves a life checks them all (ui/achievements.js). */
const ACHIEVEMENTS=[
  ...ALLW.map(k=>({id:`married_${k}`,group:'Married',name:WOMEN[k].first,who:k,done:s=>s.married===k})),
  {id:'eloped',group:'',name:'Eloped',done:s=>!!s.married&&s.flags.eloped===s.married},
  ...Object.keys(LADDER).map(k=>({id:`mastered_${k}`,group:'Mastered',name:WORKED_AT[k],done:s=>!!(s.hired||{})[k]&&((s.rung||{})[k]||0)===LADDER[k].length-1}))
];
