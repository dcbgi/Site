/* THE MEN AT THE DOCK GATE, for the gang boss's hiring game (minigames/hiring.js): their names, what the work
   can ask for, and what their faces are drawn with (theme colors only). */
const DOCK_MEN={
 names:['Novak','Kowalski','Murphy','Svoboda','O’Brien','Lindgren','Schultz','Dolan','Zeman','Petersen','Kelly','Hruska','Nowicki','Weber','Olson','Doyle','Krause','Dvorak','Flynn','Berg'],
 stats:{
  strength:{name:'Strength',say:'Heavy timber today.',enough:'strong enough'},
  speed:{name:'Speed',say:'The boat sails at noon.',enough:'quick enough'}},
 face:{
  ink:'var(--bg)',
  skin:['var(--mut)','color-mix(in srgb,var(--mut) 60%,var(--ink))','color-mix(in srgb,var(--mut) 60%,var(--line))'],
  hair:['var(--bg)','var(--line)','var(--brass)','color-mix(in srgb,var(--acc) 55%,var(--line))'],
  coat:['var(--lake)','var(--line)','color-mix(in srgb,var(--grn) 45%,var(--bg))','color-mix(in srgb,var(--acc) 40%,var(--bg))']}
};
