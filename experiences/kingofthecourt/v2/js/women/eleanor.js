/* ---------- Eleanor ---------- */
const E_TOPICS=[
 {out:"A dog-eared travel book is sticking out of Eleanor's bag. She sees you looking. “I was up half the night with it.”",txt:"She's on a bench with a dog-eared travel book.",opts:[
   {line:'where_would_you_go_first',tags:['asks'],note:['travel','Reads travel books constantly. Cairo first, then Constantinople, then everywhere.'],t:'“Where would you go first?”',r:"“Cairo. Then Constantinople. Then everywhere.”"},
   {line:'talk_about_the_pyramids_as',t:'Talk about the pyramids as if you’d read everything.',chk:['acu',12],r:"She forgets the book entirely. “Go on.”"},
   {line:'travels_dangerous_for_a_woman',t:'“Travel’s dangerous for a woman.”',r:"“So is boredom.” She turns away."},
   {line:'ive_never_left_illinois',t:'“I’ve never left Illinois.”',r:"“Then we're both prisoners.”"}]},
 {when:w=>season()!==3,txt:"She's wrestling a slipped chain back onto her bicycle, grease to the wrists.",opts:[
   {line:'help_her_get_it_back',t:'Help her get it back on.',chk:['mig',10],r:"It goes on with a clank. She high-fives you with a greasy hand."},
   {line:'take_it_from_her_and',t:'Take it from her and fix it yourself.',r:"“I was doing that.” She takes it back."},
   {line:'hand_her_your_handkerchief',t:'Hand her your handkerchief.',r:"She ruins it cheerfully."},
   {line:'youre_getting_grease_everywhere',t:'“You’re getting grease everywhere.”',r:"“That's what it's for.”"},
   {line:'who_taught_chain',tags:['asks'],note:['handy','Not afraid of grease. Taught herself to fix the bicycle by taking it apart.'],t:'“Who taught you to do that?”',r:"“Nobody. I took it apart to see how it went, and then I had to get home.”"}]},
 {out:1,txt:"“Mother's planning another dinner,” she groans. “Six courses and a banker's son.”",opts:[
   {line:'sounds_dreadful',t:'“Sounds dreadful.”',r:"“You have no idea.”"},
   {line:'a_bankers_son_sounds_like',t:'“A banker’s son sounds like a good catch.”',r:"“Then you marry him.”"},
   {line:'ill_send_a_telegram_bankers',t:'“I’ll send a telegram: banker’s son fallen in a hedge.”',chk:['hum',11],r:"She laughs so hard she has to sit down."},
   {line:'could_i_come',t:'“Could I come?”',r:"“Mother would have you shot.”"},
   {line:'how_many_dinners',tags:['asks'],note:['mother','Her mother wants her married to old money. Eleven dinners so far. She’s keeping the place cards to burn.'],t:'“How many of these have there been?”',r:"“Eleven. I've kept the place cards.” She brightens. “I'm going to burn them.”"}]},
 {out:1,no:["races"],when:w=>!hasNote(w,'bold'),txt:"“Have you ever been to the races at Washington Park?” Her eyes are very bright.",opts:[
   {line:'never_take_me',t:'“Never. Take me.”',r:"“I might.”"},
   {line:'ive_a_tip_on_a',t:'“I’ve a tip on a horse for Saturday.”',chk:['ner',11],r:"“Tell me EVERYTHING.”"},
   {line:'gamblings_a_fools_game',t:'“Gambling’s a fool’s game.”',r:"“Then I'm a fool. A happy one.”"},
   {line:'ive_played_the_faro_tables',t:'“I’ve played the faro tables.”',req:()=>S.gamN>0,r:"“Scandalous.” She sounds thrilled."},
   {line:'what_like_races',tags:['asks'],note:['races','Loves the races at Washington Park, because nobody knows how they’ll end.'],t:'“What do you like about them?”',r:"“That nobody KNOWS,” says Eleanor. “Everything else in my life is decided by lunch.”"}]},
 {txt:"“You'd hate my friend Vivienne Ashford,” she says. “Or she'd hate you. She hates everyone. Prairie Avenue royalty. Sits in the family box at the opera every Wednesday and Saturday like a marble statue.”",opts:[
   {line:'introduce_me_sometime',t:'“Introduce me sometime.”',tags:['lasting'],fx:()=>{S.flags.vivIntro=1},r:"“If you're brave. I'll tell her you're harmless.”"},
   {line:'she_sounds_lonely',t:'“She sounds lonely.”',tags:['lasting'],fx:()=>{S.flags.vivIntro=1},r:"Eleanor looks at you, surprised. “...She is, rather. I'll introduce you. Mention my name at the opera.”"},
   {line:'im_only_interested_in_you',t:'“I’m only interested in you.”',chk:['cha',12],r:"She goes pink and looks away."},
   {line:'never_heard_of_her',t:'“Never heard of her.”',r:"“You will.”"},
   {line:'how_friends',tags:['asks'],note:['vivienne','Knows Vivienne Ashford of Prairie Avenue. They were sent out of the same dancing class.'],t:'“How did you two get to be friends?”',r:"“We were both sent out of the same dancing class. I was laughing. She wasn't.”"}]}
];
function eleanorMeet(){
  const w=S.women.eleanor;w.met=true;addNote(w,'where',AWAY.eleanor.where());
  runScene('eleanor',[
   {learn:season()===3?["skates","Skates far too fast. Laughs at her own crashes."]:["bicycle","Rides a safety bicycle, far too fast. Laughs at her own crashes."],txt:season()===3?"A young woman comes flying across the frozen pond on skates, far too fast, misses a child, and crashes straight into you. You both go down in the snow.":"A young woman on a safety bicycle comes tearing down the path far too fast, swerves to miss a dog, and goes straight into the hedge beside you.",opts:[
     {line:'help_her_up',t:'Help her up.',r:"“Thank you. I'm fine. Mostly.”"},
     {line:'pick_her_up_and_check',t:season()===3?'Pick her up and check her skates.':'Lift the bicycle out and check the chain.',chk:['mig',10],r:"“Oh, you're useful,” she says, delighted."},
     {line:'laugh',t:'Laugh.',r:"“It's not funny!” She's laughing harder than you are."},
     {line:'should_a_lady_be_doing',t:'“Should a lady be doing that?”',r:"“Should a gentleman be that dull?”"}]},
   {learn:["father","Her father Walter Price owns a dry-goods business and disapproves of everything fun."],txt:"“Eleanor Price.” She shakes your hand like a man. “My father would die if he saw me. He thinks this is for clerks and lunatics.”",opts:[
     {line:'which_are_you',t:'“Which are you?”',r:"“Lunatic. Obviously.”"},
     {line:'your_father_may_be_right',t:'“Your father may be right.”',r:"“He usually thinks so.”"},
     {line:'race_you_next_time',t:'“Race you next time.”',chk:['ner',11],r:"“Monday. Seven sharp. Don't be slow.”"},
     {line:'price_as_in_price_dry',t:'“Price — as in Price Dry Goods?”',r:"“The very same. Please don't be impressed.”"}]},
   {txt:"She brushes off her skirt. “Well. I'd better go before someone recognizes me.”",opts:[
     {t:'“Might I call on you properly?”',tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.canAsk?"“Properly! Leave your card with Mother, then. Good luck.”":"“Let's see if you survive another crash first.”"},
     {t:'“Until next time.”',r:season()===3?"She's already skating off.":"She's already pedaling off."}]}
  ],()=>afterCasual('eleanor'));
}
function eleanorRepeat(){
  const pool=E_TOPICS.filter((t,i)=>i!==4||(liking('eleanor')>=TUNING.unlock.level8&&S.roster.includes('vivienne')&&!S.women.vivienne.met&&!S.flags.vivIntro));
  runScene('eleanor',[pickTopic('eleanor',pool),giftStage('eleanor'),{txt:"She checks her watch. “I'm due home before Mother notices.”",opts:[
    {t:askLine('eleanor','“May I call on you?”'),tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.called?askReply(w):w.canAsk?"“Leave your card. Mother decides.”":notSure('eleanor')},
    {t:'“Go — I’ll see you here.”',r:"She waves without looking back."}]}],()=>afterCasual('eleanor'));
}
function eleanorDate(d){
  const w=S.women.eleanor;
  if(d.kind==='call')return [
   {learn:["parlor","Her mother judges callers by their clothes and their prospects."],txt:"Mrs. Price receives you in a parlor so full of furniture you can barely move. Her eyes go straight to your suit.",opts:[
     {t:'Compliment the room, carefully.',chk:['cha',11],fam:'compliment_the_room_carefully',r:"Mrs. Price warms, as far as she can."},
     {line:'talk_honestly_about_your_work',t:'Talk honestly about your work.',f:S.hired.dock||S.hired.bartend?-1:0,r:"Mrs. Price's smile becomes very fixed."},
     {t:'Mention your savings at the bank.',needs:{banked:20},fam:'mention_your_savings_at_the',r:"“How prudent,” Mrs. Price says, meaning it."},
     {t:'Ask after her health.',fam:'ask_after_her_health',r:"Forty minutes on her nerves follow."}]},
   {learn:["walter","Walter Price measures men by their bank accounts."],txt:"Walter Price arrives, still in his coat. “And what is it you do, young man?” He says 'young man' the way other men say 'pickpocket.'",opts:[
     {t:`Tell him plainly. You have ${fmt(worth())} to your name.`,shows:{has_saved:50},enough:{fam:'savings_enough',r:"He grunts. “Not nothing.”"},short:{shows:{has_saved:20},enough:{fam:'savings_some',r:"He doesn't bother to hide his opinion."},short:{fam:'savings_short',r:"He doesn't bother to hide his opinion."}}},
     {t:'Talk shop: wholesale prices, freight rates, the spring trade.',chk:['acu',12],fam:'talk_shop_wholesale_prices_freight',r:"He sits down. You've found the only thing he loves."},
     {t:'“I mean to rise, sir.”',fam:'i_mean_to_rise_sir',r:"“Everyone means to.”"},
     {line:'joke_about_it',t:'Joke about it.',fam:'joke_about_it',r:"Eleanor snorts. Her father does not."}]},
   {learn:["rescue","Desperate to escape her parents' parlor."],txt:"Behind her father's back, Eleanor catches your eye and mouths: <i>save me</i>.",opts:[
     {line:'invent_a_reason_for_a',t:'Invent a reason for a turn around the garden.',chk:['cha',12],r:"Thirty glorious minutes among the rosebushes. She talks the whole time."},
     {line:'stay_perfectly_polite',t:'Stay perfectly polite.',fam:'stay_perfectly_polite',r:"She sighs, very quietly."},
     {line:'wink_at_her',t:'Wink at her.',r:"Her mother sees. So does she. Only one of them is pleased."},
     {line:'pretend_not_to_see',t:'Pretend not to see.',r:"She looks away, disappointed."}]},
   giftStage('eleanor'),partStage('eleanor')];
  return [
   {learn:["bold","Bets big and laughs when she loses."],txt:"Washington Park on race day: silk colors, dust, ten thousand people shouting. Eleanor grips your arm. “Who do we back?”",opts:[
     {line:'back_the_long_shot_with',t:'Back the long shot, with a dollar of yours.',chk:['ner',12],needs:{money:1},tags:['lasting'],fx:()=>{if(rnd()<.35){S.money+=4;toast('The long shot came in! You won $4.')}},r:"You both scream yourselves hoarse."},
     {line:'back_the_favorite_safely',t:'Back the favorite, safely.',r:"“Coward,” she says fondly."},
     {line:'refuse_to_bet',t:'Refuse to bet.',r:"“Then why did you come?”"},
     {line:'let_her_pick_the_horse',t:'Let her pick the horse.',r:"Her horse comes in last. She's thrilled anyway."}]},
   ()=>!hasNote(w,'runaway')&&likes(w,'level10')?{learn:["runaway","She's secretly saving to run away and see the world."],txt:"She lowers her voice. “I've been saving. Two hundred dollars. One day I'm getting on a ship, and I'm not coming back.”",opts:[
     {line:'take_me_with_you',t:'“Take me with you.”',r:"She stares at you. Then she laughs, and doesn't say no."},
     {line:'your_father_would_be_furious',t:'“Your father would be furious.”',r:"“That's rather the point.”"},
     {line:'dont_go',t:'“Don’t go.”',r:"“Give me a reason.”"},
     {line:'thats_wonderful',t:'“That’s wonderful.”',r:"“You don't think I'm mad?”"}]}:pickTopic('eleanor',E_TOPICS,'races'),
   giftStage('eleanor'),()=>heartScene('eleanor'),partStage('eleanor')];
}

