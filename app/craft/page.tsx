"use client";

import DockMenu from "@/components/ui/dock-menu";
import Footer from "@/components/footer";
import TeamSection from "@/components/team-section";
import GenerativeArtGallery from "@/components/ui/generative-gallery";

export default function CraftPage() {
  return (
    <>
      <DockMenu />
      
      <main className="bg-zinc-950 pb-24">
        {/* The Generative Art Gallery */}
        <GenerativeArtGallery />
        
        {/* Reusing the Team Section from the home page */}
        <TeamSection />
      </main>

      <Footer />
    </>
  );
}