PROPOSALS — designs that are agreed but not built yet.
When one is built, it goes into CHANGELOG.md and leaves this file.
Open questions about them are in OPEN_DECISIONS.txt.
Last tidied 2026-12-25.
============================================================================

HOMES (agreed 2026-12-24; built 2026-12-27, except means and the business)
- Homes: boarding house (room only or room and board, built), cottage flat,
  apartment flat, worker's house, brick house (added by
  the designer, 2026-12-27), mansion.
- Each is bought in its own neighborhood: cottage flat and worker's house in
  Bridgeport, brick house on the Near North Side, mansion on Prairie Avenue.
- The apartment flat is above the bakery (designer, 2026-12-27);
  once you live there, tapping that building is also "go home."
- Where you live counts toward your means (what people can see), and toward
  her parents' "lowest home they accept."
- The mansion can't be bought on wages: it needs a business (designer, 2026-12-27).
- Prices (designer, 2026-12-27): real 1880s Chicago prices. A day costs what a
  day cost then; monthly prices are divided into real weeks.

  Place                       Price     Down     Per month   Each Sunday
  Boarding house, room only   -         -        -           $2
  Boarding house, with meals  -         -        -           $5
  Cottage, rented             -         -        $10         $2.30
  Apartment, rented           -         -        $37.50      $8.65
  House, building and loan    $1,230    $308     $9.20       $2.12
  House, from a builder       $1,275    $100     $10         $2.30
  Brick house                 $6,150    $1,537.50 $46.13     $10.64
  Mansion                     $20,000   $5,000   $150        $34.60

  Building and loan: 25% down, $10 a month per $1,000 borrowed at 6%. Builder:
  the payments only cover interest. A mortgage has a remaining principal, and
  you can pay extra on it at the bank (designer; built).
  Sources: Citizens' Association tenement report (1884); Dexter, Co-operative
  Savings and Loan Associations (1889); 1886 flat ads. The boarding house is
  from undated ads, and the mansion's terms are worked out from the house's.
  Brick house: Design 36, $5,000 to build (National Building Plan Association,
  Detroit, 1888), plus a lot in the same proportion as the worker's house (23%).
  No Near North lot price found.
- The bigger the home, the more coal it burns, and every step up needs one more
  set of furniture, bought once (designer, 2026-12-27; built).

  Home        Coal, next to   Furniture on top of the last home's
              one room
  Cottage     1.5 times       stove $14, ash bedroom set $17, table $1.25,
                              4 chairs $1.60: $33.85
  Apartment   2.5 times       oak parlor set $35, dining table $8,
                              6 chairs $3: $46
  House       3 times         oak bedroom set $23, sideboard $9, mirror $12: $44
  Brick house 4.5 times       walnut parlor set, 2 walnut bedroom sets: $81
  Mansion     24 times        the top of the same list: $1,396

  Furniture is from the Mutual Furniture Co. price list (New York, 1887), at
  its lowest prices except for the mansion. The stove is from Sears, 1897.
  Coal: a four-room dwelling burned about 4 tons a year (Philadelphia, 1892);
  the mansion is from Glensheen in Duluth, 65-150 tons a year (from 1908).
  The apartment and house go by their seven rooms.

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