/* What she's looking for, what she likes about you, turning you away, and how she takes
   an outing she has no scenes of her own for (see own-moments.js). */
HEARTS.eleanor={
 looking:{learn:['lookingfor',"Wants someone to run away with, not someone to be kept safe by."],txt:"“Mother's got a list,” Eleanor says. “For my husband. Income, church, teeth. I told her I'd got one too.” She counts on her fingers. “He has to laugh when it goes wrong. That's the first. I haven't needed a second.”",opts:[
  {line:'look_whats_going_to_go_wrong',t:"“What’s going to go wrong?”",r:"“Everything!” says Eleanor radiantly. “Boats! Camels! I can't WAIT.”"},
  {line:'look_im_excellent_when_it_goes',t:"“I’m excellent when it goes wrong. I’ve had practice.”",r:"She looks at you as if you'd just told her you owned a ship."},
  {line:'look_how_are_your_mothers_views',t:"“How are your mother’s views on teeth?”",r:"“Firm,” says Eleanor. “Like the teeth.”"},
  {line:'look_youll_want_someone_steady',t:"“You’ll want someone steady.”",r:"“I've had steady,” she says. “It came with a banker.”"}]},
 h:{note:"Likes the look of me, and says so.",txt:"“I may as well tell you,” Eleanor says. “When you come round a corner I think, oh GOOD. Before you've said a word. It's a very satisfactory face.”"},
 c:{note:"Likes that I never talk down to her or tell her no.",txt:"“Do you know you've never once told me to be careful?” Eleanor says. “I noticed on Tuesday. I nearly fell off.”"},
 f:{note:"Likes that we laugh at the same things.",txt:"“I got the giggles at Mother's dinner,” Eleanor says. “Over the fish. It was what you said about — well. I had to be excused. It was heaven.”"},
 answers:{more:"“Your ears,” says Eleanor. “No, truly! Your ears are ridiculous. I'm very fond of them.”",back:"You tell her. She walks backwards in front of you the whole time so she won't miss any, and hits a lamppost.",head:"“Then we'll both be impossible,” says Eleanor. “Nobody will have us. We'll have to go to sea.”",shrug:"“Don't be modest, it's so slow,” says Eleanor."}
};
SENT_AWAY.eleanor={txt:"Eleanor flings the door open, sees you, and pulls it nearly shut behind her. “Oh, you gorgeous idiot,” she whispers. “Mother's in the hall with a banker's son for comparison. I can't take you past her like that!”",
 sorry:"“You ARE sorry, aren't you,” she says. “Go home and get in a tub. Go on. Run.”",work:"“I know you did, I think it's splendid,” she whispers, “and she'll have you put out with the ashes.” The door shuts.",go:"You hear her in the hall, loudly: “Nobody, Mother! A man about some coal!”"};
