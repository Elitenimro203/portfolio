'use client';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { CITIES, COUNTRY, LAKES, MAP, MINES, RIVERS, WATER_POINTS, type WaterPoint } from '@/data/vigie-map';
import type { Locale } from '@/lib/i18n';
import { useReduce } from './use-media';

/**
 * Démo jouable de Vigie des Eaux, sur le vrai tracé de la Côte d'Ivoire (Natural Earth).
 *  - « Rayon » rejoue une requête spatiale façon PostGIS (ST_DWithin) : quels points d'eau sont à moins
 *    de N km d'un site minier ?
 *  - « Signaler » rejoue le circuit de la plateforme : citoyen → modérateur → autorité → résolu.
 * Points d'eau, sites miniers et mesures sont fictifs ; seule la logique est montrée.
 */

const RADII = [5, 10, 20];
const TURBIDITY_MAX = 25; // NTU : au-delà, anomalie (repère de la démo)

const copy = {
  fr: {
    live: 'Démo interactive', radius: 'Rayon autour des sites miniers', near: (n: number, r: number) => `${n} point${n > 1 ? 's' : ''} d’eau à moins de ${r} km d’un site minier`,
    point: 'Point d’eau', river: 'Cours d’eau', turbidity: 'Turbidité', ph: 'pH', cond: 'Conductivité', mine: 'Site minier le plus proche', km: 'km',
    ok: 'Normal', watch: 'À surveiller', anomaly: 'Anomalie', report: 'Signaler une anomalie', what: 'Que constatez-vous ?',
    types: ['Eau trouble', 'Odeur inhabituelle', 'Poissons morts'], send: 'Envoyer avec une photo', again: 'Nouveau signalement',
    steps: [
      ['Citoyen', 'Signalement envoyé, photo jointe'],
      ['Modérateur', 'Signalement vérifié'],
      ['Autorité', 'Dossier ouvert, mission sur le terrain'],
      ['Autorité', 'Intervention réalisée'],
      ['Résolu', 'Historique conservé sur le point d’eau'],
    ],
    pick: 'Choisissez un point d’eau sur la carte.',
    legendWater: 'Point d’eau', legendMine: 'Site minier', legendZone: 'Zone de vigilance',
    note: 'Fond de carte réel (Natural Earth). Points d’eau, sites miniers et mesures fictifs : le code du hackathon est privé, la démo en montre la logique.',
    map: 'Carte de la Côte d’Ivoire avec ses fleuves, des points d’eau et des sites miniers fictifs',
  },
  en: {
    live: 'Interactive demo', radius: 'Radius around mining sites', near: (n: number, r: number) => `${n} water point${n > 1 ? 's' : ''} within ${r} km of a mining site`,
    point: 'Water point', river: 'River', turbidity: 'Turbidity', ph: 'pH', cond: 'Conductivity', mine: 'Nearest mining site', km: 'km',
    ok: 'Normal', watch: 'Watch', anomaly: 'Anomaly', report: 'Report an anomaly', what: 'What do you see?',
    types: ['Murky water', 'Unusual smell', 'Dead fish'], send: 'Send with a photo', again: 'New report',
    steps: [
      ['Citizen', 'Report sent, photo attached'],
      ['Moderator', 'Report verified'],
      ['Authority', 'Case opened, field mission'],
      ['Authority', 'Intervention carried out'],
      ['Resolved', 'History kept on the water point'],
    ],
    pick: 'Pick a water point on the map.',
    legendWater: 'Water point', legendMine: 'Mining site', legendZone: 'Watch zone',
    note: 'Real base map (Natural Earth). Water points, mining sites and readings are fictional: the hackathon code is private, the demo shows its logic.',
    map: 'Map of Côte d’Ivoire with its rivers, fictional water points and mining sites',
  },
};

const dist = (a: [number, number], b: [number, number]) => Math.hypot(a[0] - b[0], a[1] - b[1]) / MAP.pxPerKm;
const nearest = (w: WaterPoint) => Math.min(...MINES.map((m) => dist(w.p, m.p)));

