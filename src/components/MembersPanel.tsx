import { motion } from "framer-motion";
import { membres, paliers } from "../data/mock";

export default function MembersPanel() {
  const couleur = (palier: string) => paliers.find((p) => p.nom === palier)?.couleur ?? "#40E0D0";
  return (
    <motion.section
      layout
      className="glass rounded-3xl p-4 sm:p-6"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <p className="text-xs uppercase tracking-[0.22em] text-[#40E0D0]">Carnet d&apos;or</p>
      <h2 className="serif text-3xl text-white">Membres emblématiques</h2>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[520px] text-left text-sm">
          <thead className="text-[11px] uppercase tracking-wider text-[#DEB887]/80">
            <tr>
              <th className="pb-3 font-medium">Hôte</th>
              <th className="pb-3 font-medium">Palier</th>
              <th className="pb-3 font-medium">Points</th>
              <th className="pb-3 font-medium">Séjours</th>
              <th className="pb-3 font-medium">Ville</th>
            </tr>
          </thead>
          <tbody>
            {membres.map((m, i) => (
              <motion.tr
                key={m.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.05 }}
                className="border-t border-white/5"
              >
                <td className="py-3">
                  <div className="flex items-center gap-3">
                    <img src={m.photo} alt="" className="h-9 w-9 rounded-full object-cover" />
                    <span>{m.nom}</span>
                  </div>
                </td>
                <td>
                  <span
                    className="rounded-full px-2.5 py-1 text-xs"
                    style={{ background: `${couleur(m.palier)}22`, color: couleur(m.palier) }}
                  >
                    {m.palier}
                  </span>
                </td>
                <td className="text-white/80">{m.points.toLocaleString("fr-FR")}</td>
                <td>{m.sejours}</td>
                <td className="text-white/60">{m.ville}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.section>
  );
}