VIEWS.eleanor={
 park:"Lincoln Park on a Sunday afternoon: families, nursemaids, a brass band somewhere. Eleanor walks as if walking were a race she was too polite to mention.",
 ice:"Marble tables, strawberry ice, couples pretending not to look at each other. Eleanor has tried yours, hers, and, when the gentleman wasn't looking, some of the next table's.",
 dawn:"The lakefront at dawn, empty and gray and enormous. Eleanor is up on the breakwater with her arms out. “You could just GO,” she says. “You could just get on something and go.”",
 lecture:"A packed public lecture on electricity, gaslight hissing overhead. Eleanor sat through forty minutes for the promise of a spark. When it came she shouted “HA!” and a professor turned around.",
 dance:"Turner Hall on a Wednesday night: a loud band, a louder crowd, polkas until ten. Eleanor's hair has come down on one side. She's stamping. She has never looked less like a Price.",
 dig:"The gravel shore below Lincoln Park, wind off the lake, cold hands. Eleanor finds a shell and wants to know how far it swam. She's soaked to the knee and hasn't noticed.",
 show:"Vaudeville on State Street: jugglers, a tenor, a trained dog. When they ask for a volunteer, you have to hold on to the back of Eleanor's coat.",
 opera:"The opera house: two gallery seats, gilt and velvet far below you. Eleanor crosses her ankles. She uncrosses them. “How many more verses has she got?” she whispers. There are nineteen."
};

