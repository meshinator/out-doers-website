"use client";

import { useEffect, useState } from "react";
import { InteractivePhotoStack, PhotoStackItem } from "@/components/ui/photo-stack";
import { supabase } from "@/lib/supabase";

export default function TeamSection() {
  const [teamMembers, setTeamMembers] = useState<PhotoStackItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeam = async () => {
      const { data, error } = await supabase.from("team_members").select("*").order("created_at", { ascending: false });
      
      if (error) {
        console.error("Error fetching team:", error);
      } else if (data) {
        // Map database columns to the component's expected props
        const mapped = data.map((m: any) => ({
          name: m.name,
          src: m.src,
          speciality: m.role, 
          description: m.description
        }));
        setTeamMembers(mapped);
      }
      setLoading(false);
    };
    fetchTeam();
  }, []);

  return (
    <section id="team" className="relative w-full py-24 md:py-32 bg-zinc-950 overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500">
            The Collective
          </h2>
          <p className="max-w-xl mx-auto text-lg text-gray-400">
            A network of elite athletes and visual artists. Click the center to unite, or click an individual to learn more.
          </p>
        </div>

        {loading ? (
          <div className="text-center text-gray-400 animate-pulse py-20">Loading team members...</div>
        ) : teamMembers.length === 0 ? (
          <div className="text-center text-gray-500 py-20">No team members found. Add some in the admin panel!</div>
        ) : (
          <InteractivePhotoStack items={teamMembers} logoSrc="/logo.png" />
        )}
      </div>
    </section>
  );
}