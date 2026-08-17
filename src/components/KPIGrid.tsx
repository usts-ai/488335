import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { kpis } from "../data/mock";

type Props = { actif: number; onActif: (i: number) => void };

function Compteur({ valeur, suffix }: { valeur: number; suffix: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const debut = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - debut) / 1400);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(valeur * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [valeur]);
  const texte =
    valeur >= 1000
      ? Math.round(n).toLocaleString("fr-FR")
      : n.toLocaleString("fr-FR", { maximumFractionDigits: valeur % 1 === 0 ? 0 : 2 });
  return (
    <span>
      {texte}
      {suffix}
    </span>
  );
}

export default function KPIGrid({ actif, onActif }: Props) {
  return (
    <div className="mx-auto mt-5 grid max-w-7xl grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {kpis.map((k, i) => (
        <motion.button
          key={k.id}
          type="button"
          layout
          onClick={() => onActif(i)}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08 }}
          whileHover={{ y: -6 }}
          className={`group relative overflow-hidden rounded-3xl p-5 text-left transition ${
            actif === i
              ? "bg-gradient-to-br from-[#0d2a36] to-[#123844] ring-1 ring-[#40E0D0]/50"
              : "glass hover:ring-1 hover:ring-[#DEB887]/40"
          }`}
        >
          <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[#40E0D0]/10 blur-2xl transition group-hover:bg-[#FFA500]/20" />
          <p className="text-xs uppercase tracking-[0.2em] text-[#DEB887]">{k.label}</p>
          <p className="serif mt-2 text-4xl text-white">
            <Compteur valeur={k.valeur} suffix={k.suffix} />
          </p>
          <p className={`mt-2 text-xs ${k.positif ? "text-[#40E0D0]" : "text-[#FFA500]"}`}>
            {k.delta} vs mois dernier
          </p>
        </motion.button>
      ))}
    </div>
  );
}