export function VigieLive({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const reduce = useReduce();
  const [radius, setRadius] = useState(10);
  const [sel, setSel] = useState('B-02');
  const [kind, setKind] = useState(0);
  const [reports, setReports] = useState<Record<string, number>>({}); // id → étape atteinte (0..4)
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => () => { if (timer.current) clearInterval(timer.current); }, []);

  const w = WATER_POINTS.find((x) => x.id === sel)!;
  const nearSet = useMemo(() => new Set(WATER_POINTS.filter((x) => nearest(x) <= radius).map((x) => x.id)), [radius]);
  const state = (x: WaterPoint) => (x.turbidity > TURBIDITY_MAX || x.ph < 6.5 ? 'anomaly' : nearSet.has(x.id) ? 'watch' : 'ok');
  const step = reports[sel];
  const fmt = (n: number, d = 1) => n.toFixed(d).replace('.', locale === 'fr' ? ',' : '.');

  function send() {
    if (timer.current) clearInterval(timer.current);
    const id = sel;
    setReports((r) => ({ ...r, [id]: 0 }));
    if (reduce) { setReports((r) => ({ ...r, [id]: 4 })); return; }
    timer.current = setInterval(() => {
      setReports((r) => {
        const s = (r[id] ?? 0) + 1;
        if (s >= 4 && timer.current) clearInterval(timer.current);
        return { ...r, [id]: Math.min(4, s) };
      });
    }, 1300);
  }

  return (
    <div className="vg">
      <div className="vg-top">
        <p className="vg-title">Vigie des Eaux</p>
        <p className="gg-live"><i />{c.live}</p>
      </div>
      <div className="vg-grid">
        <div className="vg-map">
          <svg viewBox={`0 0 ${MAP.W} ${MAP.H}`} role="img" aria-label={c.map}>
            <defs><clipPath id="vg-clip"><path d={COUNTRY} /></clipPath></defs>
            <path d={COUNTRY} className="vg-country" />
            <g clipPath="url(#vg-clip)">
              {RIVERS.map((r, i) => <path key={i} d={r.d} className="vg-river" vectorEffect="non-scaling-stroke" />)}
              {LAKES.map((l, i) => <path key={i} d={l.d} className="vg-lake" />)}
            </g>
            {MINES.map((m) => (
              <g key={m.id}>
                <motion.circle cx={m.p[0]} cy={m.p[1]} className="vg-zone" initial={false} animate={{ r: radius * MAP.pxPerKm }} transition={{ duration: reduce ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }} />
                <rect x={m.p[0] - 4} y={m.p[1] - 4} width="8" height="8" className="vg-mine" transform={`rotate(45 ${m.p[0]} ${m.p[1]})`} />
              </g>
            ))}
            {CITIES.map((ct) => (
              <g key={ct.name} className="vg-city"><circle cx={ct.p[0]} cy={ct.p[1]} r="2.5" /><text x={ct.p[0] + 7} y={ct.p[1] + 4}>{ct.name}</text></g>
            ))}
            {WATER_POINTS.map((x) => {
              const st = state(x), rep = reports[x.id];
              return (
                <g key={x.id} className={`vg-pt is-${st}${x.id === sel ? ' is-sel' : ''}${rep !== undefined ? (rep >= 4 ? ' is-done' : ' is-open') : ''}`}
                  tabIndex={0} role="button" aria-label={`${c.point} ${x.id}, ${x.river}`} aria-pressed={x.id === sel}
                  onClick={() => setSel(x.id)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSel(x.id); } }}>
                  <circle cx={x.p[0]} cy={x.p[1]} r="16" className="vg-hit" />
                  {rep !== undefined && rep < 4 && <circle cx={x.p[0]} cy={x.p[1]} r="7" className="vg-pulse" />}
                  <circle cx={x.p[0]} cy={x.p[1]} r={x.id === sel ? 7.5 : 5.5} className="vg-dot" />
                </g>
              );
            })}
          </svg>
          <p className="vg-legend"><span><i className="l-w" />{c.legendWater}</span><span><i className="l-m" />{c.legendMine}</span><span><i className="l-z" />{c.legendZone}</span></p>
        </div>

        <div className="vg-side">
          <section className="gg-card">
            <p className="gg-label">{c.radius}</p>
            <div className="gg-durs" role="radiogroup" aria-label={c.radius}>
              {RADII.map((r) => <button key={r} type="button" role="radio" aria-checked={radius === r} className={radius === r ? 'is-on' : ''} onClick={() => setRadius(r)}>{r} km</button>)}
            </div>
            <p className="gg-sub" aria-live="polite">{c.near(nearSet.size, radius)}</p>
          </section>

          <section className="gg-card vg-detail">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={sel} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                <div className="vg-head">
                  <div><p className="gg-label">{c.point}</p><p className="vg-id">{w.id}</p></div>
                  {step !== undefined && step >= 4
                    ? <span className="vg-badge is-ok">{c.steps[4][0]}</span>
                    : <span className={`vg-badge is-${state(w)}`}>{c[state(w) as 'ok']}</span>}
                </div>
                <dl className="vg-dl">
                  <div><dt>{c.river}</dt><dd>{w.river}</dd></div>
                  <div><dt>{c.turbidity}</dt><dd className={w.turbidity > TURBIDITY_MAX ? 'is-bad' : ''}>{fmt(w.turbidity)} NTU</dd></div>
                  <div><dt>{c.ph}</dt><dd className={w.ph < 6.5 ? 'is-bad' : ''}>{fmt(w.ph)}</dd></div>
                  <div><dt>{c.cond}</dt><dd>{w.conductivity} µS/cm</dd></div>
                  <div><dt>{c.mine}</dt><dd className={nearSet.has(w.id) ? 'is-warn' : ''}>{fmt(nearest(w))} {c.km}</dd></div>
                </dl>

                {step === undefined ? (
                  <div className="vg-report">
                    <p className="gg-sub">{c.what}</p>
                    <div className="vg-kinds">{c.types.map((t, i) => <button key={t} type="button" className={kind === i ? 'is-on' : ''} aria-pressed={kind === i} onClick={() => setKind(i)}>{t}</button>)}</div>
                    <button type="button" className="gg-btn vg-send" onClick={send}>{c.send}</button>
                  </div>
                ) : (
                  <ol className="vg-steps">
                    {c.steps.map(([who, what], i) => (
                      <motion.li key={i} className={i <= step ? 'is-on' : ''} initial={false} animate={{ opacity: i <= step ? 1 : 0.35 }}>
                        <b>{who}</b><span>{i === 0 ? `${c.types[kind]} · ${what}` : what}</span>
                      </motion.li>
                    ))}
                    {step >= 4 && <li className="vg-again"><button type="button" className="gg-btn gg-btn-stop" onClick={() => setReports(({ [sel]: _, ...r }) => r)}>{c.again}</button></li>}
                  </ol>
                )}
              </motion.div>
            </AnimatePresence>
          </section>
        </div>
      </div>
      <p className="gg-note">{c.note}</p>
    </div>
  );
}
