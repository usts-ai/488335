import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import HeroBanner from "../components/HeroBanner";
import KPIGrid from "../components/KPIGrid";
import Charts from "../components/Charts";
import TiersPanel from "../components/TiersPanel";
import ActivityFeed from "../components/ActivityFeed";
import CampaignsGrid from "../components/CampaignsGrid";
import MembersPanel from "../components/MembersPanel";
import { ViewId } from "../data/mock";

export default function Dashboard() {
  const [view, setView] = useState<ViewId>("vue");
  const [hotelId, setHotelId] = useState("lumiere");
  const [kpi, setKpi] = useState(0);

  return (
    <LayoutGroup>
      <div
        className="mesh min-h-screen"
        onMouseMove={(e) => {
          const x = (e.clientX / window.innerWidth) * 100;
          const y = (e.clientY / window.innerHeight) * 100;
          e.currentTarget.style.setProperty("--mx", `${x}%`);
          e.currentTarget.style.setProperty("--my", `${y}%`);
        }}
      >
        <div className="pointer-events-none fixed inset-0 overflow-hidden">
          <div className="orb absolute left-[8%] top-[22%] h-32 w-32 rounded-full bg-[#40E0D0]/10 blur-2xl" />
          <div className="orb absolute right-[12%] top-[40%] h-40 w-40 rounded-full bg-[#FFA500]/10 blur-2xl" style={{ animationDelay: "1.4s" }} />
          <div className="orb absolute bottom-[12%] left-[40%] h-28 w-28 rounded-full bg-[#00BFFF]/10 blur-2xl" style={{ animationDelay: "2.2s" }} />
        </div>

        <Header view={view} onView={setView} hotelId={hotelId} onHotel={setHotelId} />

        <main className="relative z-10 px-3 pb-6 sm:px-6">
          <HeroBanner hotelId={hotelId} />
          <KPIGrid actif={kpi} onActif={setKpi} />

          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="mx-auto mt-5 max-w-7xl"
            >
              {view === "vue" && (
                <div className="grid gap-4 lg:grid-cols-5">
                  <div className="lg:col-span-3">
                    <Charts kpiIndex={kpi} />
                  </div>
                  <div className="lg:col-span-2">
                    <TiersPanel />
                  </div>
                  <div className="lg:col-span-2">
                    <ActivityFeed />
                  </div>
                  <div className="lg:col-span-3">
                    <CampaignsGrid />
                  </div>
                </div>
              )}

              {view === "membres" && (
                <div className="grid gap-4 lg:grid-cols-5">
                  <div className="lg:col-span-3">
                    <MembersPanel />
                  </div>
                  <div className="lg:col-span-2 space-y-4">
                    <TiersPanel />
                    <ActivityFeed />
                  </div>
                </div>
              )}

              {view === "offres" && (
                <div className="grid gap-4">
                  <CampaignsGrid etendu />
                </div>
              )}

              {view === "analyses" && (
                <div className="grid gap-4 lg:grid-cols-5">
                  <div className="lg:col-span-3">
                    <Charts kpiIndex={kpi} />
                  </div>
                  <div className="lg:col-span-2">
                    <TiersPanel />
                  </div>
                  <div className="lg:col-span-5">
                    <ActivityFeed />
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer />
      </div>
    </LayoutGroup>
  );
}
