"use client";

import { m } from "framer-motion";
import { stats, servicesContent } from "@/src/constants/content";
import Link from "next/link";
import SmoothScroll from "@/src/components/SmoothScroll";
import DecorativeBackground from "@/src/components/DecorativeBackground";

// Import components directly for better SSR and to avoid hydration/blank screen issues on Desktop
import ArchitecturalPanel from "@/src/components/ArchitecturalPanel";
import WhyChooseUs from "@/src/components/WhyChooseUs";
import Works from "@/src/components/Works";
import Process from "@/src/components/Process";

export default function Home() {
  return (
    <SmoothScroll>
      <div className="w-full bg-[#f0f0f0] overflow-x-hidden">
        {/* ── 3D FIXED BACKGROUND ── */}
        <div className="fixed inset-0 z-0 pointer-events-none">
          <DecorativeBackground />
        </div>

        {/* ── MAIN CONTENT ── */}
        <div className="relative z-10 w-full">
          {/* HERO */}
          <section className="w-full min-h-screen flex flex-col items-center justify-center px-6 text-center pt-24 md:pt-32">
            <p className="text-[clamp(2.2rem,12vw,14rem)] font-black text-black leading-[0.8] sm:leading-none tracking-tighter uppercase mb-2">
              THESSK<span className="text-[#ff4d4d]">.</span>
            </p>

            <m.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              style={{ transformOrigin: "left" }}
              className="w-full max-w-4xl h-px bg-black/20 mb-6"
            />

            <h1 className="max-w-3xl text-2xl md:text-4xl font-black text-black tracking-tight mb-4">
              Freelance digital agency in Jaipur
            </h1>
            <p className="max-w-xl text-base md:text-lg text-black/75 mb-9">
              THESSK helps businesses build websites and mobile apps, design better user experiences and attract customers through SEO and digital marketing.
            </p>

            <div
              className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5 pointer-events-auto mb-16 w-full sm:w-auto"
            >
              <Link href="/contact" className="px-9 py-4 bg-black text-white font-mono font-black text-xs tracking-[0.3em] uppercase transition-colors hover:bg-[#aa2727] shadow-xl">
                Free Consultation
              </Link>
              <Link href="/services" className="px-9 py-4 border-2 border-black text-black font-mono font-black text-xs tracking-[0.3em] uppercase transition-colors hover:bg-black hover:text-white">
                Our Services
              </Link>
            </div>

            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap justify-center gap-4 sm:gap-14 md:gap-24 pointer-events-auto"
            >
              {stats.map((s, i) => (
                <div key={i} className="text-center group cursor-default">
                  <div className="text-4xl sm:text-6xl md:text-8xl font-black text-black tracking-tighter group-hover:text-[#ff4d4d] transition-colors duration-500">
                    {s.value}
                  </div>
                  <div className="text-[10px] md:text-xs font-mono text-black/40 font-black uppercase tracking-[0.4em] mt-3">
                    {s.label}
                  </div>
                </div>
              ))}
            </m.div>
          </section>
        
          {/* SERVICES */}
          <div className="relative z-10">
            {servicesContent.map((service, i) => (
              <ArchitecturalPanel key={i} service={service} index={i} />
            ))}
          </div>

          <WhyChooseUs />
          <Works />
          <Process />

        </div>
      </div>
    </SmoothScroll>
  );
}
