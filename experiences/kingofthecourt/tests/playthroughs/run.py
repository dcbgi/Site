"""Playthrough bot for King of the Court v2.
Plays 5 lives x 56 game days with different strategies and logs every day to JSON.
Harness shortcuts (runtime only, game files untouched):
  - job/gambling/amateur minigames are replaced in the page by a simulated quality q
    (random 0.4-0.95) that calls the same payout()/done() the real game calls;
  - the green/red reveal delay is skipped (reveal() calls back immediately).
Usage: python3 run.py [A B C D E]
"""
import json, random, sys, os, time
from playwright.sync_api import sync_playwright

OUT = os.path.dirname(os.path.abspath(__file__))
import pathlib
URL = (pathlib.Path(__file__).resolve().parents[2] / 'v2' / 'index.html').as_uri()
DAYS = 56

PATCH = r"""
window.__q=()=>.4+Math.random()*.55;
window.reveal=(el,ok,p,then)=>then();
window.mgDock=()=>{const q=__q();advance(2);payout('dock',q,.8+.8*q,[['mig',.3*q+.1]])};
window.mgForge=()=>{const q=__q();advance(2);payout('smithy',q,1.1+1.3*q,[['mig',.35*q+.1]])};
window.mgMorse=()=>{const q=__q();advance(1);payout('telegraph',q,.35+.45*q,[['acu',.3*q+.1]])};
window.mgClerk=()=>{const q=__q();advance(1);payout('clerk',q,.4+.5*q+.05*sk('cha'),[['cha',.25*q+.08],['acu',.1*q]])};
window.mgBar=()=>{const q=__q();advance(1);payout('bartend',q,.5+.7*q+.05*sk('cha'),[['cha',.25*q+.08],['hum',.08]])};
window.mgFaro=()=>{let net=0;for(let i=0;i<4;i++){if(S.money<.25)break;const r=Math.random();if(r<.08){S.money+=.25;net+=.25}else if(r<.16){if(!luck(TUNING.luck.faroVoid)){S.money-=.25;net-=.25}}}
  S.gamN++;gain('ner',.15);if(!S.hook.gam&&rnd()<.05*S.gamN)S.hook.gam=true;advance(1);closeOv()};
window.mgRaces=()=>{if(S.money>=.25){S.gamN++;let win=Math.random()<.3;if(!win&&luck(TUNING.luck.racesWin))win=true;S.money+=win?.25*3:-.25}gain('ner',.15);advance(1);closeOv()};
window.mgTrade=()=>{const stake=Math.min(10,Math.floor(S.money));let pl=0;for(let i=0;i<3;i++){let g=(Math.random()<.55?1:-1)*(.1+Math.random()*.15)*stake;if(g<0&&luck(TUNING.luck.tradeHalve))g/=2;pl+=g}
  S.money+=pl;S.jobs.trade=(S.jobs.trade||0)+1;S.lastTrade=S.day;gain('acu',.12*2+.1);advance(1);closeOv()};
for(const n of ['mgRhythm','mgRecitation','mgJuggling','mgDancing','mgCardTrick'])window[n]=done=>done(Math.random());
window.__act=(id,rx)=>{const R=new RegExp(rx,'i');const a=actions(id).find(a=>a.ok&&a.run&&R.test(a.label));if(!a)return null;a.run();return a.label};
window.__snap=()=>{const met=Object.keys(S.women).filter(k=>S.women[k].met);
  return {day:S.day,year:year(),season:SEAS[season()],money:+S.money.toFixed(2),bank:+S.bank.toFixed(2),health:+S.health.toFixed(1),clean:S.clean,food:S.food,coal:S.coal,
   sk:Object.fromEntries(Object.entries(S.sk).map(([k,v])=>[k,+v.toFixed(3)])),hired:Object.keys(S.hired),jobs:{...S.jobs},rep:S.rep,inj:S.inj,injName:S.injName||null,
   enc:Object.keys(S.encDone||{}),loan:S.loan?{...S.loan,title:CATALOG[S.loan.i].title}:null,booksFinished:S.__books||0,turner:S.__turner||[],
   prestige:myPrestige(),means:means(),over:S.over,
   women:Object.fromEntries(met.map(k=>{const w=S.women[k];return [k,{liking:+liking(k).toFixed(2),attraction:+attraction(k).toFixed(2),court:+(w.court||0).toFixed(2),charm:+(w.charm||0).toFixed(2),funny:+(w.funny||0).toFixed(2),fam:+w.fam.toFixed(2),aff:+w.aff.toFixed(2),dates:w.dates,gone:w.gone,notes:w.notes.length}]}))}};
"""

