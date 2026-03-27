"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function DynamicWorkCarousel({ projects }: { projects: any[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

  return (
    <div ref={containerRef} className="h-[200vh] w-full relative z-20">
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        {(!projects || projects.length === 0) ? (
          <div className="text-white/60 text-sm py-20 px-12 w-full text-center mix-blend-difference">
             No recent campaigns. Connect Sanity CMS to populate.
          </div>
        ) : (
          <motion.div style={{ x }} className="flex gap-8 px-12 pb-20 pt-10">
            {projects.map((project: any, i: number) => (
              <div 
                key={project._id || i}
                className="w-[350px] md:w-[500px] lg:w-[600px] flex-shrink-0 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden group hover:border-[#D4AF37]/50 transition-colors duration-500"
              >
                <div className="h-[250px] md:h-[350px] bg-white/10 relative overflow-hidden">
                  {project.coverImageUrl ? (
                      <img 
                        src={project.coverImageUrl} 
                        alt={project.title} 
                        className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105" 
                      />
                  ) : (
                      <div className="w-full h-full flex items-center justify-center text-white/20">No Image provided</div>
                  )}
                </div>
                <div className="p-8 relative">
                  <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="w-10 h-10 rounded-full border border-white flex items-center justify-center">
                          <span className="text-white text-xl">↗</span>
                      </div>
                  </div>
                  <div className="text-[#D4AF37] text-xs font-bold tracking-widest uppercase mb-2">
                    {project.category || "Project"}
                  </div>
                  <h3 className="text-2xl font-serif text-white mb-2">{project.title}</h3>
                  <p className="text-white/60 text-sm line-clamp-2">{project.credits || "Directed by Manish Gothwal"}</p>
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
