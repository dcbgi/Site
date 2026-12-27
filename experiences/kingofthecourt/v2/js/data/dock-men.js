/* THE MEN AT THE DOCK GATE, for the gang boss's hiring game (minigames/hiring.js): their names, the day's
   work, and what their faces are drawn with (theme colors only). */
const DOCK_MEN={
 names:['Novak','Kowalski','Murphy','Svoboda','O’Brien','Lindgren','Schultz','Dolan','Zeman','Petersen','Kelly','Hruska','Nowicki','Weber','Olson','Doyle','Krause','Dvorak','Flynn','Berg'],
 stats:{strength:'Strength',balance:'Balance',reflexes:'Reflexes'},
 /* The day's work. takes: what a man has to be good at (never said in the game). did: how it went for a man
    who suits it. botched: what goes wrong, by what he lacks. */
 jobs:{
  lumber:{title:'Carrying lumber',say:'There’s a schooner of lumber to unload today.',takes:['strength','balance'],did:'kept his boards dry.',
   botched:{strength:'couldn’t lift his end.',balance:'dropped his boards in the river.'}},
  freight:{title:'Wheeling freight',say:'There’s freight to wheel down the dock today.',takes:['reflexes'],did:'got his freight through.',
   botched:{reflexes:'tipped his barrow.'}}},
 face:{
  ink:'var(--bg)',
  skin:['var(--mut)','color-mix(in srgb,var(--mut) 60%,var(--ink))','color-mix(in srgb,var(--mut) 60%,var(--line))'],
  hair:['var(--bg)','var(--line)','var(--brass)','color-mix(in srgb,var(--acc) 55%,var(--line))'],
  coat:['var(--lake)','var(--line)','color-mix(in srgb,var(--grn) 45%,var(--bg))','color-mix(in srgb,var(--acc) 40%,var(--bg))']}
};
