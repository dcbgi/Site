/* ---------- map ---------- */
const LOC={
 park:{n:'Lincoln Park',x:268,y:40,park:1},
 beer:{n:'Beer Garden',x:162,y:46,park:1},
 turner:{n:'Turner Hall',x:40,y:62,c:'#a9714a',r:'#4b2a1a'},
 bakery:{n:'Hoffmann Bakery',x:140,y:124,c:'#c98d4f',r:'#7a3b22'},
 smithy:{n:'Smithy',x:276,y:142,c:'#6d6d6d',r:'#33302d'},
 coal:{n:'Coal Yard',x:62,y:138,c:'#3d3a36',r:'#1d1b19'},
 docks:{n:'River Docks',x:262,y:212,c:'#7d6a52',r:'#45392b'},
 telegraph:{n:'Telegraph Office',x:150,y:228,c:'#b9a27a',r:'#5d4630'},
 bank:{n:'Bank',x:220,y:252,c:'#d9d2c2',r:'#2f4a3a'},
 home:{n:'Boarding House',x:42,y:226,c:'#8a6a4a',r:'#5b3b2a'},
 store:{n:'State Street Store',x:132,y:286,c:'#c9a6a0',r:'#7a2e3a'},
 trade:{n:'Board of Trade',x:270,y:284,c:'#d8cbb0',r:'#6b5a3c'},
 ice:{n:'Ice Cream Parlor',x:196,y:318,c:'#f0c7d0',r:'#a8556a'},
 lecture:{n:'University',x:278,y:330,c:'#c8c0a8',r:'#4f4a3a'},
 library:{n:'Public Library',x:250,y:330,c:'#c8c0a8',r:'#4f4a3a'},
 saloon:{n:'Saloon',x:64,y:302,c:'#8f5d3a',r:'#3f2414'},
 theater:{n:'Vaudeville Theater',x:140,y:358,c:'#b06a4e',r:'#5a1e25'},
 opera:{n:'Opera House',x:226,y:380,c:'#e0d6c4',r:'#8c1c2b'},
 tailor:{n:'Clothier',x:150,y:442,c:'#6f5a7a',r:'#2d2238'},
 prairie:{n:'Prairie Avenue',x:262,y:432,c:'#efe7d6',r:'#4a4a5a',hood:['vivienne','lillian','isabel']},
 bridgeport:{n:'Bridgeport',x:38,y:392,c:'#9a8a70',r:'#4a3a2a',hood:['nora','hannah','maggie']},
 nearnorth:{n:'Near North Side',x:222,y:98,c:'#e6ddc8',r:'#3f5a5f',hood:['clara','eleanor','addie']},
 races:{n:'Washington Park',x:204,y:462,park:1}
};
const HS={turner:[113,57,193,138],coal:[137,202,256,294],beer:[408,47,598,140],park:[673,27,838,130],nearnorth:[598,154,738,230],bakery:[383,202,468,294],smithy:[750,222,868,322],home:[66,392,180,480],telegraph:[373,427,498,509],docks:[728,387,860,484],bank:[613,474,688,554],saloon:[132,577,254,672],store:[356,570,430,654],trade:[778,570,854,654],ice:[548,602,678,716],lecture:[768,660,898,744],library:[680,638,756,694],theater:[363,714,458,804],opera:[643,762,740,866],bridgeport:[60,802,196,878],tailor:[393,884,503,974],races:[536,900,748,1002],prairie:[758,880,898,952]};
const MAPIMG="assets/map.jpg";
function bld(id,L){
  const [x0,y0,x1,y1]=HS[id],w=x1-x0,h=y1-y0,cx=(x0+x1)/2,cy=(y0+y1)/2;
  return `<g class="bld" id="m-${id}" tabindex="0" role="button" aria-label="${L.n}"><rect class="dim" x="${x0-4}" y="${y0-4}" width="${w+8}" height="${h+8}" rx="10"/><circle class="ring" cx="${cx}" cy="${cy}" r="50"/><rect class="hit" x="${x0-6}" y="${y0-6}" width="${w+12}" height="${h+12}"/><g class="who" transform="translate(${x1-40} ${y0+14}) scale(2.6)"></g></g>`;
}
function buildMap(){
  $('#map').innerHTML=`<image href="${MAPIMG}" width="1062" height="1054"/>${Object.entries(LOC).map(([id,L])=>bld(id,L)).join('')}`;
  for(const id in LOC){const g=$('#m-'+id);g.onclick=()=>{if(!ovOpen&&S)tapPlace(id)};g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();if(!ovOpen&&S)tapPlace(id)}}}
}
function womanAt(loc){
  const out=[];
  if(loc==='bakery'&&S.blk===0&&wd()!==6&&!S.women.greta.gone)out.push('greta');
  if(loc==='store'&&S.blk===1&&wd()!==6&&!S.women.nora.gone)out.push('nora');
  if(loc==='park'&&S.blk===1&&wd()===5&&!S.women.clara.gone)out.push('clara');
  if(loc==='park'&&S.blk===0&&[0,2,4].includes(wd())&&!S.women.eleanor.gone)out.push('eleanor');
  if(loc==='opera'&&S.blk===2&&[2,5].includes(wd())&&!S.women.vivienne.gone)out.push('vivienne');
  if(loc==='coal'&&S.blk===0&&[1,3].includes(wd()))out.push('hannah');
  if(loc==='turner'&&S.blk===2&&wd()===2)out.push('maggie');
  if(loc==='ice'&&S.blk===1&&[1,3,5].includes(wd()))out.push('lillian');
  if(loc==='bank'&&S.blk===0&&[0,2].includes(wd()))out.push('addie');
  if(loc==='park'&&S.blk===0&&wd()===6)out.push('isabel');
  if(loc==='theater'&&S.blk===2&&wd()===5)out.push('jo');
  return out.filter(id=>S.roster.includes(id)&&!S.women[id].gone);
}
