'use client';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import type { Locale } from '@/lib/i18n';
import { useReduce } from './use-media';

/**
 * Démo jouable de GreenGrow : un bac simulé dans le navigateur, avec les mêmes règles que le
 * simulateur et le firmware du dépôt (simulator/sensor_simulator.py, backend/config.py) :
 *  - zone idéale du profil tomate : 45 à 80 % d'humidité du sol ;
 *  - arrosage automatique sous 43 %, arrêt au-dessus de 68 % ;
 *  - la pompe rend ~1,6 point par seconde, 20 s au maximum par commande ;
 *  - 6 commandes manuelles par minute au plus (limite du serveur).
 * Seul le séchage est accéléré (×4) pour que la courbe bouge pendant la visite.
 */

const LOW = 45, HIGH = 80, AUTO_ON = 43, AUTO_OFF = 68;
const DRY = 0.07 * 4, WATER = 1.6, MAX_S = 20, MAX_PER_MIN = 6;
const TICK = 0.5; // secondes simulées par pas
const POINTS = 120;
const YMIN = 25, YMAX = 95; // échelle de la courbe, pour que les variations se voient

/** Historique de départ déterministe : le sol sèche, le bac s'arrose seul sous 43 %, puis resèche. */
function seed(): number[] {
  const h: number[] = []; let v = 60; let on = false;
  for (let i = 0; i < POINTS; i++) { v += (on ? WATER : -DRY * 1.6) * TICK; if (!on && v < AUTO_ON) on = true; else if (on && v > AUTO_OFF) on = false; h.push(v); }
  return h;
}

const copy = {
  fr: {
    title: 'Bac 01 · Tomates', live: 'Simulation en direct', soil: 'Humidité du sol', zone: 'Zone idéale : 45 à 80 %',
    temp: 'Température', air: 'Humidité de l’air', pump: 'Pompe', on: 'En marche', off: 'À l’arrêt',
    manual: 'Arrosage manuel', duration: 'Durée', water: 'Arroser maintenant', stop: 'Arrêter',
    limit: 'Limite atteinte : 6 commandes par minute, comme le vrai serveur.',
    activity: 'Activité récente', empty: 'Rien à signaler pour l’instant.',
    evAuto: 'Arrosage automatique : sol sous 43 %', evTarget: 'Arrêt : objectif de 68 % atteint', evManual: (s: number) => `Arrosage manuel, ${s} s`,
    evMax: 'Arrêt : durée maximale atteinte', evStop: 'Arrosage arrêté à la main',
    ok: 'Tout va bien', okSub: 'Le sol est dans la zone idéale.', dry: 'Sol trop sec', drySub: 'Le bac va s’arroser tout seul.', wet: 'Sol très humide', wetSub: 'Aucun arrosage nécessaire.',
    note: 'Données simulées dans ton navigateur, avec les règles du vrai système. Seul le séchage est accéléré (×4).',
    now: 'maintenant', ago: (s: number) => `il y a ${s} s`,
  },
  en: {
    title: 'Planter 01 · Tomatoes', live: 'Live simulation', soil: 'Soil moisture', zone: 'Ideal range: 45 to 80%',
    temp: 'Temperature', air: 'Air humidity', pump: 'Pump', on: 'Running', off: 'Idle',
    manual: 'Manual watering', duration: 'Duration', water: 'Water now', stop: 'Stop',
    limit: 'Limit reached: 6 commands per minute, like the real server.',
    activity: 'Recent activity', empty: 'Nothing to report yet.',
    evAuto: 'Automatic watering: soil below 43%', evTarget: 'Stopped: 68% target reached', evManual: (s: number) => `Manual watering, ${s} s`,
    evMax: 'Stopped: maximum duration reached', evStop: 'Watering stopped by hand',
    ok: 'All good', okSub: 'Soil is in the ideal range.', dry: 'Soil too dry', drySub: 'The planter will water itself.', wet: 'Soil very wet', wetSub: 'No watering needed.',
    note: 'Data simulated in your browser, using the real system’s rules. Only drying is sped up (×4).',
    now: 'now', ago: (s: number) => `${s} s ago`,
  },
};

type Ev = { id: number; t: number; text: string };

