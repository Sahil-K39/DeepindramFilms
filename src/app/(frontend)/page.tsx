import { client } from "@/sanity/lib/client";
import CameraSequenceCanvas from "@/components/CameraSequenceCanvas";
import DynamicWorkCarousel from "@/components/DynamicWorkCarousel";
import Link from "next/link";

export const revalidate = 60; // ISR cache

export default async function Home() {
  const query = `*[_type == "project"] | order(date desc)[0...3] {
    _id,
    title,
    category,
    credits,
    "coverImageUrl": coverImage.asset->url
  }`;
  
  const projects = await client.fetch(query).catch(() => []);

  return (
    <main className="relative w-full">
      <CameraSequenceCanvas />
      
      {/* Scrollable Content Layer */}
      <div className="relative z-10">
        
        {/* 0-15% The Agency */}
        <section className="h-screen flex items-center justify-center pt-20" id="agency">
          <div className="text-center px-4 mix-blend-difference mt-[10vh]">
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-serif text-[#F2F2F2] mb-6 tracking-tight">
              DEEPINDRAM FILMS & AD AGENCY.
            </h1>
            <p className="text-lg md:text-xl text-[#F2F2F2]/80 max-w-2xl mx-auto font-light tracking-wide">
              Helmed by Manish Gothwal. 12 Years.<br/>
              Thousands of Frames. One Vision.
            </p>
          </div>
        </section>

        {/* 15-40% Optical Mastery */}
        <section className="h-[150vh] flex pt-[30vh] px-8 md:px-20 mix-blend-difference">
          <div className="max-w-xl left-aligned">
            <h2 className="text-3xl md:text-5xl font-serif text-[#F2F2F2] mb-6">
              The Physics of Light.
            </h2>
            <p className="text-[#F2F2F2]/70 text-lg leading-relaxed font-light">
              A decade of mastering glass, contrast, and composition to elevate global brands and capture what the naked eye misses.
            </p>
          </div>
        </section>

        {/* 40-70% The Digital Heart & Dynamic Work */}
        <section className="min-h-[200vh] w-full mt-20" id="work">
          <div className="w-full text-right px-8 md:px-20 mb-10 mix-blend-difference">
            <h2 className="text-3xl md:text-5xl font-serif text-[#F2F2F2] mb-4">
               Processing Emotion.
            </h2>
          </div>
          <DynamicWorkCarousel projects={projects} />
        </section>

        {/* 70-100% Dedicated Page CTAs & Footer */}
        <section className="min-h-[100vh] flex flex-col justify-center items-center pb-12 pt-[20vh] mix-blend-difference" id="navigate">
          <div className="flex flex-col items-center justify-center text-center px-4 mb-24 max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-serif text-[#F2F2F2] mb-12">
              Ready to create something iconic?
            </h2>
            <div className="flex flex-col md:flex-row items-center gap-6">
              <Link href="/equipment" className="px-8 py-4 border border-[#D4AF37]/50 text-[#D4AF37] rounded-full font-bold tracking-widest text-sm hover:bg-[#D4AF37]/10 transition-colors">
                EXPLORE AGENCY EQUIPMENT
              </Link>
              <Link href="/contact" className="px-8 py-4 bg-[#F2F2F2] text-[#050505] rounded-full font-bold tracking-widest text-sm hover:scale-105 transition-transform">
                CONTACT MANISH GOTHWAL
              </Link>
            </div>
          </div>
          
          <footer className="w-full text-center mt-auto mix-blend-difference pb-8 border-t border-white/5 pt-12 text-white/40">
             <p className="text-xs tracking-widest uppercase">
                Design and Created By Sahil Kalot
             </p>
          </footer>
        </section>
        
      </div>
    </main>
  );
}
