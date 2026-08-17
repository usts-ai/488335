import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { hotels } from "../data/mock";

type Props = { hotelId: string };

export default function HeroBanner({ hotelId }: Props) {
  const hotel = hotels.find((h) => h.id === hotelId) ?? hotels[0];
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [heure, setHeure] = useState("");

  useEffect(() => {
    const tick = () =>
      setHeure(
        new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })
      );
    tick();
    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <motion.section
      layout
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setPos({
          x: ((e.clientX - r.left) / r.width - 0.5) * 18,
          y: ((e.clientY - r.top) / r.height - 0.5) * 12,
        });
      }}
      className="relative mx-auto mt-5 h-[280px] max-w-7xl overflow-hidden rounded-[28px] sm:h-[340px] lg:h-[400px]"
    >
      <motion.img
        key={hotel.image}
        src={hotel.image}
        alt={hotel.nom}
        initial={{ scale: 1.12, opacity: 0 }}
        animate={{ scale: 1.08, opacity: 1, x: pos.x, y: pos.y }}
        transition={{ opacity: { duration: 0.7 }, x: { type: "spring", stiffness: 40 }, y: { type: "spring", stiffness: 40 } }}
        className="absolute inset-[-8%] h-[116%] w-[116%] object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#061018]/90 via-[#061018]/55 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#061018] via-transparent to-[#061018]/20" />
      <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-8 lg:p-10">
        <div className="flex items-center gap-3">
          <span className="relative flex h-3 w-3">
            <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#40E0D0]" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-[#40E0D0]" />
          </span>
          <span className="text-xs uppercase tracking-[0.28em] text-[#40E0D0]">Flux en direct · {heure}</span>
        </div>
        <div>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-xs uppercase tracking-[0.32em] text-[#DEB887]"
          >
            Collection {hotel.ville}
          </motion.p>
          <motion.h1
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="serif mt-2 max-w-xl text-4xl leading-none text-white sm:text-5xl lg:text-6xl"
          >
            Privilèges d&apos;or
            <span className="gold-text"> pour vos hôtes.</span>
          </motion.h1>
          <p className="mt-3 max-w-md text-sm text-white/75 sm:text-base">
            Pilotez les points, les paliers et les offres du {hotel.nom}. Une hospitalité qui se souvient de chaque
            émotion.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {["12 847 membres", "4 paliers", "6 campagnes live"].map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs backdrop-blur-md"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
