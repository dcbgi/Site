/* ---------- Nora ---------- */
function noraMeet(){
  const w=S.women.nora;w.met=true;addNote(w,'where','Works the glove counter at the State Street store, afternoons, Monday to Saturday.');
  runScene('nora',[
   Math.random()<.5?{learn:["fine", "Loves fine things. Tried on the $8 gloves when no one was looking."],txt:"At the glove counter, a red-haired shopgirl has slipped on the most expensive pair in the case and is admiring her hands in the mirror. She sees you and freezes.",opts:[
     {t:'“They suit you.”',tags:['charming'],e:1,r:"She flushes, pleased. “Don't they? Eight dollars. Imagine.”"},
     {t:'Pretend you didn’t see.',tags:['charming'],e:1,r:"She whips them off. “Thank you,” she whispers."},
     {t:'“Should you be doing that?”',tags:['ask'],e:-1,r:"Her chin comes up. “Testing the merchandise, sir.”"},
     {t:'“I’ll tell the floorwalker you were testing the merchandise.”',tags:['funny'],chk:['hum',11],e:1.5,r:"She bursts out laughing. “That's exactly what I'd have said!”"}]}:{learn:["mimic", "Does wicked impressions of the customers."],txt:"At the glove counter, a red-haired shopgirl is in the middle of an impression of a departing customer — chin up, voice like a duchess with a head cold. She sees you and freezes.",opts:[
     {t:'Laugh.',tags:['charming'],e:1,r:"Relief floods her face. “Oh, thank God. I thought you were the floorwalker.”"},
     {t:'“Your secret’s safe with me.”',tags:['charming'],e:1,r:"“Is it now?” She looks you over. “We'll see.”"},
     {t:'“That’s unkind. She’s a customer.”',tags:['charming'],e:-1,r:"Her face goes stiff and polite. “Of course, sir.”"},
     {t:'Do an impression of her doing the impression.',tags:['funny'],chk:['hum',11],e:1.5,r:"She has to duck under the counter to stop laughing."}]},
   {txt:"“Can I help you, sir? Gloves? We've a kid leather that would make you look like a railroad baron.”",opts:[
     {t:'“Do I look like a railroad baron?”',tags:['ask'],e:1,r:"“Not yet.” A dimple."},
     {t:'“I’m only looking.”',e:0,r:"“Everyone's only looking.”"},
     {t:'“I’ll take a pair.” ($2.50)',req:()=>S.money>=2.5,e:1,tags:['charming','lasting'],fx:()=>{S.money-=2.5},note:['spend','Lit up when I bought the expensive gloves.'],r:"She lights up and wraps them like a present."},
     {t:'“What part of town are you from?”',tags:['ask'],e:-1,note:['touchy','Touchy about where she comes from.'],r:"Her smile tightens. “The part that sells gloves.”"}]},
   {txt:"The floorwalker is drifting your way. She lowers her voice. “Quick, then. Anything else?”",opts:[
     {t:'“Would you let me take you to a show?”',e:0,tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.canAsk?"“Saturday. Vaudeville. And I like a box seat, if you're asking.”":hasNote(w,'spend')?"“One pair of gloves doesn't buy you an evening,” she teases, and turns to the next customer.":"“Buy something first,” she teases, and turns to the next customer."},
     {t:'Tip your hat and go.',e:0,r:"She watches you to the door."}]}
  ],()=>afterCasual('nora'));
}
function noraRepeat(){
  runScene('nora',[pickTopic('nora',N_TOPICS),{txt:"“Well?” she says. “Floorwalker's coming.”",opts:[
     {t:'“Let me take you out.”',e:0,tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.canAsk?"“I thought you'd never ask.”":"“Maybe. Ask me nicer next time.”"},
     {t:'“Just saying hello.”',e:0,r:"“Hello, then.”"}]}
  ],()=>afterCasual('nora'));
}
function noraOut(venue){
  const w=S.women.nora,show=venue==='show';
  return [
   {learn:["dress","Owns one good dress, and is very proud of it."],txt:show?"She has on her best dress. You can tell it's her only good one.":"She has on her best dress, the one with the lace collar.",opts:[
     {t:'“You look like you belong on Prairie Avenue.”',tags:['charming'],e:1,r:"She glows. “Do I? Really?”"},
     {t:'“That color suits you.”',tags:['charming'],e:1,r:"“It's called ashes of roses.”"},
     {t:'“Isn’t that the dress from last time?”',tags:['ask'],req:()=>w.dates>0,e:-1,r:"Her face falls, then hardens. “It is.”"},
     {t:show?'“Every head here just turned — and not for the show.”':'“Every head here just turned — and not for the ice cream.”',tags:['charming'],chk:['cha',12],e:1.5,r:`She laughs and swats your arm, but she stands a little taller all ${show?'night':'afternoon'}.`}]},
   {learn:["society","Reads the society pages every day. Knows every rich family in Chicago."],txt:show?"At the intermission, she whispers gossip about the family in the box above you.":"Over strawberry ice, she whispers about a society family two tables over.",opts:[
     {t:'Laugh along.',tags:['charming'],e:1,r:"“I knew you were wicked.”"},
     {t:'“How do you know all that?”',tags:['ask'],e:1,note:['society','Reads the society pages every day. Knows every rich family in Chicago.'],r:"“The society pages, silly. Every single day.”"},
     {t:'“Gossip is beneath you.”',tags:['charming'],e:-1,r:"“Is it.” Flat."},
     {t:'Add a scandal you read in the morning paper.',tags:['charming'],chk:['acu',12],e:1,r:"Her mouth falls open. “No! The Ashfords?”"}]},
   giftStage('nora'),
   ()=>!hasNote(w,'family')?{txt:"“Mam's taking in laundry again,” she says, then catches herself. “Never mind. That's nothing.”",opts:[
     {t:'“Tell me about your family.”',tags:['charming'],e:1.5,note:['family','Irish family in Bridgeport, eight in three rooms. She sends half her wages home and is ashamed of it.'],r:"Slowly, it comes out: Bridgeport, eight in three rooms, half her wages sent home. She watches your face the whole time."},
     {t:show?'“Let’s not spoil the evening.”':'“Let’s not spoil the afternoon.”',tags:['charming'],e:-1,r:"“No. Let's not.” She's quieter after."},
     {t:'“You’d never guess it to look at you.”',tags:['charming'],e:-1,r:"She hears the pity in it. Her chin comes up. “Wouldn't you.”"},
     {t:'“I grew up with less.”',tags:['charming'],e:1,r:"She studies you. “Truly?” Something in her shoulders lets go."}]}
   :{learn:["ballroom","Dreams of a house with a ballroom someday."],txt:"“One day,” she says dreamily, “I'll live in a house with a ballroom.”",opts:[
     {t:'“You will.”',tags:['charming'],e:1,r:"“You sound so sure.”"},
     {t:'“Ballrooms are drafty.”',tags:['charming'],e:-1,r:"“You have no romance in you at all.”"},
     {t:'“I’ll build you one. Small — but with a chandelier.”',tags:['funny'],chk:['hum',11],e:1.5,r:"She laughs, but her eyes are shining."},
     {t:'“Money isn’t everything.”',tags:['charming'],e:-1,r:"“People only say that when they've got some.”"}]},
   partStage('nora')
  ];
}
