import { motion } from "framer-motion";

const colonnes = [
  {
    titre: "Plateforme",
    liens: ["Tableau de bord", "Membres fidèles", "Offres ciblées", "Campagnes live"],
  },
  {
    titre: "Programme",
    liens: ["Paliers OREA", "Catalogue récompenses", "Partenaires spa", "Collection hôtels"],
  },
  {
    titre: "Légal",
    liens: ["Mentions légales", "Politique de confidentialité", "Conditions générales", "Gestion des cookies"],
  },
];

export default function Footer() {
  return (
    <footer className="relative mt-10 overflow-hidden border-t border-[#DEB887]/15 px-4 pb-8 pt-12 sm:px-6">
      <div className="pointer-events-none absolute -left-20 bottom-0 h-48 w-48 rounded-full bg-[#40E0D0]/10 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-0 h-40 w-40 rounded-full bg-[#FFA500]/10 blur-3xl" />
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <p className="serif text-4xl gold-text">OREA</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#F7F4EE]/70">
            Le programme de fidélité qui sublime chaque séjour. Points, privilèges et émotions, pour une hospitalité
            mémorable.
          </p>
          <div className="mt-5 flex gap-3">
            {[
              {
                label: "Instagram",
                path: "M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm5 5.2A4.8 4.8 0 1016.8 12 4.8 4.8 0 0012 7.2zm0 7.9A3.1 3.1 0 1115.1 12 3.1 3.1 0 0112 15.1zM17.6 6.2a1.1 1.1 0 11-1.1 1.1 1.1 1.1 0 011.1-1.1z",
              },
              {
                label: "LinkedIn",
                path: "M4.5 9H7v12H4.5zM5.8 3A1.8 1.8 0 117.6 4.8 1.8 1.8 0 015.8 3zM10 9h2.4v1.6h.1A2.7 2.7 0 0115 9.1c2.6 0 3.1 1.7 3.1 4V21h-2.5v-7c0-1.7-.1-3.8-2.3-3.8s-2.7 1.8-2.7 3.7V21H10z",
              },
              {
                label: "X",
                path: "M4 4h4.2l4.1 5.6L17.2 4H21l-6.6 8.3L21.4 20h-4.2l-4.5-6.1L7.2 20H3.4l7-8.7z",
              },
            ].map((s) => (
              <motion.a
                key={s.label}
                href="#reseaux"
                aria-label={s.label}
                whileHover={{ y: -4, scale: 1.08 }}
                className="grid h-11 w-11 place-items-center rounded-full border border-[#DEB887]/30 bg-white/5 text-[#DEB887] transition hover:border-[#40E0D0] hover:text-[#40E0D0]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                  <path d={s.path} />
                </svg>
              </motion.a>
            ))}
          </div>
        </div>
        {colonnes.map((col) => (
          <div key={col.titre}>
            <p className="text-xs uppercase tracking-[0.22em] text-[#FFA500]">{col.titre}</p>
            <ul className="mt-4 space-y-2.5">
              {col.liens.map((lien) => (
                <li key={lien}>
                  <a href="#lien" className="link-underline text-sm text-[#F7F4EE]/75 hover:text-white">
                    {lien}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto mt-10 flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-white/10 pt-5 text-xs text-[#F7F4EE]/50 sm:flex-row">
        <p>© 2026 OREA Fidélité. Tous droits réservés.</p>
        <p className="text-[#40E0D0]/80">Hospitalité · Privilège · Émotion</p>
      </div>
    </footer>
  );
}
