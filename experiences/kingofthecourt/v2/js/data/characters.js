/* Who you can start a life as. Each comes with a trait of their own, added to their starting
   skills. To add a character, add a row; unlock: what it's called in unlocks() once earned. */
const CHARACTERS={
 broke:{name:'the broke laborer',money:3,trait:{name:'a strong back',sk:'mig',add:2},sub:'$3 and a strong back.'},
 clerk:{name:'the clerk with savings',money:25,trait:{name:'quick with numbers',sk:'acu',add:2},sub:'$25 saved, quick with numbers.',unlock:'clerk',locked:'Unlocked by marrying once.'}
};
