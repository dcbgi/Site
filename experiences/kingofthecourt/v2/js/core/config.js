/* Core constants and helpers shared by every file */
const $=s=>document.querySelector(s);
const WD=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const SEAS=['Spring','Summer','Autumn','Winter'];
const V2=true;const SAVEKEY='chi1885v2',DONEKEY='chi1885v2done',OTHERKEY='chi1885v2other';   // a life, and what's been done across all of them
const BL=['Morning','Afternoon','Evening','Night'];
const fmt=n=>'$'+n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
/* The one way to mix up a list: every order is as likely as any other. roll: where the chance comes from. */
const shuffle=(list,roll=Math.random)=>list.map(x=>[roll(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
let S=null, ovOpen=false;
