import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact | Deepindram Films",
  description: "Book Manish Gothwal and the Deepindram Films creative agency for premium commercials and global campaigns.",
};

export default function ContactPage() {
  return (
    <main className="w-full min-h-screen bg-[#050505] flex flex-col md:flex-row z-10 relative mt-20 md:mt-0">
      
      {/* Editorial Split Screen - Left Side */}
      <div className="w-full md:w-1/2 min-h-[50vh] md:h-screen bg-white/5 border-r border-white/5 flex items-center justify-center p-8 md:p-20 relative overflow-hidden">
        {/* Abstract Background Noise / Film Grain Simulation */}
        <div className="absolute inset-0 opacity-[0.03] mix-blend-screen bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
        
        <div className="relative z-10 w-full max-w-lg">
           <div className="text-[#D4AF37] text-xs font-bold tracking-[0.3em] uppercase mb-8">Let's Talk Vision</div>
           <h1 className="text-5xl md:text-7xl font-serif text-[#F2F2F2] leading-[1.1] mb-8">
             Everything <br />
             begins with a <br />
             <span className="italic text-white/40">single frame.</span>
           </h1>
           <p className="text-white/60 font-light leading-relaxed mb-12">
             Partner with Deepindram Films to execute globally scoped, cinematically driven commercial projects. Send us a message describing your brand narrative, timeline, and core objectives.
           </p>

           <div className="space-y-4 font-serif text-white/50">
              <p className="flex justify-between items-center border-b border-white/10 pb-4">
                 <span className="text-white tracking-widest text-sm">DIRECTOR</span>
                 <span className="italic">Manish Gothwal</span>
              </p>
              <p className="flex justify-between items-center border-b border-white/10 pb-4">
                 <span className="text-white tracking-widest text-sm">HEADQUARTERS</span>
                 <span className="italic">Mumbai, India</span>
              </p>
              <p className="flex justify-between items-center border-b border-white/10 pb-4">
                 <span className="text-white tracking-widest text-sm">GLOBAL AVAILABILITY</span>
                 <span className="text-[#D4AF37] text-sm uppercase tracking-widest">Yes</span>
              </p>
           </div>
        </div>
      </div>

      {/* Form Split Screen - Right Side */}
      <div className="w-full md:w-1/2 min-h-screen flex items-center justify-center p-8 md:p-20">
         <div className="w-full max-w-lg">
            <h2 className="text-2xl font-serif text-white mb-8 border-b border-white/10 pb-4">Initiate a Campaign</h2>
            
            <form className="space-y-10 group" action="#" method="POST">
               
               <div className="relative group/input">
                 <input 
                   type="text" 
                   id="name" 
                   required
                   className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:outline-none focus:border-[#D4AF37] transition-colors peer placeholder-transparent"
                   placeholder="Name"
                 />
                 <label htmlFor="name" className="absolute left-0 top-4 text-white/40 uppercase tracking-widest text-xs transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-[#D4AF37] peer-valid:-top-4 peer-valid:text-xs peer-valid:text-[#D4AF37]">
                    Brand / Representative Name
                 </label>
               </div>

               <div className="relative group/input">
                 <input 
                   type="email" 
                   id="email" 
                   required
                   className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:outline-none focus:border-[#D4AF37] transition-colors peer placeholder-transparent"
                   placeholder="Email"
                 />
                 <label htmlFor="email" className="absolute left-0 top-4 text-white/40 uppercase tracking-widest text-xs transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-[#D4AF37] peer-valid:-top-4 peer-valid:text-xs peer-valid:text-[#D4AF37]">
                    Official Email Address
                 </label>
               </div>

               <div className="relative group/input mt-12">
                 <textarea 
                   id="brief" 
                   required
                   rows={4}
                   className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:outline-none focus:border-[#D4AF37] transition-colors peer placeholder-transparent resize-none"
                   placeholder="Project Brief"
                 ></textarea>
                 <label htmlFor="brief" className="absolute left-0 top-4 text-white/40 uppercase tracking-widest text-xs transition-all peer-focus:-top-6 peer-focus:text-xs peer-focus:text-[#D4AF37] peer-valid:-top-6 peer-valid:text-xs peer-valid:text-[#D4AF37]">
                    Campaign Brief / Project Scope
                 </label>
               </div>

               <button 
                  type="button" 
                  className="w-full mt-8 py-5 border border-white/20 text-white uppercase tracking-[0.2em] text-sm hover:bg-white hover:text-black transition-all duration-500 font-bold"
               >
                  Submit Inquiry
               </button>
               
            </form>
         </div>
      </div>
      
    </main>
  );
}
