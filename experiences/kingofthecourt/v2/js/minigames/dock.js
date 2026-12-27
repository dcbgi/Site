/* The work at each step: a laborer gets lumber or a barrow, at random, each time he starts a shift; a gang boss
   hires the crew; the superintendent brings in the ships. */
const LABOR=[()=>mgLumber(),()=>mgBarrow()];
const DOCK_WORK=[
  {label:'Work the docks',sub:'lumber or freight',go:()=>LABOR[Math.floor(rnd()*LABOR.length)]()},
  {label:'Hire the day’s crew',sub:'swiping game',go:()=>mgHiring()},
  {label:'Bring in the ships',sub:'quick tapping game',go:()=>mgBerths()}];
const dockWork=()=>DOCK_WORK[rung('dock')];
