/* Amateur night at Turner Hall (see docs/SPEC.txt → TURNER HALL).
   Any act, no skill needed: your own play in the act's minigame decides how
   it goes. Every act builds Nerve; each also builds its own skill.
   Comedy is left out until its word game is designed (docs/OPEN_DECISIONS.txt). */
const ACTS=[
  {n:'Play an instrument',sk:'cha',mg:mgRhythm},
  {n:'Give a recitation',sk:'acu',mg:mgRecitation},
  {n:'Juggle',sk:'ref',mg:mgJuggling},
  {n:'Dance a clog dance',sk:'sta',mg:mgDancing},
  {n:'Do card tricks',sk:'acu',mg:mgCardTrick}
];

function amateurNight(){
  openOv(`<h2>Amateur night</h2><p>The stage manager has a list and a pencil. “What's your act?”</p><div class="ui-options">${ACTS.map((a,i)=>`<button data-a="${i}">${a.n}</button>`).join('')}<button id="cl">Lose your nerve and sit down</button></div>`);
  $('#ovc').querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{
    const A=ACTS[+b.dataset.a];
    A.mg(q=>{
      const g=GAIN*(TUNING.amateur.base+q);gain('ner',g);gain(A.sk,g);if(q>=TUNING.amateur.warm)heardOf('goodShow');advance(1);
      const txt=q>=.85?'The hall rises to its feet. Someone throws a flower.':q>=TUNING.amateur.warm?'Warm applause, and a few whistles from the back.':q>=.3?'Polite applause. A cough or two.':'A hook appears from the wings. The crowd loves that part.';
      openOv(`<h2>Your act</h2><p class="ui-story">${txt}</p><div class="ui-row"><button class="ui-primary" id="cont">Continue</button></div>`);
      $('#cont').onclick=closeOv;
    });
  });
  $('#cl').onclick=()=>openLoc('turner');
}
