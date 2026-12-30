/* TUNING — every adjustable number and formula weight in one place.
   (spec) = agreed in the design spec. (draft) = picked to make v2 run; see
   docs/OPEN_DECISIONS.txt → V2 DRAFTS. Code refers to these by name. */
const TUNING={
  skills:{
    startMin:1, startMax:3,            // (spec) random whole number at start
    oddsMin:1, oddsMax:10,             // (spec) Odds, fixed for life
    max:10,
    yearlyGain:.25,                    // (existing) every skill, each new game year
    checkSuccessGain:.25               // (existing) skill used in a passed conversation check
  },
  /* Skill gained per shift: [main number × your score (0–1), + base].
     Designer 2026-12-25: Might and Acumen main numbers lowered by 0.1 (docks .3, forge .35, telegraph .3, trade .12 per right call); clerk Acumen and Charisma unchanged. */
  jobGain:{
    dock:{mig:[.2,.1]}, smithy:{mig:[.25,.1]}, telegraph:{acu:[.07,.03]},   // (designer) a perfect telegraph shift gives .1
    clerk:{cha:[.25,.08], acu:[.1,0]}, bartend:{cha:[.25,.08], hum:[0,.08]},
    trade:{acu:[.02,.1]}               // trade: per right call, not score
  },
  growth:{                             // (draft unless noted)
    activity:.15,                      // (approved default) gymnastics, sparring, pool, lectures
    pairShare:1/3,                     // (spec) paired skill gets a third
    exerciseStamina:.1,                // stroll, park walk, park date, gym
    physicalShiftStamina:.03,          // docks, forge, fights
    dangerousShiftNerve:.03,           // (designer) each shift at a dangerous job: docks, forge, fights
    saloonVisitHumor:.05,
    paperHumor:.03,
    theaterHumor:.05, theaterComicHumor:.1
  },
  rolls:{
    die:{min:1,max:10}                 // (spec) skill dice d1–d10
  },
  health:{                             // (draft) per night
    starvingAfter:2,                   // (draft) nights without food before Hungry reads Starving; from then on a night without food does the starving harm
    rest:6, hungry:-12, starving:-24, dirty:-2, cold:-12, overwork:-10, heavy:-4,
    noDayOff:-3, noDayOffAfter:7, laudanum:-3,
    overworkShifts:3,
    staminaBase:1.25, staminaPerPoint:.05   // losses × (base − perPoint × Stamina)
  },
  injury:{
    baseRisk:{dock:.05,smithy:.05,brawl:.05},  // (draft) the spec's example rate
    doublingHealth:23.3,               // (spec) risk doubles every ~23 Health lost
    cap:.95,                           // (spec)
    sufferExtra:.10,                   // (spec, revisit)
    healthPerSeverity:10,              // (spec)
    laudanumCost:.4,                   // (existing)
    sweatDays:2,                       // (designer: “a couple days”) days in bed to break the laudanum habit
    addictionPerDose:.2                // (existing) chance = this × doses taken
  },
  turner:{                             // (draft) admission
    priceConcert:.25, priceShow:.1, priceDance:.25, priceLecture:.1, priceFree:0
  },
  amateur:{warm:.6, base:.5},                   // (draft) gain = activity × (base + score)
  pool:{price:.1},                     // (draft)
  brawl:{dc:{won:23, lost:27},   // what the last roll has to beat, by who had the better of the rounds: at average skills you win about 60% or 25% (designer)
    winMin:1.2, winMax:3.6, lose:.4},   // (draft)
  library:{
    loanDays:7,                        // (spec)
    sessionsMin:2, sessionsMax:5,      // (spec)
    gainMin:.25, gainMax:.45,          // (spec) Acumen; (draft) same for a skill book's skill
    lateFeePerDay:.01                  // (spec); one book out at a time (draft, built into library.js)
  },
  encounters:{
    chance:.075,                       // (spec)
    dc:{easy:6, normal:10, hard:14},   // (draft) d20 + skill + Nerve
    oddsDc:{easy:12, normal:16, hard:20},   // (draft) d20 + Nerve + Odds die
    repSmall:.15, repBig:.30           // (designer)
  },
  economy:{inflation:.03, rentRise:.5},   // (designer) prices and wages rise 3% a year; the boarding house 50¢ a week each year
  jobs:{goodShift:.6, holidayPay:1.5, mindlessAfter:3, mindlessScore:.75, quitDays:14, firedDays:21},    // (draft) goodShift: a score that counts toward a promotion. (designer) holidayPay: time and a half. mindlessAfter: perfect shifts before you can work one mindlessly; mindlessScore: how far up the pay range that pays. The days: how long before they'd take you back; never shown
  fight:{rounds:3, green:5, red:3, show:[700,550,450], gap:120,   // (draft) circles per round, how long each stays up (ms), pause between
    roundsForBonus:2, bonusDie:4},     // (designer) win at least 2 of 3 rounds: +1d4 on the roll that decides it
  pickpocket:{holds:10, chance:.005, share:.3},   // (designer, 2026-12-29: way down; the number is a draft) once a day, on your way somewhere with this much cash
  races:{tipReal:.5},                  // (draft) chance that a tip you overhear is real
  luck:{faroVoid:24, racesWin:26, tradeHalve:24},   // (draft) d20 + Nerve + Odds die
  gambling:{nerveGain:.15, habitPerGame:.05, breakAfter:3, tradeDays:3},   // (existing) per night at the tables; (designer) breakAfter: times in a row you walk past to end the habit; (draft) tradeDays: days on the trading floor in the last seven that count as trading heavily
  means:{working:1, pay:1},               // (draft) the life you can offer: working + pay × √(a week's pay), + your home
  undo:{perLife:2},   // (designer)
  notes:{low:.5, mid:.7, midFrom:3, allFrom:5, giftsFrom:8, likesGap:7},   // (designer) Acumen: chance a fact reaches your notebook; 8+ also lists all gifts she'd like. likesGap: days before the talk gets round to what she likes again
  /* What happens between you and a woman: see data/outcomes.js and data/feelings.js. */
  firstImpression:{charismaDivisor:10},   // (spec) +Charisma/10
  herAnswer:{standingWeight:2, elopePerStanding:.15,   // (designer) her life = (wealth + 2×standing)/3; elope bar = needed + standing×0.15
    close:2},                                              // (draft) this near to a yes, she hints at what's in the way
  news:{daysKept:7},                                       // (draft) then it drops out of Current events
  liking:{attraction:.6, courtship:.4},   // (designer) her overall view of you, 0–10
  unlock:{refuse:1, call:2, level5:3, level6:3.5, level8:5, level10:6},   // (designer) liking needed; refuse = below this she won't see you again
  kiss:{liking:5, dc:12},                                  // (designer) the rules, (draft) the numbers: with this much liking a kiss always works; dc: the Nerve roll below that
  talk:{share:.25},                                        // (draft) what each moment of a longer talk counts for
  howItWent:{delighted:1, warmly:.5, pleasant:.1, polite:-.05, cooled:-.5},     // (draft) all she felt in one conversation, added up
  heart:{looksWeight:.5, remarks:{looks:6, charm:1.5, funny:1.5}},                                          // (draft) your looks count this much when she says what she likes about you
  courtship:{seriousAfter:3, seen:.3, rumor:.15},          // (designer) outings running, with nobody else, before you're courting her; (existing) chances that word gets around
  reputation:{start:5, poor:3, good:6,  // (designer) 0–10; below poor = poor, good and up = good
    fired:-2, seenWithActress:-1, bribe:-.5,
    promoted:1, firstHomeBought:1, fullWeek:.25, goodShow:.25, volunteered:.25},   // (designer, 2026-12-28) ways to earn it
  favor:{start:5, cold:3, warm:6},      // (designer) her family's favor, 0–10; + first impression on the first call
  parents:{lowMoneyLove:4},             // (designer) a family that cares little about money: love for money ≤ this
  elope:{repLoss:-2}                   // (draft)
};
