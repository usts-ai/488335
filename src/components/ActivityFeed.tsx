import { motion } from "framer-motion";
import { activites } from "../data/mock";

export default function ActivityFeed() {
  return (
    <motion.section
      layout
      className="glass rounded-3xl p-5 sm:p-6"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <p className="text-xs uppercase tracking-[0.22em] text-[#40E0D0]">Instantané</p>
      <h2 className="serif text-3xl text-white">Mouvements fidèles</h2>
      <ul className="mt-4 space-y-3">
        {activites.map((a, i) => (
          <motion.li
            key={a.id}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ x: 4 }}
            className="flex items-center gap-3 rounded-2xl bg-white/5 p-2.5"
          >
            <img src={a.photo} alt={a.nom} className="h-11 w-11 rounded-full object-cover ring-2 ring-[#DEB887]/40" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm text-white">
                <span className="font-medium">{a.nom}</span>{" "}
                <span className="text-white/60">{a.action}</span>
              </p>
              <p className="text-[11px] text-white/40">{a.heure}</p>
            </div>
            <span
              className={`shrink-0 text-xs ${
                a.points.startsWith("+") ? "text-[#40E0D0]" : "text-[#FFA500]"
              }`}
            >
              {a.points}
            </span>
          </motion.li>
        ))}
      </ul>
    </motion.section>
  );
}
