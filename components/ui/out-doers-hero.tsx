"use client";

import { motion } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Typewriter } from "@/components/ui/typewriter";
import { supabase } from "@/lib/supabase";

const OutDoersHero = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [heroText, setHeroText] = useState("");
  const [heroVideoUrl, setHeroVideoUrl] = useState("");

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.play().catch((error) => console.log("Autoplay prevented:", error));
    }

    // Fetch hero text and video URL from Supabase
    const fetchData = async () => {
      const { data } = await supabase.from("site_settings").select("*").eq("id", 1).single();
      if (data) {
        setHeroText(data.hero_text || "");
        setHeroVideoUrl(data.hero_video_url || "");
      }
    };
    fetchData();
  }, []);

  return (
    <section className="h-screen w-full">
      <div className="relative h-full w-full overflow-hidden">
        {/* Background video - only renders if URL exists */}
        {heroVideoUrl && (
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 h-full w-full object-cover"
            poster="https://images.unsplash.com/photo-1516826957135-700dedea698c"
          >
            <source src={heroVideoUrl} type="video/mp4" />
          </video>
        )}

        <div className="noise-overlay pointer-events-none absolute inset-0 opacity-[0.7] mix-blend-overlay" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/80" />

        <div className="absolute bottom-0 left-0 right-0 z-10 flex items-end justify-center p-6 md:p-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl text-center"
          >
            <div className="text-xl sm:text-2xl md:text-4xl font-bold leading-snug text-orange-400 [text-shadow:_0_2px_10px_rgb(0_0_0_/_0.8)]">
              {heroText ? (
                <Typewriter words={[heroText]} speed={50} delayBetweenWords={8000} />
              ) : (
                <span className="opacity-50">Loading...</span>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default OutDoersHero;