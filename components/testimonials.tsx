"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { MasonryGrid } from "@/components/ui/masonry-grid";
import { supabase } from "@/lib/supabase";

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  avatar: string;
  imageSrc: string;
  imageHeight?: string;
}

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Testimonial | null>(null);

  useEffect(() => {
    const fetchTestimonials = async () => {
      const { data, error } = await supabase.from("testimonials").select("*").order("created_at", { ascending: false });
      
      if (error) {
        console.error("Error fetching testimonials:", error);
      } else if (data) {
        // Assign random heights for masonry effect
        const heights = ["h-32", "h-48", "h-40", "h-56", "h-36", "h-44"];
        const mapped = data.map((t: any, i: number) => ({
          quote: t.quote,
          name: t.name,
          role: t.role,
          avatar: t.avatar,
          imageSrc: t.image_src, // Map snake_case to camelCase
          imageHeight: heights[i % heights.length]
        }));
        setTestimonials(mapped);
      }
      setLoading(false);
    };
    fetchTestimonials();
  }, []);

  return (
    <section id="testimonials" className="relative w-full py-24 md:py-32 bg-zinc-950 overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500">
            Voices from the Summit
          </h2>
          <p className="max-w-xl mx-auto text-lg text-gray-400">
            Trusted by athletes, brands, and explorers to capture their most ambitious journeys.
          </p>
        </div>

        {loading ? (
          <div className="text-center text-gray-400 animate-pulse py-20">Loading testimonials...</div>
        ) : testimonials.length === 0 ? (
          <div className="text-center text-gray-500 py-20">No testimonials found. Add some in the admin panel!</div>
        ) : (
          <MasonryGrid columns={3} gap={4}>
            {testimonials.map((t, index) => {
              // Assign fixed pixel heights for the images to ensure they render
              const heights = [200, 250, 220, 300, 180, 260];
              const imgHeight = heights[index % heights.length];

              return (
                <div 
                  key={index} 
                  onClick={() => setSelected(t)}
                  className="group relative cursor-pointer rounded-xl overflow-hidden border border-zinc-800 bg-zinc-900/60 backdrop-blur-sm transition-all duration-300 hover:border-orange-500/40 hover:bg-zinc-900 mb-4"
                >
                  {/* Explicit height via inline style guarantees image visibility */}
                  <div className="relative w-full overflow-hidden" style={{ height: `${imgHeight}px` }}>
                    <img src={t.imageSrc} alt={t.name} className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/10 to-transparent" />
                  </div>
                  <div className="p-3 -mt-6 relative z-10">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="h-6 w-6 rounded-full overflow-hidden border border-orange-500/50 shrink-0 bg-zinc-800">
                        <img src={t.avatar} alt={t.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-white leading-tight">{t.name}</span>
                        <span className="text-[10px] text-orange-400/80 leading-tight">{t.role}</span>
                      </div>
                    </div>
                    <p className="text-gray-400 text-[11px] leading-snug line-clamp-2">"{t.quote}"</p>
                  </div>
                </div>
              );
            })}
          </MasonryGrid>
        )}
      </div>

      {/* Pop-up Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4 cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative bg-zinc-900 border border-orange-500/30 rounded-2xl max-w-md w-full overflow-hidden cursor-default shadow-2xl"
            >
              <button onClick={() => setSelected(null)} className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/50 text-gray-400 hover:text-white hover:bg-black/80 transition-colors">
                <X className="h-4 w-4" />
              </button>
              <div className="relative h-64 w-full overflow-hidden">
                <img src={selected.imageSrc} alt={selected.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
              </div>
              <div className="p-6 -mt-12 relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-12 w-12 rounded-full overflow-hidden border-2 border-orange-500/50 shrink-0 bg-zinc-800">
                    <img src={selected.avatar} alt={selected.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="text-lg font-bold text-white leading-tight">{selected.name}</div>
                    <div className="text-sm text-orange-400/80">{selected.role}</div>
                  </div>
                </div>
                <p className="text-gray-300 text-base leading-relaxed">"{selected.quote}"</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}