"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";

export default function Navbar() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 50], [0, 1]);
  const y = useTransform(scrollY, [0, 50], [-20, 0]);

  return (
    <motion.nav
      style={{ opacity, y }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 bg-[#050505]/80 backdrop-blur-md border-b border-white/10"
    >
      <div className="text-white font-serif text-xl tracking-widest font-bold">
        DEEPINDRAM FILMS
      </div>
      <div className="hidden md:flex items-center space-x-8 text-white/60 text-sm tracking-widest uppercase font-medium">
        <Link href="/#work" className="hover:text-white transition-colors">Work</Link>
        <Link href="/#agency" className="hover:text-white transition-colors">Agency</Link>
        <Link href="/equipment" className="hover:text-white transition-colors">Equipment</Link>
        <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
      </div>
      <div>
        <button className="px-6 py-2 text-sm text-[#D4AF37] border border-[#D4AF37]/50 rounded-full hover:bg-[#D4AF37]/10 transition-colors tracking-widest font-medium">
          Start a Campaign
        </button>
      </div>
    </motion.nav>
  );
}
