PROPOSALS — designs that are agreed but not built yet.
When one is built, it goes into CHANGELOG.md and leaves this file.
Open questions about them are in OPEN_DECISIONS.txt.
Last tidied 2026-12-25.
============================================================================

HOMES (agreed 2026-12-24; built 2026-12-27, except means and the business)
- Homes: boarding house (room only or room and board, built), cottage flat,
  apartment flat, own house, mansion.
- Each is bought in its own neighborhood: cottage flat and worker's house in
  Bridgeport, mansion on Prairie Avenue.
- The apartment flat is above the bakery (designer, 2026-12-27);
  once you live there, tapping that building is also "go home."
- Where you live counts toward your means (what people can see), and toward
  her parents' "lowest home they accept."
- The mansion can't be bought on wages: it needs a business (designer, 2026-12-27).
- Prices (designer, 2026-12-27: "these are the prices. it should work exactly
  like this"). Real 1880s Chicago prices. A game week is a season, so it costs
  three months.

  Place                       Price         Down   Per month      Per game week
  Boarding house, room only   -             -      about $9-17    $26-52
  Boarding house, with meals  -             -      about $22-30   $65-91
  Cottage, rented             -             -      $10            $30
  Apartment, rented           -             -      $37.50         $112.50
  House, building and loan    $1,230        $308   $9.20          $28
  House, from a builder       $1,050-1,500  $100   $9-11          $27-33
  Mansion                     $20,000       $5,000 $150           $450

  Building and loan: 25% down, $10 a month per $1,000 borrowed at 6%, paid off
  in about 11-12 years. Builder: the payments only cover interest.
  Sources: Citizens' Association tenement report (1884); Dexter, Co-operative
  Savings and Loan Associations (1889); 1886 flat ads. The boarding house is
  from undated ads, and the mansion's terms are worked out from the house's.
- Where a price is a range, the game uses the middle: $39 and $78 for the
  boarding house, $1,275 for the builder's house. Paid off means 47 game weeks.
- Wages haven't changed: they're still for one real week.

MEANS FROM HOME AND BUSINESS (agreed)
- Means = what people can see or hear: where you work, what business you
  own, where you live. Never your bank balance. Built today from your job
  only; home and business are to be added once homes and ownership exist.
- Each family weighs job, business and home by its own preferences.

PROMOTIONS (agreed)
- A job's relevant skills help you get promoted; Charisma does this for
  people jobs (clerk, bartender) the way Might does for physical work.
  There is no promotion system yet. Design TBD.

SKILL USES AGREED BUT NOT YET WIRED IN
- Acumen die on checks in non-dangerous careers: v2 hires through
  help-wanted ads, so there are no career checks for it to apply to yet.
- Reflexes die on physical jobs (it applies to fights and encounters only).
- Humor: better bartender tips (bar pay uses Charisma now); a well-timed
  joke with her family can warm them or backfire.
- Nerve shapes how confident you seem: first impressions, her family, others.
- Charisma first impression on other people (it works on her family now).

PROFESSIONS (agreed; need school, which v2 leaves out)
- Lawyer, doctor, architect, druggist, professor: respectable, modest pay;
  impress learned families more than moneyed ones. Lawyer, doctor and
  druggist each also get an illegal way to make money.
- University books from the library raise your grade (every reading session
  counts) once school exists.

SCHOOL (agreed; left out of v2)
- A degree is 16 classes, all must pass; law and medicine take more.
- Grade rises by studying university books and attending class.
- Two semesters: autumn into winter (no classes over Christmas), then winter
  to the end of spring. No summer term. 4 classes a semester = 2 years.
- Acumen sets how hard school is on your Health, how fast you finish, and
  whether you finish at all.

TESTS (requested 2026-12-24)
- Playthrough tests in code, run against the game: five 56-day runs, each
  with its own goal (courtship; jobs; money and life progression; all three;
  a single life of jobs, money and activities). A first bot exists in
  tests/playthroughs/run.py.
- A review of each run for skills, money, health, courtship pace and jobs
  growing too fast or too slow for a 2–8 year game.
- Bounds tests in code that fail when tuning pushes values out of range.