WOMAN_RX = 'see Greta|glove counter|Talk with|Wander down|Walk along the bicycle|Walk the bridle|Linger|Go to the dance|See the show|Attend the opera|dish of ice cream|loaf of bread'
JOBRX = {'dock':('docks','Load freight'),'smithy':('smithy','Work the forge'),'telegraph':('telegraph','Telegraph shift'),'clerk':('store','Clerk shift'),'bartend':('saloon','Tend bar')}
JOBPLACE = {'dock':'docks','smithy':'smithy','telegraph':'telegraph','clerk':'store','bartend':'saloon'}

class Bot:
    def __init__(self, page, strat, seed):
        self.p, self.s, self.r = page, strat, random.Random(seed)
        self.log, self.events = [], []
    def E(self, js): return self.p.evaluate(js)
    def note(self, t): self.events.append({'day': self.E('S.day'), 'blk': self.E('S.blk'), 'e': t})

    # ---------- overlay resolution ----------
    def choose_opt(self, opts):
        # opts: list of {t, chk, i}
        want_prop = self.s in 'AD' and self.propose_ok
        good = []
        for o in opts:
            t = o['t']
            if ('ask your family for your hand' in t or 'ask you to marry me' in t) and not want_prop: continue
            if 'Leave' in t and len(opts) > 1 and 'hat' not in t: pass
            good.append(o)
        if not good: good = opts
        for o in good:
            if want_prop and ('ask your family for your hand' in o['t'] or 'ask you to marry me' in o['t']): return o['i']
        for key in ('Give her', 'May I call', 'Will you come out with me', 'Take her hand'):
            for o in good:
                if key in o['t'] and 'Keep it' not in o['t']: return o['i']
        sk = self.E('JSON.stringify(Object.fromEntries(Object.entries(SK).map(([k,v])=>[v,sk(k)])))')
        sk = json.loads(sk)
        chk = [o for o in good if o['chk'] and sk.get(o['chk'], 0) >= 3]
        if chk and self.r.random() < .6: return self.r.choice(chk)['i']
        plain = [o for o in good if not o['chk']] or good
        return self.r.choice(plain)['i']

    def resolve(self, limit=80):
        for _ in range(limit):
            st = self.E("""(()=>{if(S.over)return {over:1};if(!ovOpen)return {closed:1};const c=$('#ovc');
              const h=(c.querySelector('h2')||{}).textContent||'';
              return {h,inj:!!c.querySelector('[data-m]'),eg:!!c.querySelector('#eg'),vow:!!c.querySelector('.slide [data-i]'),cont:!!c.querySelector('#cont'),go:!!c.querySelector('#go'),
               opts:[...c.querySelectorAll('.opts button:not([disabled])')].map((b,i)=>({i,t:b.textContent,chk:(b.querySelector('.chk')||{}).textContent||''})).filter(o=>o.t),
               slots:h.startsWith('See ')?c.querySelectorAll('.acts [data-i]').length:0,row:!!c.querySelector('.row [data-i]'),cl:!!c.querySelector('#cl')}})()""")
            if st.get('over') or st.get('closed'): return
            c = self.p
            if st['inj']:
                m = 'laud' if self.E('S.money') > 3 and self.r.random() < .3 else ('suffer' if self.E('Object.keys(S.hired).some(k=>isDangerous(k))') and self.r.random() < .5 else 'rest')
                self.note('injury:' + self.E('S.injName') + ' ->' + m); c.click(f'[data-m="{m}"]')
            elif st['eg']:
                t = self.E("$('#ovc .say').textContent"); self.note('encounter:' + t[:60])
                c.click('#eg' if (self.r.random() < .8 or not self.E("!!$('#ea')")) else '#ea')
            elif st['vow']:
                self.note('WEDDING'); c.click('.slide [data-i]'); 
            elif st['cont']: c.click('#cont')
            elif st['go']: c.click('#go')
            elif st['slots']: c.click('.acts [data-i]'); self.note('date scheduled')
            elif st['opts']:
                i = self.choose_opt(st['opts'])
                self.p.locator('.opts button:not([disabled])').nth(i).click()
            elif st['row']: c.click('.row [data-i="0"]')
            elif st['cl']: c.click('#cl')
            else: self.E('closeOv()')
        self.note('resolve limit hit: ' + self.E("$('#ovc').textContent.slice(0,80)")); self.E('closeOv()')

    # ---------- doing things ----------
    def go(self, place, rx):
        if self.E('S.over'): return None
        self.E(f"maybeEncounter('street','{place}',()=>{{closeOv()}})"); self.resolve()
        lab = self.E(f"__act('{place}',{json.dumps(rx)})")
        if lab:
            self.resolve()
            self.E(f"maybeEncounter('place','{place}',()=>{{closeOv()}})"); self.resolve()
        return lab

    def survival(self):
        E = self.E
        if E('S.board') is False and E('S.food') <= 2:
            if self.go('store', 'week of groceries') or self.go('bakery', 'bread'): return True
        if E('season()') >= 2 and E('S.coal') < 3 and E('S.money') >= 1.5:
            if self.go('coal', 'week of coal'): return True
        if E('S.clean') < 45:
            if E('S.money') > 3 and self.go('home', 'Bath and laundry'): return True
            if E('S.blk') < 3 and self.go('home', 'Wash up'): return True
        return False

    def due_date(self):
        d = self.E("(()=>{const d=S.dates.find(x=>x.day===S.day&&x.blk===S.blk);return d?HOME[d.who]:null})()")
        if d:
            lab = self.go(d, '^Call')
            if lab: self.note('date: ' + lab); return True
        return False

    def jobs(self, which=None):
        E = self.E
        for k in E('Object.keys(S.hired)'):
            if E(f"expected('{k}')&&S.worked['{k}']!==S.day"):
                if self.go(JOBPLACE[k], JOBRX[k][1]): self.note('shift ' + k); return True
        # get hired
        want = which or ['dock', 'telegraph', 'clerk', 'smithy', 'bartend']
        if E('S.blk') == 0 and E('S.paper!==S.day') and E('S.money') > .3:
            self.go('bakery', 'paper')
        for k in want:
            if E(f"S.hired['{k}']"): continue
            if E(f"MAIN.includes('{k}')&&MAIN.some(m=>S.hired[m])"): continue
            if self.go(JOBPLACE[k], 'Take the job'): self.note('hired ' + k); return True
        return False

    def courting(self):
        E = self.E
        self.propose_ok = False
        # propose?
        if E('S.day') >= 28:
            for (loc, who) in E("Object.keys(LOC).flatMap(l=>womanAt(l).map(w=>[l,w]))"):
                if E(f"S.women.{who}.met&&!S.women.{who}.gone&&liking('{who}')>=15"):
                    self.propose_ok = True
                    if self.go(loc, 'Propose to'): self.note(f'PROPOSED {who} liking={E(f"liking(\'{who}\')"):.1f} decide={E("S.flags.outcome")}'); return True
        # gifts + cards
        if E('S.blk')<2 and E('wd()')!=6 and E('S.money') > 4 and E('Object.values(S.inv).reduce((a,b)=>a+b,0)') < 2:
            met = E("Object.keys(S.women).filter(k=>S.women[k].met&&!S.women[k].gone)")
            if met:
                g = E(f"Object.keys(GIFTS).filter(g=>!GIFTS[g].nogift&&g!=='opera'&&GIFTS[g].p<=S.money-3).sort((a,b)=>giftScore('{met[0]}',b)-giftScore('{met[0]}',a))[0]")
                if g:
                    E(f"S.money-=GIFTS['{g}'].p;S.inv['{g}']=(S.inv['{g}']||0)+1"); self.note('bought gift ' + g)
            if E('!(S.inv.cards>0)') and E('S.money')>2: E("S.money-=.5;S.inv.cards=12")
        # meet / see women where they are now
        spots = E("Object.keys(LOC).flatMap(l=>womanAt(l).filter(w=>!S.dates.some(x=>x.who===w)).map(w=>[l,w]))")
        self.r.shuffle(spots)
        for loc, who in spots:
            if E('S.money') < .8: break
            lab = self.go(loc, WOMAN_RX)
            if lab: self.note(f'woman {who}: {lab}'); return True
        return False

    def activities(self):
        E = self.E; b = E('S.blk'); r = self.r.random()
        opts = []
        if E('!S.loan'): opts.append(('library', 'Browse'))
        if E('S.loan&&S.loan.done<S.loan.need'): opts += [('home', '^Read '), ('park', '^Read ')]
        if E('S.loan&&(S.loan.done>=S.loan.need||S.day>=S.loan.due)'): opts.insert(0, ('library', '^Return'))
        opts += [('turner', 'Perform at amateur|Join the gymnastics|Attend|freethinkers'), ('turner', 'Gymnastics in the gym|Spar in the gym'),
                 ('saloon', 'Play pool'), ('theater', 'See the show'), ('park', 'Stroll'), ('lecture', 'Attend the lecture')]
        if self.r.random() < .15: opts += [('saloon', 'Play faro'), ('races', 'Bet on the races'), ('saloon', 'Fight in the back room')]
        head=[o for o in opts if o[1]=='^Return'];rest=[o for o in opts if o[1]!='^Return'];self.r.shuffle(rest);opts=head+rest
        for place, rx in opts:
            if place == 'library' and rx == 'Browse':
                if E("libOpen()"):
                    E("libraryShelves()"); n = E("document.querySelectorAll('[data-b]').length")
                    self.p.locator('[data-b]').nth(self.r.randrange(n)).click(); self.E('closeOv()'); self.note('borrowed ' + E('CATALOG[S.loan.i].title')); return True
                continue
            before = E('S.loan?S.loan.done:-1')
            lab = self.go(place, rx)
            if lab:
                if 'Read' in lab and E('S.loan&&S.loan.done>=S.loan.need'): E('S.__books=(S.__books||0)+1')
                if place == 'turner': E(f"S.__turner=(S.__turner||[]).concat([{json.dumps(lab)}])")
                self.note('activity: ' + lab); return True
        return False

    def money(self):
        E = self.E
        if E('S.money') > 15 and E('S.blk')<2 and E("!(closedDay())"):
            amt = round(E('S.money') - 8, 2)
            E(f"bankUI({amt})"); self.p.click('#dep'); E('closeOv()'); self.note(f'deposit {amt}'); return True
        cl = E('S.clothes')
        if cl < 2 and E('S.money') > (12 if cl == 0 else 40):
            if self.go('tailor', 'Sunday suit|Tailored|suit'): self.note('bought clothes'); return True
        if E('S.board') is False and E('S.money') > 20: E("closeOv()"); self.go('home', 'Switch to room and board')
        return False

    # ---------- a block ----------
    def block(self):
        E = self.E
        start = (E('S.day'), E('S.blk'))
        for _ in range(4):
            if E('S.over') or (E('S.day'), E('S.blk')) != start: return
            if self.due_date(): continue
            if self.survival(): continue
            s = self.s; did = False
            order = {'A': ['courting', 'jobs_light', 'activities'], 'B': ['jobs'], 'C': ['jobs', 'money', 'activities_lib'],
                     'D': ['jobs', 'courting', 'money', 'activities'], 'E': ['jobs', 'activities', 'money']}[s]
            for step in order:
                if step == 'jobs': did = self.jobs()
                elif step == 'jobs_light': did = self.jobs(['clerk', 'telegraph']) if E('S.money') < 6 else False
                elif step == 'courting': did = self.courting()
                elif step == 'money': did = self.money()
                elif step == 'activities': did = self.activities()
                elif step == 'activities_lib': did = self.activities() if self.r.random() < .5 else False
                if did: break
            if not did:
                if s == 'B' and E('S.blk') < 3: E('advance(1)'); return
                E('advance(1)'); return

    def day(self):
        E = self.E
        while E('S.blk') < 3 and not E('S.over'):
            self.block()
        if not E('S.over'):
            E('closeOv()'); E("__act('home','Sleep|Go to bed')"); self.resolve()

    def play(self):
        self.propose_ok = False
        for _ in range(DAYS):
            if self.E('S.over'): break
            self.day()
            self.log.append(self.E('__snap()'))
        return self.log

