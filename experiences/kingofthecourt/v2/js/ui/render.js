/* ---------- render ---------- */
const faroDollar=()=>{spend(1);S.gamN++;return 'You lost a dollar at the faro table.'};
function render(){
  if(!S||S.over)return;
  const TI=["<svg viewBox='0 0 40 40'><g stroke='#f4c46a' stroke-width='2' stroke-linecap='round'><path d='M20 8v4M9 13l3 3M31 13l-3 3M5 24h4M31 24h4'/></g><path d='M10 28a10 10 0 0 1 20 0z' fill='#f4c46a'/><path d='M4 28h32' stroke='#f1e6d0' stroke-width='2' stroke-linecap='round'/><path d='M10 33h20' stroke='#f1e6d0' stroke-width='1.5' opacity='.5' stroke-linecap='round'/></svg>","<svg viewBox='0 0 40 40'><g stroke='#ffd75e' stroke-width='2.2' stroke-linecap='round'><path d='M20 3v5M20 32v5M3 20h5M32 20h5M8 8l3.5 3.5M28.5 28.5L32 32M32 8l-3.5 3.5M11.5 28.5L8 32'/></g><circle cx='20' cy='20' r='8' fill='#ffd75e'/></svg>","<svg viewBox='0 0 40 40'><path d='M8 27a12 12 0 0 1 24 0z' fill='#e0662e'/><path d='M12 21h16' stroke='#2a1a12' stroke-width='1.5' opacity='.35'/><path d='M4 27h32' stroke='#f1e6d0' stroke-width='2' stroke-linecap='round'/><path d='M9 32h22M14 36h12' stroke='#e0662e' stroke-width='1.5' opacity='.6' stroke-linecap='round'/></svg>","<svg viewBox='0 0 40 40'><path d='M24 6a14 14 0 1 0 10 22A12 12 0 0 1 24 6z' fill='#cdd8ee'/><circle cx='9' cy='9' r='1.3' fill='#f1e6d0'/><circle cx='15' cy='4' r='1' fill='#f1e6d0'/><circle cx='34' cy='11' r='1.2' fill='#f1e6d0'/></svg>"],TC=['#f4c46a','#ffd75e','#e0662e','#7f97c9'];
  $('#hTod').innerHTML=TI[S.blk]+BL[S.blk];$('#hud').style.borderBottomColor=TC[S.blk];$('#hDate').textContent=`${today().name} · ${today().seasonName} ${year()}`;
  const hf=$('#hFood');hf.textContent=S.board?'Meals: board':hungry()?'Hungry!':`Food ${S.food} day${S.food>1?'s':''}`;hf.classList.toggle('low',!S.board&&S.food<=1);const hcoal=$('#hCoal');hcoal.hidden=!(season()>=2||S.coal>0);hcoal.textContent=`Coal ${S.coal} night${S.coal===1?'':'s'}`;hcoal.classList.toggle('low',season()===3&&S.coal<=1);const hp=$('#hHp');hp.textContent=`Health ${Math.round(S.health)}`;hp.classList.toggle('low',S.health<50);const hc=$('#hCl');hc.textContent=S.clean>=50?'Clean':S.clean>=25?'Grubby':'Filthy';hc.classList.toggle('low',S.clean<50);$('#hAge').textContent='Age '+age();const hj=Object.keys(S.hired).map(k=>TITLE[k]);$('#hJob').textContent=hj.length?hj.join(' · '):'Unemployed';
  const hh=$('#hHol');hh.hidden=!holiday();hh.textContent=holiday();$('#hMoney').textContent=fmt(S.money);$('#hBank').textContent=S.bank>0?`${fmt(S.bank)} banked`:'';
  const JLOC={dock:'docks',smithy:'smithy',telegraph:'telegraph',clerk:'store',bartend:'saloon'},obOn=$('#obt').getAttribute('aria-pressed')==='true',due=Object.keys(S.hired).filter(k=>expected(k)&&S.worked[k]!==S.day&&S.hiredOn[k]!==S.day),obLoc=new Set(due.map(k=>JLOC[k]));
  for(const x of S.dates)if(x.day===S.day&&x.blk>=S.blk)obLoc.add(HOME[x.who]);
  for(const id in LOC){const g=$('#m-'+id),A=actions(id),on=A.some(a=>a.check.pass);g.classList.toggle('ob',obOn&&obLoc.has(id));g.classList.toggle('off',!on&&id!=='home');
    g.querySelector('.who').innerHTML=womanAt(id).filter(w=>S.women[w].met).map((w,i)=>`<circle cx="${14+i*10}" cy="-22" r="6" fill="${WOMEN[w].hair}" stroke="#fff" stroke-width="1.5"/>`).join('')}
  if(ovOpen)return;
  if(S.hook.gam&&S.blk===2&&S.flags.gamDay!==S.day&&can({holds:1})){S.flags.gamDay=S.day;
    choose('The tables are calling','You can hear the faro dealer from the street. Your hand is already in your pocket.',[
      {t:'Walk past',f:el=>{const c=skillCheck('ner',12);
        const told=follow(c,{pass:()=>{gain('ner',.2);return 'You keep walking.'},fail:faroDollar});
        reveal(el,c.pass,null,()=>{toast(told);closeOv()})}},
      {t:'Go in',f:()=>{toast(faroDollar());closeOv()}}]);}
}
