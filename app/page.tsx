"use client";

import DockMenu from "@/components/ui/dock-menu";
import Footer from "@/components/footer";
import OutDoersHero from "@/components/ui/out-doers-hero";
import Testimonials from "@/components/testimonials";
import TeamSection from "@/components/team-section";
import ClientsSection from "@/components/clients-section";
import HomeCraftSection from "@/components/home-craft-section"; // <-- New dynamic import

export default function Home() {
  return (
    <>
      <DockMenu />

      <main className="bg-zinc-950 pb-24">
        <OutDoersHero />

        {/* Dynamic Craft Section (Fetches top 3 from Supabase) */}
        <HomeCraftSection />

        {/* Clients Logo Carousel */}
        <ClientsSection />

        <Testimonials />

        <TeamSection />
      </main>

      <Footer />
    </>
  );
}