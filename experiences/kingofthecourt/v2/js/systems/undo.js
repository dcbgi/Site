/* UNDO: back to just before the tap that moved the time on, whatever it was: a shift, a date, waiting, sleeping.
   One step. Everything a life is, is in S, so a copy of it is all there is to put back.
     lastTap  the copy: taken whenever you're on the map, and each time you press something in a menu
     undoTo   the one from before the time last moved. Kept beside the save, so it's there after a refresh */
const UNDOKEY='chi1885v2undo';
let lastTap=null,undoTo=null;try{undoTo=localStorage.getItem(UNDOKEY)}catch(e){}
const beforeTap=()=>{lastTap=JSON.stringify(S)};
function keepUndo(copy){undoTo=copy;try{copy?localStorage.setItem(UNDOKEY,copy):localStorage.removeItem(UNDOKEY)}catch(e){}}
/* The time is about to move (systems/time.js, and nowhere else). */
const timeMoves=()=>{if(lastTap)keepUndo(lastTap)};
/* Another life, or the end of this one: there's nothing to go back to. */
const forgetUndo=()=>{lastTap=null;keepUndo(null)};
const canUndo=()=>!!undoTo&&!!S&&!S.over;
function undo(){
  if(ovOpen||!canUndo())return;
  S=fix(JSON.parse(undoTo));forgetUndo();save();render();
}
