/* ---------- Jo ---------- */
const J_TOPICS=[
 {learn:["manager","The theater manager wants to replace her with a younger singer."],txt:"Backstage, the manager is fussing over a seventeen-year-old soprano in a loud, flattering voice. Jo watches, chewing a pickle very slowly.",opts:[
   {t:'“He’s a fool.”',tags:['charming'],e:1,r:"“He's a fool with a payroll.”"},
   {t:'“She is very pretty.”',tags:['charming'],e:-1,r:"Jo takes another pickle and turns her back on you."},
   {t:'A cutting remark about the manager’s waistcoat.',tags:['funny'],chk:['hum',12],e:1.5,r:"Jo chokes on her pickle laughing."},
   {t:'“Are you worried?”',tags:['ask'],e:1,r:"“I'm thirty. I'm always worried.”"}]},
 {learn:["shakespeare","Reads Shakespeare to the stagehands between acts. They adore her."],txt:"The stagehands are gathered around Jo, who is reading Macbeth aloud and doing all the voices.",opts:[
   {t:'Listen quietly.',tags:['charming'],e:1,r:"She does Lady Macbeth straight at you. You'll have dreams."},
   {t:'Take a part.',tags:['charming'],chk:['acu',12],e:1.5,r:"You're a terrible Banquo. The stagehands cheer anyway."},
   {t:'Heckle, playfully.',tags:['charming'],e:1,r:"She throws the book at you. Literally. It's a good throw."},
   {t:'“Shakespeare’s dull.”',tags:['charming'],e:-1,r:"Every stagehand in the room turns to look at you."}]},
 {out:"She's slipping most of a week's pay into an envelope addressed in careful handwriting.",when:w=>likes(w,'level6')&&!hasNote(w,'liesl'),learn:["envelope","Sends nearly every dollar she earns somewhere. Won't say where."],txt:"She's counting her pay envelope, slipping most of it into another envelope addressed in careful handwriting.",opts:[
   {t:'Ask who it’s for.',tags:['charming'],chk:['cha',13],e:1.5,note:['liesl','Pays for her little sister Liesl’s convent school in Milwaukee. Nobody knows.'],r:"A long pause. “My sister. Liesl. Convent school. She's going to be a lady.” She says it fiercely."},
   {t:'Say nothing.',tags:['charming'],e:1,r:"She notices you not asking. She likes it."},
   {t:'“Saving for a rainy day?”',e:0,r:"“Something like that.”"},
   {t:'“That’s a lot to send away.”',tags:['charming'],e:-1,r:"“Mind your business.”"}]},
 {learn:["johnnies","Despises stage-door Johnnies: rich men who treat actresses like prizes."],txt:"A rich man with a gold-topped cane is waiting at the stage door with orchids. Jo groans.",opts:[
   {t:'Tell him she’s already gone home.',tags:['charming'],chk:['ner',12],e:1.5,r:"He leaves. Jo, hiding behind a flat, blows you a kiss."},
   {t:'Show her the back way out.',tags:['charming'],e:1,r:"“A man who knows the back way. Dangerous.”"},
   {t:'“Lucky girl.”',tags:['charming'],e:-1,r:"She looks at you like you're one of them."},
   {t:'Stand back and see what she does.',e:0,r:"She sends him off with three words. You don't hear them. He does."}]},
 {out:"She's in a strange quiet mood today, humming a German lullaby to herself.",learn:["milwaukee","From Milwaukee. German family. Hasn't been home in six years."],txt:"She's in a strange quiet mood tonight, humming a German lullaby to herself.",opts:[
   {t:'Ask about home.',tags:['charming'],e:1,r:"“Milwaukee. Beer, Lutherans, and my mother's disappointment.”"},
   {t:'Hum along.',tags:['charming'],chk:['acu',11],e:1.5,r:"She stops, startled, then sings the second verse softly, just for you."},
   {t:'“Homesick?”',tags:['ask'],e:1,r:"“Always. Never.”"},
   {t:'Leave her be.',tags:['charming'],e:1,r:"She squeezes your hand."}]}
];
function joMeet(){
  const w=S.women.jo;w.met=true;addNote(w,'where','Sings at the Vaudeville Theater on Saturday nights.');
  runScene('jo',[
   {learn:["pickles","Eats pickles straight from the jar backstage. Hates champagne."],txt:"After the show, a wrong turn takes you backstage, where the singer from the second act is sitting on a costume trunk eating a pickle out of a jar. There's a bottle of champagne beside her, unopened. “Somebody sent it,” she says. “I hate champagne.”",opts:[
     {t:'“Wrong turn. Sorry.”',tags:['charming'],e:1,r:"“Everyone says that.” She offers you a pickle anyway."},
     {t:'“I came to critique your pickle technique.”',tags:['funny'],chk:['hum',11],e:1.5,r:"She laughs so hard she has to put the jar down."},
     {t:'Praise her singing lavishly.',tags:['charming'],e:-1,r:"“Mm. Heard that one.”"},
     {t:'Ask for her autograph.',tags:['charming'],e:-1,r:"“From a woman eating a pickle? No.”"}]},
   {learn:["thirty","Thirty, and the theater thinks that's old. She's sharp about it."],txt:"“Jo Kessler,” she says. “Thirty years old, which in this business is a hundred. Don't say anything nice. I can't stand it.”",opts:[
     {t:'Say something nice anyway.',tags:['charming'],chk:['cha',12],e:1,r:"She rolls her eyes. She's pleased."},
     {t:'“Thirty’s young.”',tags:['charming'],e:-1,r:"“Not here it isn't.”"},
     {t:'Say something rude, cheerfully.',tags:['charming'],chk:['ner',12],e:1.5,r:"“Oh, I like you,” she says, appalled."},
     {t:'“Why sing, then?”',tags:['ask'],e:1,r:"“Because I'm good at it. And it pays for... things.”"}]},
   {txt:"The stage manager bellows for her.",opts:[
     {t:'“Might I call on you?”',e:0,tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.canAsk?"“Call on a vaudeville singer? Your mother would faint.” She considers. “Saturday, after the show. Stage door. Bring pickles.”":"“Come back to a few more shows first.”"},
     {t:'“I’ll see the show again.”',e:0,r:"“Front row. I'll be watching for you. Maybe.”"}]}
  ],()=>afterCasual('jo'));
}
function joDate(d){
  const w=S.women.jo;
  if(d.kind==='call')return [
   {learn:["supper","Likes a late supper at a cheap German place after the show. Hates fancy restaurants."],txt:"Supper after the show, at a cheap German place where everyone knows her. She orders for both of you without asking.",opts:[
     {t:'Eat whatever arrives.',tags:['charming'],e:1,r:"Pickled herring, black bread, beer. It's wonderful."},
     {t:'Complain that you didn’t get to choose.',tags:['charming'],e:-1,r:"“Then go to Delmonico's.”"},
     {t:'Raise a toast to her performance.',tags:['charming'],chk:['cha',11],e:1,r:"The whole table joins in. She pretends to hate it."},
     {t:'Order champagne for the two of you.',tags:['charming'],e:-1,r:"“I hate champagne.” She drinks your beer instead."}]},
   {learn:["notashamed","Watches whether I'm ashamed to be seen with her."],txt:"A table of rough men recognizes her and starts singing her song, badly, at her.",opts:[
     {t:'Sing along, louder.',tags:['funny'],chk:['ner',12],e:1.5,r:"The whole room joins in. Jo laughs until she cries."},
     {t:'Ask them to stop.',tags:['charming'],e:1,r:"They stop. Jo looks oddly touched."},
     {t:'Laugh.',tags:['funny'],e:1,r:"She laughs too."},
     {t:'Look embarrassed to be seen with her.',tags:['charming'],e:-1,r:"She notices. She always notices."}]},
   giftStage('jo'),partStage('jo')];
  return [
   {learn:["frontrow","Sang a whole verse straight at me from the stage."],txt:"From the front row, you watch Jo sing. Halfway through, she finds you in the crowd and sings the next verse straight at you.",opts:[
     {t:'Hold her gaze.',tags:['charming'],e:1.5,r:"The audience turns to see who she's singing to. You don't care."},
     {t:'Look away, embarrassed.',tags:['charming'],e:-1,r:"She finishes the verse to someone else."},
     {t:'Stand and applaud in the middle of the song.',tags:['funny'],chk:['ner',12],e:1,r:"Scandalous. She nearly breaks character laughing."},
     {t:'Whistle.',tags:['charming'],e:-1,r:"“Stage-door Johnny,” she mouths at you, not kindly."}]},
   ()=>hasNote(w,'liesl')&&!S.flags.jLiesl?{txt:"“Liesl wrote,” she says, waving a letter. “She came top in French. Top! My sister, the lady.”",opts:[
     {t:'“You did that.”',e:1.5,tags:['charming','lasting'],fx:()=>{S.flags.jLiesl=1},r:"Jo turns away fast so you won't see her face."},
     {t:'“We should visit her.”',e:1.5,tags:['charming','lasting'],fx:()=>{S.flags.jLiesl=1},r:"“In Milwaukee? With you?” She looks at you as if you'd offered her the moon."},
     {t:'“Does she know where the money comes from?”',e:-1,tags:['ask','lasting'],fx:()=>{S.flags.jLiesl=1},r:"“No. And she never will.” A door closes."}]}:pickTopic('jo',J_TOPICS),
   giftStage('jo'),partStage('jo')];
}
