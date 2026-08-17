import { useState } from "react";
import { motion } from "framer-motion";
import { engagementSemaine, kpis, pointsParMois } from "../data/mock";

type Props = { kpiIndex: number };

function AreaChart() {
  const w = 560;
  const h = 220;
  const pad = 28;
  const max = 360;
  const pts = pointsParMois.map((d, i) => {
    const x = pad + (i * (w - pad * 2)) / (pointsParMois.length - 1);
    const y = h - pad - (d.emis / max) * (h - pad * 2);
    return { x, y, ...d };
  });
  const echs = pointsParMois.map((d, i) => {
    const x = pad + (i * (w - pad * 2)) / (pointsParMois.length - 1);
    const y = h - pad - (d.echanges / max) * (h - pad * 2);
    return { x, y };
  });
  const line = (arr: { x: number; y: number }[]) =>
    arr.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
  const area = `${line(pts)} L${pts[pts.length - 1].x},${h - pad} L${pts[0].x},${h - pad} Z`;
  const [hover, setHover] = useState<number | null>(null);

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-auto w-full" onMouseLeave={() => setHover(null)}>
      <defs>
        <linearGradient id="areaGold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#40E0D0" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#40E0D0" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3].map((g) => (
        <line
          key={g}
          x1={pad}
          x2={w - pad}
          y1={pad + g * ((h - pad * 2) / 3)}
          y2={pad + g * ((h - pad * 2) / 3)}
          stroke="rgba(255,255,255,0.06)"
        />
      ))}
      <motion.path d={area} fill="url(#areaGold)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} />
      <motion.path
        d={line(pts)}
        fill="none"
        stroke="#40E0D0"
        strokeWidth="2.4"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.4, ease: "easeInOut" }}
      />
      <motion.path
        d={line(echs)}
        fill="none"
        stroke="#FFA500"
        strokeWidth="2"
        strokeDasharray="5 4"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.4, delay: 0.2 }}
      />
      {pts.map((p, i) => (
        <g key={p.mois} onMouseEnter={() => setHover(i)}>
          <circle cx={p.x} cy={p.y} r={hover === i ? 6 : 4} fill="#DEB887" className="cursor-pointer" />
          <text x={p.x} y={h - 8} textAnchor="middle" fill="#DEB887" fontSize="10">
            {p.mois}
          </text>
        </g>
      ))}
      {hover !== null && (
        <g>
          <rect
            x={Math.min(pts[hover].x - 54, w - 120)}
            y={pts[hover].y - 48}
            width="108"
            height="38"
            rx="8"
            fill="#0B1F2A"
            stroke="#40E0D0"
          />
          <text
            x={Math.min(pts[hover].x, w - 66)}
            y={pts[hover].y - 32}
            textAnchor="middle"
            fill="#fff"
            fontSize="11"
          >
            Émis {pointsParMois[hover].emis} k
          </text>
          <text
            x={Math.min(pts[hover].x, w - 66)}
            y={pts[hover].y - 18}
            textAnchor="middle"
            fill="#FFA500"
            fontSize="11"
          >
            Échanges {pointsParMois[hover].echanges} k
          </text>
        </g>
      )}
    </svg>
  );
}

function BarChart() {
  const max = 100;
  return (
    <div className="flex h-44 items-end justify-between gap-2 px-1 sm:h-52">
      {engagementSemaine.map((d, i) => (
        <div key={d.jour} className="flex flex-1 flex-col items-center gap-2">
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: `${(d.valeur / max) * 100}%` }}
            transition={{ delay: 0.15 * i, type: "spring", stiffness: 80 }}
            className="w-full max-w-[36px] rounded-t-2xl bg-gradient-to-t from-[#00BFFF] to-[#40E0D0]"
            style={{ minHeight: 8 }}
          />
          <span className="text-[10px] text-[#DEB887]">{d.jour}</span>
        </div>
      ))}
    </div>
  );
}

export default function Charts({ kpiIndex }: Props) {
  const titre =
    kpiIndex === 2 ? "Engagement de la semaine" : "Courbe des points émis et échangés";
  return (
    <motion.section
      layout
      className="glass overflow-hidden rounded-3xl p-4 sm:p-6"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-[#40E0D0]">Analytique live</p>
          <h2 className="serif text-3xl text-white">{titre}</h2>
        </div>
        <div className="flex gap-4 text-xs">
          <span className="flex items-center gap-2 text-[#40E0D0]">
            <span className="h-2 w-2 rounded-full bg-[#40E0D0]" /> Points émis
          </span>
          <span className="flex items-center gap-2 text-[#FFA500]">
            <span className="h-2 w-2 rounded-full bg-[#FFA500]" /> Points échangés
          </span>
        </div>
      </div>
      {kpiIndex === 2 ? <BarChart /> : <AreaChart />}
      <p className="mt-3 text-xs text-white/50">
        Indicateur lié à : {kpis[kpiIndex].label}
      </p>
    </motion.section>
  );
}
