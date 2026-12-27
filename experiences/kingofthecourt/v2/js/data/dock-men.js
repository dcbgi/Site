/* THE MEN AT THE DOCK GATE, for the gang boss's hiring game (minigames/hiring.js): their names, the day's
   work, and what their faces are drawn with (theme colors only). */
const DOCK_MEN={
 names:['Novak','Kowalski','Murphy','Svoboda','O’Brien','Lindgren','Schultz','Dolan','Zeman','Petersen','Kelly','Hruska','Nowicki','Weber','Olson','Doyle','Krause','Dvorak','Flynn','Berg'],
 stats:{strength:'Strength',balance:'Balance',reflexes:'Reflexes'},
 /* The day's work. takes: what it needs of the crew taken together, and how they did at it. enough: how good
    the crew has to be on average, out of 5, so one man can make up for another. */
 jobs:{
  lumber:{title:'Carrying lumber',say:'There’s a schooner of lumber to unload today. It takes strength and balance.',enough:3,takes:{
   strength:{good:'The crew made light work of the heavy boards.',bad:'The heavy boards were too much for them.'},
   balance:{good:'They kept their feet on the plank.',bad:'Too many boards went in the river.'}}},
  freight:{title:'Wheeling freight',say:'There’s freight to wheel down the dock today. It takes quick reflexes.',enough:3.2,takes:{
   reflexes:{good:'The barrows got through without a spill.',bad:'Too many barrows tipped over.'}}}},
 /* how good a man is at any one thing: picked from these, so there are more weak men than strong */
 spread:[1,1,1,2,3,4,5],
 face:{
  ink:'var(--bg)',
  skin:['var(--mut)','color-mix(in srgb,var(--mut) 60%,var(--ink))','color-mix(in srgb,var(--mut) 60%,var(--line))'],
  hair:['var(--bg)','var(--line)','var(--brass)','color-mix(in srgb,var(--acc) 55%,var(--line))'],
  coat:['var(--lake)','var(--line)','color-mix(in srgb,var(--grn) 45%,var(--bg))','color-mix(in srgb,var(--acc) 40%,var(--bg))']}
};
