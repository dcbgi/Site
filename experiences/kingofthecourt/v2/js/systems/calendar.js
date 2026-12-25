/* Holidays and closures */
const HOL=[[4,'Decoration Day'],[2,'Independence Day'],[3,'Thanksgiving'],[2,'Christmas']];
const holiday=()=>HOL[season()][0]===wd()?HOL[season()][1]:'';
const closedSun=()=>wd()===6?'Closed on Sunday.':'';
const closedDay=()=>closedSun()||(holiday()?`Closed for ${holiday()}.`:'');
