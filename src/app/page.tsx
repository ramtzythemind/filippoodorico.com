import MobileMenu from "@/components/MobileMenu";

const NAV = [
  { href: "#progetto", label: "Progetto" },
  { href: "#ricerca", label: "Ricerca" },
  { href: "#metodo", label: "Metodo" },
  { href: "#esperienze", label: "Esperienze" },
  { href: "#contatti", label: "Contatti" },
];

export default function Home() {
  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 h-16 md:h-18 flex items-center border-b border-[#1a1a1a] bg-black/70 backdrop-blur-md">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-10 w-full flex justify-between items-center">
          <a href="#" className="text-sm uppercase tracking-widest font-normal">
            Filippo Odorico
          </a>
          <ul className="hidden md:flex gap-10 list-none">
            {NAV.map((l) => (
              <li key={l.href}><a href={l.href} className="text-xs uppercase tracking-wider text-[#8a8a8c] hover:text-white">{l.label}</a></li>
            ))}
          </ul>
          <MobileMenu links={NAV} />
        </div>
      </nav>

      <header className="min-h-svh flex items-end border-b border-[#1a1a1a] pt-32 pb-16 md:pt-56 md:pb-40">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-10 w-full">
          <h1 className="text-[clamp(3.5rem,16vw,7.5rem)] font-extralight tracking-tighter leading-[0.92] mb-6 md:mb-8">
            Filippo<br />Odorico
          </h1>
          <p className="text-lg md:text-xl max-w-xl text-[#8a8a8c] mb-8 md:mb-12 leading-relaxed">
            Studente di ingegneria elettronica. Fondatore di VDX Technologies. Collegamenti ottici laser in spazio libero e ricerca sulla metacognizione.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 md:gap-x-8 text-xs md:text-sm uppercase tracking-wider text-[#8a8a8c] mb-10 md:mb-14">
            <span>18 anni</span>
            <span>Friuli Venezia Giulia</span>
            <span>Inglese C1</span>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-4">
            <a href="mailto:filippo.odorico@vdxtechnologies.com" className="border border-[#1a1a1a] px-6 py-3.5 text-center text-xs uppercase tracking-widest hover:border-white">Email</a>
            <a href="https://vdxtechnologies.com" target="_blank" className="border border-[#1a1a1a] px-6 py-3.5 text-center text-xs uppercase tracking-widest hover:border-white">VDX</a>
            <a href="https://github.com/ramtzythemind" target="_blank" className="border border-[#1a1a1a] px-6 py-3.5 text-center text-xs uppercase tracking-widest hover:border-white">GitHub</a>
            <a href="https://www.linkedin.com/in/filippo-odorico" target="_blank" className="border border-[#1a1a1a] px-6 py-3.5 text-center text-xs uppercase tracking-widest hover:border-white">LinkedIn</a>
            <a href="https://x.com/ramtzyTheMind" target="_blank" className="border border-[#1a1a1a] px-6 py-3.5 text-center text-xs uppercase tracking-widest hover:border-white">X</a>
          </div>
        </div>
      </header>

      <section id="progetto" className="py-20 md:py-32 border-b border-[#1a1a1a]">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-10">
          <span className="block text-xs uppercase tracking-[0.12em] text-[#8a8a8c] mb-4">01</span>
          <h2 className="text-[clamp(2.6rem,5vw,4rem)] font-extralight tracking-tight leading-tight mb-10 md:mb-16">LL-01</h2>
          <p className="max-w-2xl text-[#8a8a8c] mb-6">Collegamento ottico laser in spazio libero. Progetto principale di VDX Technologies, fondato a settembre 2026.</p>
          <p className="max-w-2xl text-[#8a8a8c] mb-12">Hardware ESP32-S3, trasmettitore a transistor, ricevitore con fotodiodo, amplificatore a transimpedenza e comparatore. Firmware in C/C++, telemetria MQTT, dashboard, aggiornamenti OTA e analisi in Python.</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#1a1a1a] border border-[#1a1a1a] my-12 md:my-16">
            <div className="bg-black p-6 md:p-10">
              <div className="text-4xl md:text-5xl font-extralight tracking-tight mb-3">0</div>
              <div className="text-sm text-[#8a8a8c]">errori in 1 ora a 1200 baud<br />437.760 byte · BER &lt; 9×10⁻⁷</div>
            </div>
            <div className="bg-black p-6 md:p-10">
              <div className="text-4xl md:text-5xl font-extralight tracking-tight mb-3">5520</div>
              <div className="text-sm text-[#8a8a8c]">pacchetti CRC16-CCITT<br />ricevuti su 5520 · PER 0</div>
            </div>
            <div className="bg-black p-6 md:p-10">
              <div className="text-4xl md:text-5xl font-extralight tracking-tight mb-3">96,5</div>
              <div className="text-sm text-[#8a8a8c]">B/s goodput misurato</div>
            </div>
          </div>

          <ol className="mt-12 md:mt-20">
            <li className="grid grid-cols-[40px_1fr] md:grid-cols-[80px_1fr] gap-4 md:gap-6 py-6 border-b border-[#1a1a1a]">
              <span className="text-sm uppercase tracking-wider text-white">v1</span>
              <span>Collegamento funzionante con telemetria e controllo d’errore. Completata.</span>
            </li>
            <li className="grid grid-cols-[40px_1fr] md:grid-cols-[80px_1fr] gap-4 md:gap-6 py-6 border-b border-[#1a1a1a]">
              <span className="text-sm uppercase tracking-wider text-[#8a8a8c]">v2</span>
              <span>Puntamento automatico con motori passo-passo, sensore a quadranti e lente.</span>
            </li>
            <li className="grid grid-cols-[40px_1fr] md:grid-cols-[80px_1fr] gap-4 md:gap-6 py-6 border-b border-[#1a1a1a]">
              <span className="text-sm uppercase tracking-wider text-[#8a8a8c]">v3</span>
              <span>Massima velocità sul link esistente.</span>
            </li>
            <li className="grid grid-cols-[40px_1fr] md:grid-cols-[80px_1fr] gap-4 md:gap-6 py-6 border-b border-[#1a1a1a]">
              <span className="text-sm uppercase tracking-wider text-[#8a8a8c]">v4</span>
              <span>Connessione internet tramite moduli SFP.</span>
            </li>
            <li className="grid grid-cols-[40px_1fr] md:grid-cols-[80px_1fr] gap-4 md:gap-6 py-6">
              <span className="text-sm uppercase tracking-wider text-[#8a8a8c]">v5</span>
              <span>10 Gbps, GPS/IMU e commutazione automatica in caso di nebbia.</span>
            </li>
          </ol>
        </div>
      </section>

      <section id="ricerca" className="py-20 md:py-32 border-b border-[#1a1a1a]">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-10">
          <span className="block text-xs uppercase tracking-[0.12em] text-[#8a8a8c] mb-4">02</span>
          <h2 className="text-[clamp(2.6rem,5vw,4rem)] font-extralight tracking-tight leading-tight mb-10 md:mb-16">Metacognizione</h2>
          <p className="max-w-2xl text-[#8a8a8c] mb-6">Ricerca esplorativa su caso singolo, avviata a dicembre 2026, su come la mente osserva e regola i propri pensieri, emozioni e decisioni.</p>
          <p className="max-w-2xl text-[#8a8a8c] mb-6">Basata sul modello di Nelson e Narens. Tassonomia del rapporto tra monitoraggio e controllo: monitoraggio senza controllo, controllo ritardato, controllo immediato, razionalizzazione, controllo negoziato.</p>
          <p className="max-w-2xl text-[#8a8a8c]">Metodo: diario strutturato con scale 0–10, ipotesi falsificabili, esperimenti con partecipanti volontari e protocollo con consenso informato. Obiettivo: pubblicazione in forma anonima.</p>
        </div>
      </section>

      <section id="metodo" className="py-20 md:py-32 border-b border-[#1a1a1a]">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-10">
          <span className="block text-xs uppercase tracking-[0.12em] text-[#8a8a8c] mb-4">03</span>
          <h2 className="text-[clamp(2.6rem,5vw,4rem)] font-extralight tracking-tight leading-tight mb-10 md:mb-16">Metodo</h2>
          <div className="grid md:grid-cols-3 gap-10 md:gap-12">
            <div>
              <h3 className="text-xl font-light mb-4">Prima deve esistere</h3>
              <p className="text-[#8a8a8c]">Poi si migliora. Un prototipo funzionante vale più di un piano perfetto.</p>
            </div>
            <div>
              <h3 className="text-xl font-light mb-4">Si ottimizza misurando</h3>
              <p className="text-[#8a8a8c]">Un’opinione vale meno di un log. I dati vengono prima delle interpretazioni.</p>
            </div>
            <div>
              <h3 className="text-xl font-light mb-4">Si documentano i fallimenti</h3>
              <p className="text-[#8a8a8c]">Saturazione del ricevitore, microcontrollore difettoso, collegamento errato: ogni errore è un dato.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="esperienze" className="py-20 md:py-32 border-b border-[#1a1a1a]">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-10">
          <span className="block text-xs uppercase tracking-[0.12em] text-[#8a8a8c] mb-4">04</span>
          <h2 className="text-[clamp(2.6rem,5vw,4rem)] font-extralight tracking-tight leading-tight mb-10 md:mb-16">Esperienze</h2>
          <div className="space-y-0">
            <div className="grid md:grid-cols-[180px_1fr] gap-2 md:gap-10 py-6 md:py-8 border-b border-[#1a1a1a]">
              <div className="text-xs uppercase tracking-wider text-[#8a8a8c]">giu–set 2026</div>
              <div>
                <div className="text-lg font-light mb-2">Tecnico di regia e fonico</div>
                <div className="text-[#8a8a8c]">Service audio e luci per concerti ed eventi dal vivo.</div>
              </div>
            </div>
            <div className="grid md:grid-cols-[180px_1fr] gap-2 md:gap-10 py-6 md:py-8 border-b border-[#1a1a1a]">
              <div className="text-xs uppercase tracking-wider text-[#8a8a8c]">3 dic 2025</div>
              <div>
                <div className="text-lg font-light mb-2">Premio Corteva e Commissione Europea, Bruxelles</div>
                <div className="text-[#8a8a8c]">Accompagnatore e co-organizzatore con Coldiretti Donne. Organizzazione dell’agenda e della trasferta, preparazione della presentazione davanti alla giuria.</div>
              </div>
            </div>
            <div className="grid md:grid-cols-[180px_1fr] gap-2 md:gap-10 py-6 md:py-8 border-b border-[#1a1a1a]">
              <div className="text-xs uppercase tracking-wider text-[#8a8a8c]">ongoing</div>
              <div>
                <div className="text-lg font-light mb-2">Progettazione e stampa 3D su commissione</div>
                <div className="text-[#8a8a8c]">CAD e produzione di pezzi custom.</div>
              </div>
            </div>
            <div className="grid md:grid-cols-[180px_1fr] gap-2 md:gap-10 py-6 md:py-8">
              <div className="text-xs uppercase tracking-wider text-[#8a8a8c]">LIMEN</div>
              <div>
                <div className="text-lg font-light mb-2">Festival della medicina aerospaziale</div>
                <div className="text-[#8a8a8c]">Partecipazione e incontri.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="competenze" className="py-20 md:py-32 border-b border-[#1a1a1a]">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-10">
          <span className="block text-xs uppercase tracking-[0.12em] text-[#8a8a8c] mb-4">05</span>
          <h2 className="text-[clamp(2.6rem,5vw,4rem)] font-extralight tracking-tight leading-tight mb-10 md:mb-16">Competenze</h2>
          <div className="flex flex-wrap gap-2 md:gap-3">
            {["C/C++ firmware", "Rust", "Python", "ESP32-S3", "Comunicazioni ottiche", "Sensori e misure", "MQTT", "CAD e stampa 3D", "Elettronica analogica"].map((s) => (
              <span key={s} className="border border-[#1a1a1a] px-4 md:px-5 py-2.5 text-xs uppercase tracking-wider">{s}</span>
            ))}
          </div>
        </div>
      </section>

      <section id="contatti" className="py-20 md:py-32">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-10 text-center">
          <span className="block text-xs uppercase tracking-[0.12em] text-[#8a8a8c] mb-4">06</span>
          <h2 className="text-[clamp(2.6rem,5vw,4rem)] font-extralight tracking-tight leading-tight mb-8">Contatti</h2>
          <p className="text-[#8a8a8c] mb-12 max-w-md mx-auto">Disponibile per collaborazioni, stage e conversazioni tecniche.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
            <a href="mailto:filippo.odorico@vdxtechnologies.com" className="border border-[#1a1a1a] px-6 py-3.5 text-center text-sm break-all hover:border-white">filippo.odorico@vdxtechnologies.com</a>
            <a href="https://vdxtechnologies.com" target="_blank" className="border border-[#1a1a1a] px-6 py-3.5 text-center text-xs uppercase tracking-widest hover:border-white">vdxtechnologies.com</a>
          </div>
        </div>
      </section>

      <footer className="py-12 md:py-16 px-5 text-center text-xs uppercase tracking-widest text-[#8a8a8c]">
        Filippo Odorico · Friuli Venezia Giulia · 2026
      </footer>
    </>
  );
}