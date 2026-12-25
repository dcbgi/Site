/* Careers (see docs/SPEC.txt → CAREERS). Respect, earning floor and ceiling,
   each 1–10 (first drafts for playtesting). Keys match the game's job ids. */
const CAREERS={
  lawyer:   {n:'Lawyer',r:8,lo:4,hi:10},
  doctor:   {n:'Doctor',r:7,lo:4,hi:9},
  architect:{n:'Architect',r:7,lo:3,hi:9},
  trade:    {n:'Board of Trade trader',r:6,lo:1,hi:10},
  professor:{n:'Professor',r:6,lo:4,hi:5},
  druggist: {n:'Druggist',r:5,lo:4,hi:7},
  telegraph:{n:'Telegraph operator',r:5,lo:3,hi:5},
  smithy:   {n:'Blacksmith / striker',r:4,lo:3,hi:6},
  clerk:    {n:'Shop clerk',r:4,lo:2,hi:5},
  dock:     {n:'Dock laborer',r:2,lo:2,hi:4},
  bartend:  {n:'Bartender',r:2,lo:2,hi:4},
  brawl:    {n:'Brawler / prizefighter',r:1,lo:1,hi:9}
};
