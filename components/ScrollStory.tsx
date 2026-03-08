"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";
import { Activity, ShieldAlert, Wind, Sprout, HeartPulse, Flame } from "lucide-react";

const UNSPLASH = {
  ecosystem: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1920&q=80",
  zoonosis:  "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1920&q=80",
  pollution: "https://images.unsplash.com/photo-1767789083299-28d17c4ffb7a?auto=format&fit=crop&w=1400&q=80",
  soil:      "https://images.unsplash.com/photo-1761925160839-835532a9bc25?auto=format&fit=crop&w=1920&q=80",
  earth:     "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1920&q=80",
};

const SectionIntro = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden px-6 lg:px-20 bg-black text-off-white">
      {/* Background image */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center scale-105"
        style={{ backgroundImage: `url(${UNSPLASH.ecosystem})` }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 z-0 bg-black/65" />
      {/* Green radial glow */}
      <div className="absolute inset-0 z-0 opacity-25 bg-[radial-gradient(circle_at_center,var(--color-toxic-green)_0%,transparent_55%)]" />
      
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="z-10 w-full max-w-7xl mx-auto"
      >
        <h1 className="font-display text-[12vw] leading-[0.95] uppercase tracking-tighter mix-blend-difference text-toxic-green">
          Diagnosticul <br />
          <span className="text-outline-light">Planetei</span>
        </h1>
        
        <div className="mt-12 lg:mt-24 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          <div className="font-serif text-2xl lg:text-4xl text-balance leading-snug text-white/90">
            Sănătatea umană nu există în izolare. Este dependentă fundamental de 
            <span className="text-toxic-green"> serviciile ecosistemice</span>.
          </div>
          <div className="space-y-6 font-sans text-lg text-white/70">
            <p>
              Când ecosistemele se degradează, capacitatea lor de a susține viața scade dramatic. Un ecosistem dezechilibrat își pierde capacitatea de a regla clima și de a controla populațiile de agenți patogeni.
            </p>
            <p>
              Gândiți-vă la ecosistem ca la <strong>sistemul imunitar extins</strong> al planetei. Distrugerea lui ne lasă vulnerabili în fața bolilor, malnutriției și mediului toxic.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

const SectionZoonosis = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center bg-blood-red text-black overflow-hidden clip-diagonal-reverse -mt-20 pt-32 pb-20">
      {/* Parallax background image */}
      <motion.div
        className="absolute inset-0 z-0 bg-cover bg-center scale-110"
        style={{ backgroundImage: `url(${UNSPLASH.zoonosis})`, y: imgY }}
      />
      {/* Blood-red overlay */}
      <div className="absolute inset-0 z-0 bg-blood-red/75" />
      {/* Hatch pattern */}
      <div className="absolute inset-0 z-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmIj48L3JlY3Q+CjxwYXRoIGQ9Ik0wIDBMOCA4Wk04IDBMMCA4WiIgc3Ryb2tlPSIjMDAwIiBzdHJva2Utd2lkdGg9IjEiPjwvcGF0aD4KPC9zdmc+')] mix-blend-multiply" />
      
      <div className="container mx-auto px-6 lg:px-20 z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <motion.div style={{ y }} className="lg:col-span-7">
          <ShieldAlert className="w-24 h-24 mb-8" strokeWidth={1} />
          <h2 className="font-display text-[8vw] leading-none uppercase tracking-tighter mb-8">
            Explozia <br/>Bolilor <span className="text-white">Zoonotice</span>
          </h2>
          <div className="font-serif text-2xl mb-8 font-bold">
            Defrișările masive distrug habitatele naturale, forțând speciile săltbatice să migreze peste așezările umane.
          </div>
        </motion.div>
        
        <div className="lg:col-span-5 space-y-8 font-sans text-lg font-medium">
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-black text-off-white p-8 border-l-4 border-white"
          >
            <h3 className="font-display text-2xl uppercase text-blood-red mb-2">Efectul de Diluție</h3>
            <p className="text-white/80">În ecosisteme bogate, patogenii sunt "diluați" printre specii-tampon. Scăderea biodiversității favorizează speciile oportuniste (ex. rozătoare, țânțari) care transmit rapid boli la om.</p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-black text-off-white p-8 border-l-4 border-white"
          >
            <h3 className="font-display text-2xl uppercase text-blood-red mb-2">Impact Direct</h3>
            <p className="text-white/80">Creșterea frecvenței epidemiilor (Rabie, Lyme, Malaria, Coronavirusuri). Sistemul medical este luat prin surprindere de acești agenți mutanți.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const SectionPollution = () => {
  return (
    <section className="relative min-h-screen flex items-center bg-off-white text-black py-32 px-6 lg:px-20">
      <div className="w-full max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-stretch">
          <div className="order-2 lg:order-1 space-y-12 font-sans text-lg">
            <div>
              <div className="flex items-center gap-4 mb-4 text-mud font-bold">
                <Wind className="w-8 h-8" />
                <span className="uppercase tracking-widest">Aer Toxic</span>
              </div>
              <p className="mb-4">Emisiile, arderile și incendiile eliberează microparticule (PM2.5). Acestea trec de barierele naturale, intră în alveole și direct în fluxul sanguin, provocând inflamații sistemice, BPOC, și AVC.</p>
              <p className="text-black/60">Conform OMS, <strong className="text-black">99% din populația globului</strong> respiră aer care depășește limitele de siguranță. Poluarea aerului cauzează anual aproximativ <strong className="text-black">7 milioane de decese premature</strong> — mai mult decât malaria, tuberculoza și SIDA la un loc.</p>
            </div>
            <div className="h-px w-full bg-black/10" />
            <div>
              <div className="flex items-center gap-4 mb-4 text-mud font-bold">
                <Activity className="w-8 h-8" />
                <span className="uppercase tracking-widest">Apă Contaminată</span>
              </div>
              <p className="mb-4">Degradarea apelor (eutrofizarea) duce la cianobacterii toxice și metale grele, provocând boli renale, gastrointestinale și neurologice.</p>
              <p className="text-black/60">Distrugerea zonelor umede și a pădurilor ripariene elimină filtrele naturale ale apei. Fără vegetație care să absoarbă runoff-ul agricol, nitrații și pesticidele ajung direct în sursele de apă potabilă, afectând în special copiii și comunitățile vulnerabile.</p>
            </div>
            <div className="h-px w-full bg-black/10" />
            <div>
              <div className="flex items-center gap-4 mb-4 text-mud font-bold">
                <Flame className="w-8 h-8" />
                <span className="uppercase tracking-widest">Schimbări Climatice</span>
              </div>
              <p className="mb-4">Distrugerea ecosistemelor accelerează încălzirea globală: pădurile defrișate nu mai absorb CO₂, solurile degradate eliberează carbon stocat, iar mlaștinile drenate emit metan.</p>
              <p className="text-black/60">Valurile de căldură extreme, inundațiile și secetele prelungite compromit producția alimentară și accesul la apă curată, creând un cerc vicios de degradare a sănătății publice la scară planetară.</p>
            </div>
          </div>
          
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="order-1 lg:order-2 relative overflow-hidden min-h-[60vh]"
          >
            {/* Pollution image */}
            <img
              src={UNSPLASH.pollution}
              alt="Industrial pollution and smog"
              className="w-full h-[60vh] lg:h-full object-cover"
              loading="lazy"
            />
            {/* Typography overlay */}
            <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/80 to-transparent p-8">
              <h2 className="font-display text-[8vw] lg:text-[5vw] leading-[0.95] uppercase tracking-tighter text-right text-off-white">
                Poluare <br/>
                <span className="text-outline-light">Asfixiantă</span>
              </h2>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const SectionSoil = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center bg-mud text-toxic-green px-6 lg:px-20 overflow-hidden pt-32 pb-20 clip-diagonal-reverse -mt-20">
      {/* Background image */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${UNSPLASH.soil})` }}
      />
      {/* Mud-toned overlay */}
      <div className="absolute inset-0 z-0 bg-mud/80" />

      <motion.div 
        initial={{ y: 100, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        className="w-full max-w-7xl mx-auto z-10"
      >
        <div className="flex items-center gap-6 mb-12">
          <Sprout className="w-16 h-16 text-off-white" strokeWidth={1.5} />
          <h2 className="font-display text-[6vw] leading-none uppercase tracking-tighter text-off-white">
            Pământ Secătuit, <br/><span className="text-toxic-green">Toxine Ascunse</span>
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-off-white font-sans text-base lg:text-lg">
          <div className="border border-toxic-green/30 p-8 hover:bg-toxic-green hover:text-black transition-colors duration-500 backdrop-blur-sm bg-black/10">
            <h3 className="font-display text-3xl mb-4 uppercase">Malnutriție</h3>
            <p>Eroziunea și agricultura intensivă ucid microbiomul solului. Plantele devin sărace nutrițional, generând deficiențe la nivel de populație.</p>
          </div>
          <div className="border border-toxic-green/30 p-8 hover:bg-toxic-green hover:text-black transition-colors duration-500 backdrop-blur-sm bg-black/10">
            <h3 className="font-display text-3xl mb-4 uppercase">Bioacumulare</h3>
            <p>Pesticidele nu rămân doar în sol, ele se infiltrează în pânza freatică și urcă în lanțul trofic, acumulându-se în țesuturi.</p>
          </div>
          <div className="border border-toxic-green/30 p-8 hover:bg-toxic-green hover:text-black transition-colors duration-500 backdrop-blur-sm bg-black/10">
            <h3 className="font-display text-3xl mb-4 uppercase">Biomagnificație</h3>
            <p>Ca prădător de vârf, omul asimilează doze imense de toxine, cauzând dereglări endocrine, cancere și afecțiuni de dezvoltare.</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

const SectionConclusion = () => {
  return (
    <section className="relative min-h-[120vh] flex flex-col items-center justify-center bg-black text-off-white px-6 lg:px-20 text-center">
      {/* Earth from space background */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${UNSPLASH.earth})` }}
      />
      {/* Dark overlay with red radial from bottom */}
      <div className="absolute inset-0 z-0 bg-black/70" />
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_bottom,var(--color-blood-red)_0%,transparent_60%)] opacity-30" />
      
      <HeartPulse className="w-24 h-24 text-blood-red mb-12 animate-pulse z-10" />
      
      <motion.h2 
        initial={{ scale: 0.9, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1 }}
        className="font-display text-[12vw] leading-[0.85] uppercase tracking-tighter text-blood-red mb-12 z-10"
      >
        One <span className="text-outline-light">Health</span>
      </motion.h2>
      
      <div className="max-w-4xl font-serif text-2xl lg:text-5xl leading-tight mb-12 z-10">
        A proteja natura nu este doar un act de conservare a unui peisaj. 
        <br/><span className="text-toxic-green">Este o măsură urgentă de supraviețuire.</span>
      </div>
      
      <div className="max-w-3xl space-y-6 z-10">
        <p className="font-sans text-lg lg:text-xl text-white/70">
          Sănătatea oamenilor, a animalelor și a mediului formează un sistem unic, interconectat. Degradarea ecosistemelor anulează progresele medicinei moderne — nu există antibiotice care să compenseze un ecosistem prăbușit.
        </p>
        <p className="font-sans text-lg lg:text-xl text-white/70">
          Conceptul <span className="text-white font-semibold">„One Health"</span>, recunoscut de OMS, ONU și FAO, pornește de la o realitate simplă: nu putem fi sănătoși pe o planetă bolnavă. Soluțiile vin din restaurarea ecosistemelor, nu din tratarea simptomelor lor.
        </p>
        <p className="font-sans text-lg lg:text-xl text-white/50 italic">
          Trebuie să trecem imediat de la exploatare la restaurare ecologică — nu ca gest simbolic, ci ca politică de sănătate publică globală.
        </p>
      </div>
    </section>
  );
};

export const ScrollStory = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <main className="bg-black">
      {/* Progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-2 bg-toxic-green origin-left z-50"
        style={{ scaleX }}
      />
      
      <SectionIntro />
      <SectionZoonosis />
      <SectionPollution />
      <SectionSoil />
      <SectionConclusion />
    </main>
  );
};
