import { motion } from "motion/react";
import NumberTicker from "./NumberTicker";

interface PerformanceMetricsProps {
  shouldReduceMotion?: boolean;
}

// Section 3: DJ stats grid, revealed on scroll into view
export default function PerformanceMetrics({ shouldReduceMotion = false }: PerformanceMetricsProps) {
  return (
    <section className="relative w-full py-32 flex items-center justify-center overflow-hidden" aria-label="Event Specifications">
      {/* Background Image */}
      <img
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-50 brightness-110"
        src="/images/back-porron.png"
        alt="Pulsing light arrays background"
        referrerPolicy="no-referrer"
      />

      <div className="relative z-10 w-full max-w-6xl px-6 flex flex-col justify-center">
        {/* Subtitle */}
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: shouldReduceMotion ? 0.3 : 1.2 }}
          className="text-[#22c55e] text-[13px] sm:text-[14px] tracking-[0.25em] uppercase mb-20 text-center font-black"
        >
          DJ STATS & AUDIO PERFORMANCES
        </motion.h2>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Metric 1 */}
          <motion.div
            initial={{ y: shouldReduceMotion ? 0 : 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: shouldReduceMotion ? 0.3 : 0.8, delay: shouldReduceMotion ? 0 : 0.0 }}
            className="flex flex-col items-center text-center"
          >
            <span className="text-white text-[clamp(48px,10vw,96px)] font-black tracking-[-0.04em] leading-none">
              <NumberTicker value={1.6} decimals={1} suffix="K+" />
            </span>
            <span className="text-[#22c55e] text-[14px] sm:text-[16px] mt-4 tracking-wider uppercase font-bold">
              SEGUIDORES INSTAGRAM
            </span>
          </motion.div>

          {/* Metric 2 */}
          <motion.div
            initial={{ y: shouldReduceMotion ? 0 : 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: shouldReduceMotion ? 0.3 : 0.8, delay: shouldReduceMotion ? 0 : 0.15 }}
            className="flex flex-col items-center text-center"
          >
            <span className="text-white text-[clamp(48px,10vw,96px)] font-black tracking-[-0.04em] leading-none">
              <NumberTicker value={130} suffix="+ BPM" />
            </span>
            <span className="text-[#22c55e] text-[14px] sm:text-[16px] mt-4 tracking-wider uppercase font-bold">
              TEMPO CROSSOVER
            </span>
          </motion.div>

          {/* Metric 3 */}
          <motion.div
            initial={{ y: shouldReduceMotion ? 0 : 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: shouldReduceMotion ? 0.3 : 0.8, delay: shouldReduceMotion ? 0 : 0.3 }}
            className="flex flex-col items-center text-center"
          >
            <span className="text-white text-[clamp(48px,10vw,96px)] font-black tracking-[-0.04em] leading-none">
              <NumberTicker value={100} suffix="%" />
            </span>
            <span className="text-[#22c55e] text-[14px] sm:text-[16px] mt-4 tracking-wider uppercase font-bold">
              BASS & BASSLINES ENERGY
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