export function GreenGrowLive({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const reduce = useReduce();
  // Tout l'état du bac vit dans une ref, avancée par un seul minuteur ; React ne fait qu'afficher.
  const sim = useRef({
    m: 0, temp: 28.1, air: 71, clock: 0, pumpUntil: 0,
    hist: seed(),
    events: [] as Ev[],
  });
  if (sim.current.m === 0) sim.current.m = sim.current.hist[POINTS - 1];
  const [, render] = useState(0);
  const [dur, setDur] = useState(10);
  const [limited, setLimited] = useState(false);
  const cmds = useRef<number[]>([]);
  const evId = useRef(0);
  const visible = useRef(true);
  const root = useRef<HTMLDivElement>(null);
  const S = sim.current;
  const pumping = S.clock < S.pumpUntil;
  const log = (text: string) => { S.events = [{ id: ++evId.current, t: S.clock, text }, ...S.events].slice(0, 4); };

  // Ne simule que quand la démo est à l'écran.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { visible.current = e.isIntersecting; }, { threshold: 0.1 });
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      if (!visible.current || document.hidden) return;
      const s = sim.current;
      const on = s.clock < s.pumpUntil;
      s.m = Math.min(95, Math.max(5, s.m + (on ? WATER : -DRY) * TICK + (Math.random() - 0.5) * 0.15));
      s.temp = Math.min(34, Math.max(23, s.temp + (Math.random() - 0.5) * 0.08));
      s.air = Math.min(90, Math.max(50, s.air + (Math.random() - 0.5) * 0.3));
      s.hist = [...s.hist.slice(1), s.m];
      s.clock += TICK;
      // Règles automatiques du firmware.
      const nowOn = s.clock < s.pumpUntil;
      if (!nowOn && on && s.pumpUntil > 0) { s.pumpUntil = 0; s.events = [{ id: ++evId.current, t: s.clock, text: c.evMax }, ...s.events].slice(0, 4); }
      if (!nowOn && s.m < AUTO_ON) { s.pumpUntil = s.clock + MAX_S; s.events = [{ id: ++evId.current, t: s.clock, text: c.evAuto }, ...s.events].slice(0, 4); }
      else if (nowOn && s.m > AUTO_OFF) { s.pumpUntil = 0; s.events = [{ id: ++evId.current, t: s.clock, text: c.evTarget }, ...s.events].slice(0, 4); }
      render((n) => n + 1);
    }, reduce ? 1000 : TICK * 1000);
    return () => clearInterval(id);
  }, [reduce, c]);

  function water() {
    const now = Date.now();
    cmds.current = cmds.current.filter((x) => now - x < 60_000);
    if (cmds.current.length >= MAX_PER_MIN) { setLimited(true); setTimeout(() => setLimited(false), 3500); return; }
    cmds.current.push(now);
    S.pumpUntil = S.clock + Math.min(dur, MAX_S);
    log(c.evManual(dur));
    render((n) => n + 1);
  }
  function stop() { S.pumpUntil = 0; log(c.evStop); render((n) => n + 1); }
  const { m, temp, air, hist, events, clock } = S;

  // Courbe : 0–100 % sur la hauteur, zone idéale en fond.
  const W = 600, H = 200;
  const y = (v: number) => H - ((Math.min(YMAX, Math.max(YMIN, v)) - YMIN) / (YMAX - YMIN)) * H;
  const path = hist.map((v, i) => `${i === 0 ? 'M' : 'L'}${((i / (POINTS - 1)) * W).toFixed(1)} ${y(v).toFixed(1)}`).join(' ');
  const state = m < LOW ? 'dry' : m > HIGH ? 'wet' : 'ok';
  const ago = (t: number) => { const s = Math.round(clock - t); return s < 2 ? c.now : c.ago(s); };

  return (
    <div className="gg" ref={root}>
      <div className="gg-top">
        <p className="gg-title">{c.title}</p>
        <p className="gg-live"><i />{c.live}</p>
      </div>

      <div className={`gg-state is-${state}`}>
        <strong>{c[state]}</strong><span>{c[`${state}Sub` as 'okSub']}</span>
      </div>

      <div className="gg-grid">
        <section className="gg-card gg-soil">
          <AnimatePresence>{pumping && !reduce && <motion.span className="gg-wave" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} aria-hidden="true" />}</AnimatePresence>
          <p className="gg-label">{c.soil}</p>
          <p className="gg-big" aria-live="off"><span>{Math.round(m)}</span><small>%</small></p>
          <p className="gg-sub">{c.zone}</p>
          <svg className="gg-chart" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
            <rect x="0" y={y(HIGH)} width={W} height={y(LOW) - y(HIGH)} className="gg-band" />
            <line x1="0" x2={W} y1={y(AUTO_ON)} y2={y(AUTO_ON)} className="gg-th" />
            <line x1="0" x2={W} y1={y(AUTO_OFF)} y2={y(AUTO_OFF)} className="gg-th" />
            <path d={path} className="gg-line" vectorEffect="non-scaling-stroke" />
            <circle cx={W} cy={y(hist[hist.length - 1])} r="5" className="gg-dot" />
          </svg>
        </section>

        <section className="gg-card gg-manual">
          <p className="gg-label">{c.manual}</p>
          <p className="gg-sub">{c.duration}</p>
          <div className="gg-durs" role="radiogroup" aria-label={c.duration}>
            {[5, 10, 20].map((d) => <button key={d} type="button" role="radio" aria-checked={dur === d} className={dur === d ? 'is-on' : ''} onClick={() => setDur(d)}>{d} s</button>)}
          </div>
          {pumping
            ? <button type="button" className="gg-btn gg-btn-stop" onClick={stop}>{c.stop}</button>
            : <button type="button" className="gg-btn" onClick={water}>{c.water}</button>}
          <AnimatePresence>{limited && <motion.p className="gg-limit" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>{c.limit}</motion.p>}</AnimatePresence>
        </section>

        <section className="gg-card gg-mini"><p className="gg-label">{c.temp}</p><p className="gg-num">{temp.toFixed(1).replace('.', locale === 'fr' ? ',' : '.')} <small>°C</small></p></section>
        <section className="gg-card gg-mini"><p className="gg-label">{c.air}</p><p className="gg-num">{Math.round(air)} <small>%</small></p></section>
        <section className="gg-card gg-mini"><p className="gg-label">{c.pump}</p><p className={`gg-num gg-pump${pumping ? ' is-on' : ''}`}>{pumping ? c.on : c.off}</p></section>

        <section className="gg-card gg-log">
          <p className="gg-label">{c.activity}</p>
          {events.length === 0 ? <p className="gg-sub">{c.empty}</p> : (
            <ul>
              <AnimatePresence initial={false}>
                {events.map((e) => <motion.li key={e.id} layout initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}><span>{e.text}</span><time>{ago(e.t)}</time></motion.li>)}
              </AnimatePresence>
            </ul>
          )}
        </section>
      </div>
      <p className="gg-note">{c.note}</p>
    </div>
  );
}
