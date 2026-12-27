/* Core constants and helpers shared by every file */
const $=s=>document.querySelector(s);
const WD=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const SEAS=['Spring','Summer','Autumn','Winter'];
const V2=true;const SAVEKEY='chi1885v2';
const BL=['Morning','Afternoon','Evening','Night'];
const fmt=n=>'$'+n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
let S=null, ovOpen=false;
