"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function ClientsSection() {
  const [logos, setLogos] = useState<{ id: string; image_url: string; name: string }[]>([]);

  useEffect(() => {
    const fetchLogos = async () => {
      const { data } = await supabase.from("clients").select("*").order("created_at", { ascending: false });
      if (data) setLogos(data);
    };
    fetchLogos();
  }, []);

  if (logos.length === 0) return null;

  return (
    <section className="py-20 bg-zinc-950 border-y border-white/5 overflow-hidden">
      <div className="container flex flex-col items-center text-center mb-12">
        <h2 className="text-xl font-bold tracking-tight text-gray-500 uppercase">
          Trusted by Industry Leaders
        </h2>
      </div>

      <div className="relative w-full max-w-5xl mx-auto flex overflow-hidden">
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-zinc-950 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-zinc-950 to-transparent z-10 pointer-events-none"></div>

        {/* Marquee track 1 */}
        <div className="flex shrink-0 animate-marquee gap-16 pr-16">
          {logos.map((logo) => (
            <div key={logo.id} className="flex items-center justify-center invert opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition-all">
              <img src={logo.image_url} alt={logo.name} className="h-7 w-auto" />
            </div>
          ))}
        </div>
        {/* Marquee track 2 (duplicate for seamless loop) */}
        <div className="flex shrink-0 animate-marquee gap-16 pr-16" aria-hidden="true">
          {logos.map((logo) => (
            <div key={logo.id + "-dup"} className="flex items-center justify-center invert opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition-all">
              <img src={logo.image_url} alt={logo.name} className="h-7 w-auto" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}