import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Equipment | Deepindram Films",
  description: "The cinematic arsenal of Deepindram Films & Ad Agency. RED, ARRI, Sony Venice, and Master Primes.",
};

export default function EquipmentPage() {
  const gear = [
    {
      category: "Cameras",
      items: ["ARRI Alexa Mini LF", "RED V-Raptor 8K VV", "Sony Venice 2", "Phantom Flex4K"],
    },
    {
      category: "Lenses",
      items: ["Cooke Anamorphic /i Prime Set", "Zeiss Master Primes", "Angenieux Optimo Zooms", "Atlas Orion Series"],
    },
    {
      category: "Lighting & Grip",
      items: ["Aputure LS 1200d Pro", "ARRI SkyPanel S60-C", "Astera Titan Tubes", "Chapman Peewee Dolly"],
    },
    {
      category: "Drone & Gimbal",
      items: ["DJI Inspire 3", "Freefly Mōvi Pro", "DJI Ronin 2", "Heavy-Lift Cinelifters"],
    }
  ];

  return (
    <main className="w-full min-h-screen bg-[#050505] pt-32 pb-24 px-8 md:px-20 z-10 relative">
      <div className="max-w-5xl mx-auto">
        <header className="mb-24 border-b border-white/10 pb-16">
          <div className="text-[#D4AF37] text-sm tracking-[0.2em] font-medium uppercase mb-6">Deepindram Films Arsenal</div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-[#F2F2F2] leading-none mb-8">
            Engineered for <br /><span className="text-white/40 italic">the perfect frame.</span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl leading-relaxed font-light">
            We don't compromise. Our agency houses an elite, multi-million dollar inventory of cinema cameras, supreme glass, and highly specialized lighting to ensure every frame logged captures exactly what the director envisioned across any global commercial set.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
          {gear.map((section, idx) => (
            <div key={idx} className="group cursor-default">
              <h2 className="text-2xl font-serif text-white border-b border-white/20 pb-4 mb-8 group-hover:border-[#D4AF37] transition-colors">
                {section.category}
              </h2>
              <ul className="space-y-6">
                {section.items.map((item, i) => (
                  <li key={i} className="flex justify-between items-center text-white/50 hover:text-white transition-colors">
                    <span className="text-lg tracking-wide uppercase">{item}</span>
                    <div className="w-8 h-[1px] bg-white/10 group-hover:bg-[#D4AF37]/50 transition-colors"></div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="mt-32 p-12 bg-white/5 border border-white/10 flex flex-col items-center justify-center text-center">
            <h3 className="text-3xl font-serif text-white mb-4">Need specific tech constraints?</h3>
            <p className="text-white/50 mb-8 max-w-xl">
               If your commercial requires specialized rigs, motion control robots, or custom filtration, our technical directors can build it natively.
            </p>
            <a href="/contact" className="px-8 py-3 border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#050505] transition-all tracking-widest text-sm font-bold uppercase rounded-full">
               Contact Production Setup
            </a>
        </div>
      </div>
    </main>
  );
}
