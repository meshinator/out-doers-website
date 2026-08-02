"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ExpandableTabs } from "@/components/ui/expandable-tabs";
import { Home, Clapperboard, Users, Mail, X, Phone, MapPin, Send } from "lucide-react";
import Link from "next/link";
import { ContactCard } from "@/components/ui/contact-form"; 
import { supabase } from "@/lib/supabase";

export default function DockMenu() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [formStatus, setFormStatus] = useState("");
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [contactInfo, setContactInfo] = useState({ email: "Loading...", phone: "Loading...", address: "Loading..." });
  const router = useRouter();

  useEffect(() => {
    const fetchInfo = async () => {
      const { data } = await supabase.from("site_settings").select("*").eq("id", 1).single();
      if (data) {
        setContactInfo({
          email: data.email || "",
          phone: data.phone || "",
          address: data.address || ""
        });
      }
    };
    fetchInfo();
  }, []);

  const tabs = [
    { title: "Home", icon: Home },
    { title: "Our Craft", icon: Clapperboard },
    { type: "separator" as const },
    { title: "Team", icon: Users },
    { title: "Contact", icon: Mail },
  ];

  const handleChange = (index: number | null) => {
    if (index === null) return;
    if (index === 0) router.push("/");
    if (index === 1) router.push("/craft");
    if (index === 3) router.push("/#team");
    if (index === 4) setIsContactOpen(true);
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("Sending...");
    
    const { error } = await supabase.from("contact_messages").insert([contactForm]);

    if (error) {
      setFormStatus("Error sending message.");
      alert("Error: " + error.message);
    } else {
      setFormStatus("Message sent successfully!");
      setContactForm({ name: "", email: "", message: "" });
      setTimeout(() => {
        setIsContactOpen(false);
        setFormStatus("");
      }, 2000);
    }
  };

  return (
    <>
      {/* Unified Top Navigation Pill */}
      <div className="fixed top-4 left-0 right-0 w-full flex justify-center z-[100] pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-2 rounded-2xl border border-white/10 bg-zinc-900/80 backdrop-blur-xl p-1 shadow-lg">
          
          {/* Logo */}
          <img src="/logo.png" alt="Out Doers Logo" className="h-9 w-9 rounded-xl object-cover ml-1" />
          
          {/* Vertical Separator */}
          <div className="h-6 w-px bg-white/10 mx-1" />

          {/* Expandable Tabs */}
          <ExpandableTabs 
            tabs={tabs} 
            onChange={handleChange} 
            className="border-0 shadow-none bg-transparent"
            activeColor="text-orange-400"
          />
        </div>
      </div>

      {/* Contact Pop-up Modal */}
      <AnimatePresence>
        {isContactOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsContactOpen(false)}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[200] flex items-center justify-center p-4 cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl cursor-default"
            >
              <button 
                onClick={() => setIsContactOpen(false)}
                className="absolute -top-4 -right-4 z-30 p-2 rounded-full bg-zinc-800 border border-white/20 text-gray-300 hover:text-white hover:bg-zinc-700 transition-colors shadow-lg"
              >
                <X className="h-5 w-5" />
              </button>

              <ContactCard 
                title="Start Your Expedition" 
                description="Have a project in mind? Fill out the form, and our team will get back to you within 1 business day."
                className="bg-zinc-900 border-zinc-800 rounded-xl overflow-hidden"
                contactInfo={[
                  { icon: Mail, label: "Email Us", value: contactInfo.email },
                  { icon: Phone, label: "Call Us", value: contactInfo.phone },
                  { icon: MapPin, label: "Visit Us", value: contactInfo.address }
                ]}
              >
                <form className="w-full space-y-4" onSubmit={handleContactSubmit}>
                  <div>
                    <label className="text-sm text-gray-300 mb-1 block">Name</label>
                    <input 
                      type="text" 
                      placeholder="John Doe" 
                      className="w-full bg-zinc-800 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-orange-500/50 transition-colors" 
                      value={contactForm.name} 
                      onChange={(e) => setContactForm({...contactForm, name: e.target.value})} 
                      required 
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-300 mb-1 block">Email</label>
                    <input 
                      type="email" 
                      placeholder="john@example.com" 
                      className="w-full bg-zinc-800 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-orange-500/50 transition-colors" 
                      value={contactForm.email} 
                      onChange={(e) => setContactForm({...contactForm, email: e.target.value})} 
                      required 
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-300 mb-1 block">Message</label>
                    <textarea 
                      rows={3} 
                      placeholder="Tell us about your expedition..." 
                      className="w-full bg-zinc-800 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-orange-500/50 resize-none transition-colors" 
                      value={contactForm.message} 
                      onChange={(e) => setContactForm({...contactForm, message: e.target.value})} 
                      required
                    ></textarea>
                  </div>
                  <button 
                    type="submit" 
                    className="w-full bg-orange-500 text-white font-semibold rounded-lg px-4 py-3 hover:bg-orange-600 transition-colors flex items-center justify-center gap-2 disabled:opacity-50" 
                    disabled={!!formStatus}
                  >
                    {formStatus ? formStatus : <>Send Message <Send className="h-4 w-4" /></>}
                  </button>
                </form>
              </ContactCard>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}