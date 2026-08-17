import { motion } from "framer-motion";
import { paliers } from "../data/mock";

export default function TiersPanel() {
  const r = 68;
  const c = 2 * Math.PI * r;
  const segments = paliers.reduce<
    { id: string; couleur: string; dash: string; offset: number }[]
  >((acc, p) => {
    const len = (p.part / 100) * c;
    const prev = acc.length ? acc[acc.length - 1].offset + (paliers[acc.length - 1].part / 100) * c : 0;
    acc.push({
      id: p.id,
      couleur: p.couleur,
      dash: `${len} ${c - len}`,
      offset: prev,
    });
    return acc;
  }, []);
  return (
    <motion.section
      layout
      className="glass rounded-3xl p-5 sm:p-6"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <p className="text-xs uppercase tracking-[0.22em] text-[#FFA500]">Paliers du club</p>
      <h2 className="serif text-3xl text-white">Pyramide OREA</h2>
      <div className="mt-4 flex flex-col items-center gap-6 sm:flex-row">
        <div className="relative">
          <svg viewBox="0 0 180 180" className="h-40 w-40 sm:h-44 sm:w-44">
            <circle cx="90" cy="90" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="16" />
            {segments.map((p) => (
              <circle
                key={p.id}
                cx="90"
                cy="90"
                r={r}
                fill="none"
                stroke={p.couleur}
                strokeWidth="16"
                strokeDasharray={p.dash}
                strokeDashoffset={-p.offset}
                transform="rotate(-90 90 90)"
              />
            ))}
          </svg>
          <div className="absolute inset-0 grid place-items-center">
            <div className="text-center">
              <p className="serif text-3xl leading-none text-white">12,8k</p>
              <p className="text-[10px] uppercase tracking-widest text-[#DEB887]">membres</p>
            </div>
          </div>
        </div>
        <ul className="w-full flex-1 space-y-3">
          {paliers.map((p, i) => (
            <motion.li
              key={p.id}
              initial={{ x: 16, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.1 * i }}
              className="flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: p.couleur }} />
                <div>
                  <p className="text-sm text-white">{p.nom}</p>
                  <p className="text-[11px] text-white/45">{p.seuil}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-white">{p.part}%</p>
                <p className="text-[11px] text-white/45">{p.membres.toLocaleString("fr-FR")}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.section>
  );
}
