"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { CardStack, CardStackItem } from "@/components/ui/card-stack";

export default function HomeCraftSection() {
  const [items, setItems] = useState<CardStackItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedVideo, setSelectedVideo] = useState<{ url: string; title: string } | null>(null);

  useEffect(() => {
    const fetchCraft = async () => {
      // Query ONLY items where is_featured is true, limit to 3
      const { data } = await supabase
        .from("craft_items")
        .select("*")
        .eq("is_featured", true)
        .order("created_at", { ascending: false })
        .limit(3);
        
      if (data) {
        setItems(data.map((c: any) => ({
          id: c.id,
          title: c.title,
          description: c.description,
          imageSrc: c.image_src,
          videoUrl: c.video_url
        })));
      }
      setLoading(false);
    };
    fetchCraft();
  }, []);

  return (
    <section id="featured" className="w-full py-16">
      <div className="mx-auto w-full max-w-5xl px-6">
        <h2 className="mb-10 text-center text-3xl font-bold text-white">Our Craft</h2>
        
        {loading ? (
          <div className="text-center text-gray-400 animate-pulse py-20">Loading featured craft...</div>
        ) : items.length > 0 ? (
          <CardStack 
            items={items} 
            autoAdvance 
            intervalMs={2500} 
            pauseOnHover 
            showDots 
            onPlayVideo={(item) => setSelectedVideo({ url: item.videoUrl!, title: item.title })}
          />
        ) : (
          <div className="text-center text-gray-500 py-20">No featured items selected. Go to /admin to feature some!</div>
        )}
      </div>

      {/* Video Pop-up Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedVideo(null)}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl aspect-video cursor-default shadow-2xl"
            >
              <button
                onClick={() => setSelectedVideo(null)}
                className="absolute -top-4 -right-4 z-50 p-2 rounded-full bg-zinc-800 border border-white/20 text-white hover:bg-zinc-700 transition-colors shadow-lg"
              >
                <X className="h-5 w-5" />
              </button>
              <iframe
                src={selectedVideo.url}
                title={selectedVideo.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full rounded-lg shadow-2xl"
              ></iframe>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}