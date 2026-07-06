import SynapseXLogo from "./SynapseXLogo";

interface SiteFooterProps {
  onRSVP: () => void;
}

export default function SiteFooter({ onRSVP }: SiteFooterProps) {
  return (
    <footer className="relative w-full bg-black overflow-hidden border-t border-white/10" aria-label="Site Footer">
      <div className="flex flex-col md:flex-row min-h-[400px]">
        {/* Left: Image */}
        <div className="w-full md:w-1/2 h-[300px] md:h-auto relative opacity-70">
          <img
            className="absolute inset-0 w-full h-full object-cover brightness-110"
            src="/images/hero.png"
            alt="Bass woofer abstract conceptual"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Right: Info */}
        <div className="w-full md:w-1/2 flex flex-col justify-between p-10 sm:p-16">
          <div>
            <div className="flex items-center gap-2 mb-8">
              <SynapseXLogo size={20} className="text-[#22c55e]" />
              <span className="text-[16px] font-black text-white tracking-wider uppercase">
                DJ PORRON
              </span>
            </div>

            <div className="flex flex-col gap-3 text-white/70 text-[14px] sm:text-[15px]">
              <p className="leading-relaxed">
                El líder indiscutible en shows crossover y sets urbanos premium. Disponible para contrataciones en discotecas, clubes y eventos especiales a nivel nacional.
              </p>
              <div className="mt-4 flex flex-col gap-2 font-bold text-white">
                <span className="flex items-center gap-2">
                  <i className="bi bi-geo-alt text-[#22c55e]"></i> Medellín, Colombia 🇨🇴
                </span>
                <a
                  href="https://www.instagram.com/porrondeejay/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-[#22c55e] transition-colors"
                >
                  <i className="bi bi-instagram text-[#22c55e]"></i> @porrondeejay
                </a>
                <a
                  href="https://www.tiktok.com/@porrondj"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-[#22c55e] transition-colors"
                >
                  <span className="text-[#22c55e]">📍</span> Tiktok: porrondj
                </a>
                <a
                  href="https://soundcloud.com/porron-deejay"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-[#22c55e] transition-colors"
                >
                  <span className="text-[#22c55e]">🎧</span> Soundcloud: Porron deejay
                </a>
                <button
                  onClick={onRSVP}
                  className="flex items-center gap-2 hover:text-[#22c55e] transition-colors text-left bg-transparent border-none cursor-pointer focus:outline-none focus:underline"
                >
                  <i className="bi bi-whatsapp text-[#22c55e]"></i> +57 314 836 3686 (Contrataciones)
                </button>
              </div>
            </div>
          </div>

          <div className="text-white/50 text-[11px] mt-12 font-bold tracking-wider uppercase">
            (c) 2026 DJ PORRON - ALEJANDRO LÓPEZ. TODOS LOS DERECHOS RESERVADOS.
          </div>
        </div>
      </div>
    </footer>
  );
}
