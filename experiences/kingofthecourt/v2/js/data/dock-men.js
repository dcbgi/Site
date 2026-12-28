/* THE MEN AT THE DOCK GATE, for the gang boss's hiring game (minigames/hiring.js): their names, the day's
   work, and what their faces are drawn with (theme colors only). */
const DOCK_MEN={
 names:['Novak','Kowalski','Murphy','Svoboda','O’Brien','Lindgren','Schultz','Dolan','Zeman','Petersen','Kelly','Hruska','Nowicki','Weber','Olson','Doyle','Krause','Dvorak','Flynn','Berg'],
 stats:{strength:'Strength',balance:'Balance',reflexes:'Reflexes'},
 /* The day's work. takes: what it needs of the crew taken together, and how they did at it. enough: how good
    the crew has to be on average, out of 5, so one man can make up for another. pic: the job at a glance, above the cards. */
 jobs:{
  lumber:{title:'Carrying lumber',say:'There’s a schooner of lumber to unload today. It takes strength and balance.',
   pic:'<path d="M30 48h130v8H30zM42 38h130v8H42zM26 28h130v8H26zM48 18h118v8H48zM36 8h122v8H36z"/><path class="hiring-work-far" d="M160 48h8v8h-8zM172 38h8v8h-8zM156 28h8v8h-8zM166 18h8v8h-8zM158 8h8v8h-8z"/>',enough:2.8,takes:{
   strength:{good:'The crew made light work of the heavy boards.',bad:'The heavy boards were too much for them.'},
   balance:{good:'They kept their feet on the plank.',bad:'Too many boards went in the river.'}}},
  freight:{title:'Wheeling freight',say:'There’s freight to wheel down the dock today. It takes quick reflexes.',
   pic:'<path d="M62 20h70l-12 24H78z"/><path d="M74 4h20v14H74zM98 8h18v10H98z"/><path class="hiring-work-far" d="M126 24l44-8 1 5-46 10zM112 44h6l6 13h-6zM66 26l-10 14 4 3 12-13z"/><circle class="hiring-work-far" cx="56" cy="46" r="12"/><circle class="hiring-work-hub" cx="56" cy="46" r="4"/>',enough:3,takes:{
   reflexes:{good:'The barrows got through without a spill.',bad:'Too many barrows tipped over.'}}}},
 /* how good a man is at any one thing: picked from these, so there are more weak men than strong */
 spread:[1,1,1,2,3,4,5],
 face:{
  ink:'var(--bg)',
  skin:['var(--mut)','color-mix(in srgb,var(--mut) 60%,var(--ink))','color-mix(in srgb,var(--mut) 60%,var(--line))'],
  hair:['var(--bg)','var(--line)','var(--brass)','color-mix(in srgb,var(--acc) 55%,var(--line))'],
  coat:['var(--lake)','var(--line)','color-mix(in srgb,var(--grn) 45%,var(--bg))','color-mix(in srgb,var(--acc) 40%,var(--bg))']}
};