/* She isn't ready to say yes (notSure). */
NOT_YET.eleanor={
 h:["“You're awfully good-looking,” says Eleanor cheerfully. “So was the banker. I need to know you're not secretly a banker.”","“If it were only faces I'd say yes,” Eleanor says. “But you might be dull! You might be hiding it!”"],
 c:["“You're so nice to me,” says Eleanor. She sounds worried. “You wouldn't turn out to be careful, would you?”","“I do like how you talk,” Eleanor says. “I just don't know if you'd DO any of it.”"],
 f:["“You're the funniest person I know,” says Eleanor. “But you've never got into any trouble with me. I don't know what you're like in trouble.”","“Oh, don't make me laugh, I'm trying to decide,” says Eleanor, and doesn't."],
 none:["“I hardly know you!” says Eleanor. “We haven't broken a single thing yet.”"]
};
AWAY.eleanor={where:()=>(season()===3?'Skates':'Rides her bicycle')+' in Lincoln Park on Monday, Wednesday and Friday mornings.',
 learn:["father", "Her father Walter Price owns a dry-goods business and disapproves of everything fun."],
 who:"“Eleanor Price!” she says, and shakes your hand hard. “If a tall man with whiskers asks, you haven't seen me. That's Father. He's in dry goods. He's against this.”",
 end:"Eleanor looks over her shoulder. “I'm meant to be on a blanket with an aunt,” she says.",
 yes:"“Oh, properly!” says Eleanor. “Leave your card with Mother, then. Good luck.”",
 bye:"She's gone before you've finished saying it.",
 opts:[
  {line:'away_hiding',t:'“Who are we hiding from?”',r:"“Everyone,” says Eleanor, enchanted. “Keep your head down.”"},
  {line:'away_what_next',t:'“What are you going to do next?”',r:"“I hadn't got that far!” she says. “That's the best part.”"},
  {line:'away_go_back',t:'“Won’t they be worried?”',r:"“They're always worried,” says Eleanor. “It gives them something to do.”"}],
 spots:{
  "Independence Day":{see:'See what the shouting is',first:"A sack race has gone badly wrong. The young woman at the bottom of the pile isn't in the race at all. She crawls out laughing, with grass in her hair and one shoe.",
   again:"There's been a disaster in the sack race. Eleanor crawls out from under it with grass in her hair. “It's YOU!” she says."},
  Christmas:{see:'Skate on the pond with the crowd',first:"Somebody's made a chain of twenty skaters, and the young woman on the end of it has just been let go. She arrives at your feet, on her back, in a good deal of snow.",
   again:"Eleanor comes off the end of a chain of skaters at a terrible speed. You're what she uses to stop."}}
};
