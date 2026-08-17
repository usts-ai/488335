import { motion } from "framer-motion";
import { offres } from "../data/mock";

type Props = { etendu?: boolean };

export default function CampaignsGrid({ etendu }: Props) {
  const liste = etendu ? offres : offres.slice(0, 4);
  return (
    <motion.section layout className="mx-auto max-w-7xl">
      <div className="mb-4 flex items-end justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-[#FFA500]">Promotions ciblées</p>
          <h2 className="serif text-3xl text-white sm:text-4xl">Offres du moment</h2>
        </div>
      </div>
      <div className={`grid gap-4 ${etendu ? "sm:grid-cols-2 xl:grid-cols-3" : "sm:grid-cols-2"}`}>
        {liste.map((o, i) => (
          <motion.article
            key={o.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            whileHover={{ y: -8 }}
            className="group relative overflow-hidden rounded-3xl"
          >
            <img
              src={o.image}
              alt={o.titre}
              className="h-52 w-full object-cover transition duration-700 group-hover:scale-110 sm:h-56"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061018] via-[#061018]/35 to-transparent" />
            <div className="absolute left-3 top-3 flex gap-2">
              <span className="rounded-full bg-[#40E0D0] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#061018]">
                {o.reduction}
              </span>
              <span className="rounded-full bg-black/40 px-2.5 py-1 text-[10px] uppercase tracking-wider text-white backdrop-blur">
                {o.statut}
              </span>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-4">
              <h3 className="serif text-2xl text-white">{o.titre}</h3>
              <p className="mt-1 text-xs text-white/70">{o.sousTitre}</p>
              <p className="mt-2 text-sm text-[#DEB887]">{o.points}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
}
