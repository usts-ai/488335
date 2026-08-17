import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { hotels, navItems, ViewId } from "../data/mock";

type Props = {
  view: ViewId;
  onView: (v: ViewId) => void;
  hotelId: string;
  onHotel: (id: string) => void;
};

export default function Header({ view, onView, hotelId, onHotel }: Props) {
  const hotel = hotels.find((h) => h.id === hotelId) ?? hotels[0];
  const [open, setOpen] = useState(false);
  const [hotelsOpen, setHotelsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6">
      <div className="glass mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-3 py-2.5 shadow-[0_10px_40px_rgba(0,0,0,0.35)] sm:px-5">
        <button type="button" onClick={() => onView("vue")} className="group flex items-center gap-2.5">
          <span className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-[#40E0D0] via-[#00BFFF] to-[#FFA500]">
            <span className="shimmer absolute inset-0" />
            <svg viewBox="0 0 32 32" className="relative h-6 w-6 text-[#061018]">
              <path
                fill="currentColor"
                d="M16 3.5c.4 0 .8.2 1 .5l9 14.2c.5.8-.1 1.8-1 1.8H7c-.9 0-1.5-1-1-1.8L15 4c.2-.3.6-.5 1-.5zm0 6.2L11.2 17h9.6L16 9.7zM8 22h16v2.2c0 .7-.6 1.3-1.3 1.3H9.3C8.6 25.5 8 24.9 8 24.2V22z"
              />
            </svg>
          </span>
          <span className="text-left">
            <span className="serif block text-xl font-semibold leading-none tracking-wide gold-text sm:text-2xl">
              OREA
            </span>
            <span className="hidden text-[10px] uppercase tracking-[0.28em] text-[#DEB887]/80 sm:block">
              Fidélité hôtelière
            </span>
          </span>
        </button>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onView(item.id)}
              className="relative rounded-full px-4 py-2 text-sm text-[#F7F4EE]/80 transition hover:text-white"
            >
              {view === item.id && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-white/10 ring-1 ring-[#40E0D0]/40"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="relative hidden md:block">
            <button
              type="button"
              onClick={() => setHotelsOpen((v) => !v)}
              className="flex items-center gap-2 rounded-full border border-[#DEB887]/25 bg-white/5 px-3 py-1.5 transition hover:border-[#40E0D0]/50 hover:bg-white/10"
            >
              <img src={hotel.image} alt={hotel.nom} className="h-7 w-7 rounded-full object-cover" />
              <span className="text-left">
                <span className="block text-xs font-medium leading-tight">{hotel.nom}</span>
                <span className="block text-[10px] text-[#40E0D0]">{hotel.ville}</span>
              </span>
              <svg className="h-3.5 w-3.5 text-[#DEB887]" viewBox="0 0 20 20" fill="currentColor">
                <path d="M5.3 7.3a1 1 0 011.4 0L10 10.6l3.3-3.3a1 1 0 111.4 1.4l-4 4a1 1 0 01-1.4 0l-4-4a1 1 0 010-1.4z" />
              </svg>
            </button>
            <AnimatePresence>
              {hotelsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className="glass absolute right-0 mt-2 w-64 overflow-hidden rounded-2xl p-1.5"
                >
                  {hotels.map((h) => (
                    <button
                      key={h.id}
                      type="button"
                      onClick={() => {
                        onHotel(h.id);
                        setHotelsOpen(false);
                      }}
                      className="flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left transition hover:bg-white/10"
                    >
                      <img src={h.image} alt="" className="h-10 w-10 rounded-lg object-cover" />
                      <span>
                        <span className="block text-sm">{h.nom}</span>
                        <span className="block text-xs text-[#40E0D0]">{h.ville}</span>
                      </span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            className="relative grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 transition hover:border-[#FFA500]/50 hover:bg-white/10"
            aria-label="Notifications"
          >
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#FFA500]" />
            <svg className="h-5 w-5 text-[#DEB887]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 17h5l-1.4-1.4A2 2 0 0118 14.2V11a6 6 0 10-12 0v3.2c0 .5-.2 1-.6 1.4L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>
          </button>

          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Ouvrir le menu"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4 7h16M4 12h16M4 17h10" />
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#061018]/90 backdrop-blur-md lg:hidden"
          >
            <div className="flex items-center justify-between px-5 pt-6">
              <span className="serif text-3xl gold-text">OREA</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-full bg-white/10"
                aria-label="Fermer"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            <div className="mt-10 flex flex-col gap-2 px-5">
              {navItems.map((item, i) => (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.07 }}
                  onClick={() => {
                    onView(item.id);
                    setOpen(false);
                  }}
                  className={`rounded-2xl px-4 py-4 text-left text-lg ${
                    view === item.id
                      ? "bg-gradient-to-r from-[#40E0D0]/20 to-[#FFA500]/10 ring-1 ring-[#40E0D0]/40"
                      : "bg-white/5"
                  }`}
                >
                  {item.label}
                </motion.button>
              ))}
              <div className="mt-4 grid gap-2">
                {hotels.map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => {
                      onHotel(h.id);
                      setOpen(false);
                    }}
                    className="flex items-center gap-3 rounded-2xl bg-white/5 p-3 text-left"
                  >
                    <img src={h.image} alt="" className="h-12 w-12 rounded-xl object-cover" />
                    <span>
                      <span className="block">{h.nom}</span>
                      <span className="text-sm text-[#40E0D0]">{h.ville}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