def run(strat, seed):
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--allow-file-access-from-files'])
        pg = b.new_page(viewport={'width': 420, 'height': 860})
        pg.route('**/*google*/**', lambda r: r.abort()); pg.route('**/*gstatic*/**', lambda r: r.abort())
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto(URL); pg.evaluate("localStorage.removeItem('chi1885v2')"); pg.reload(); pg.wait_for_timeout(500)
        pg.click('#n1'); pg.wait_for_timeout(200)
        pg.evaluate(PATCH)
        bot = Bot(pg, strat, seed)
        start = pg.evaluate('__snap()')
        t0 = time.time()
        try:
            log = bot.play()
        except Exception as ex:
            errs.append('BOT: ' + repr(ex)[:400]); log = bot.log
        out = {'strategy': strat, 'seed': seed, 'start': start, 'days': log, 'events': bot.events, 'errors': errs, 'seconds': round(time.time() - t0)}
        json.dump(out, open(os.path.join(OUT, f'run_{strat}.json'), 'w'), indent=1)
        print(strat, 'days', len(log), 'errors', len(errs), 'secs', out['seconds'], flush=True)
        b.close()

if __name__ == '__main__':
    for i, s in enumerate(sys.argv[1:] or list('ABCDE')):
        run(s, 1000 + i)
