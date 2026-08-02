"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Loader2, X } from "lucide-react";

export interface PhotoStackItem {
  src: string;
  name: string;
  speciality?: string;
  description?: string;
}

export interface InteractivePhotoStackProps {
  items: PhotoStackItem[];
  logoSrc?: string;
  className?: string;
}

const random = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

const generateScatteredPositions = (count: number) => {
  const positions: { x: number; y: number; r: number }[] = [];
  for (let i = 0; i < count; i++) {
    positions.push({
      x: random(-250, 250), // X range
      y: random(-120, 120), // Y range
      r: random(-15, 15),   // Rotation
    });
  }
  return positions;
};

export function InteractivePhotoStack({ items, logoSrc = "/logo.png", className }: InteractivePhotoStackProps) {
  const [isScattered, setIsScattered] = React.useState(true);
  const [scatteredPositions, setScatteredPositions] = React.useState(() => generateScatteredPositions(items.length));
  const [selectedMember, setSelectedMember] = React.useState<PhotoStackItem | null>(null);

  const handleUnite = () => {
    if (isScattered) setIsScattered(false);
  };

  const handleShuffle = () => {
    setScatteredPositions(generateScatteredPositions(items.length));
    setIsScattered(true);
  };

  const handleCardClick = (e: React.MouseEvent, item: PhotoStackItem) => {
    e.stopPropagation();
    if (isScattered) {
      setSelectedMember(item);
    }
  };

  const displayedItems = items.slice(0, 5);
  const numItems = displayedItems.length;

  return (
    <div className={cn("flex flex-col items-center justify-center gap-12", className)}>
      {/* Increased container height to fit larger cards */}
      <div className="relative h-[600px] w-full flex items-center justify-center">
        
        {/* Center Swirl Icon to Unite */}
        <AnimatePresence>
          {isScattered && (
            <motion.div 
              initial={{ opacity: 0, scale: 0 }} 
              animate={{ opacity: 1, scale: 1 }} 
              exit={{ opacity: 0, scale: 0 }}
              onClick={handleUnite}
              className="absolute z-[60] cursor-pointer flex h-16 w-16 items-center justify-center rounded-full bg-zinc-800 border-2 border-orange-500/40 shadow-lg backdrop-blur-sm transition-transform hover:scale-110"
            >
              <Loader2 className="h-8 w-8 text-orange-500 animate-spin" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Absolute Centered Card Stack Container */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-80" onClick={handleUnite}>
          {displayedItems.map((item, index) => {
            let stackPosition = index;
            
            return (
              <motion.div
                key={item.name}
                onClick={(e) => handleCardClick(e, item)}
                className="absolute inset-0 h-96 w-80 cursor-pointer rounded-xl bg-zinc-900 border border-white/10 p-2 shadow-2xl"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{
                  opacity: 1,
                  scale: isScattered ? 1 : 1 - stackPosition * 0.05,
                  x: isScattered ? scatteredPositions[index].x : 0,
                  y: isScattered ? scatteredPositions[index].y : stackPosition * 15,
                  rotate: isScattered ? scatteredPositions[index].r : 0,
                  zIndex: isScattered ? 10 : numItems - stackPosition,
                }}
                transition={{
                  type: "spring",
                  stiffness: 150,
                  damping: 20,
                }}
                whileHover={isScattered ? { scale: 1.05, zIndex: 100 } : {}}
              >
                <div className="flex h-full w-full flex-col items-center justify-start overflow-hidden rounded-lg">
                  {/* Increased image height to match new card size */}
                  <div className="h-80 w-full">
                    <img src={item.src} alt={item.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex h-16 flex-grow items-center justify-center">
                    <p className="font-serif text-2xl italic text-white">{item.name}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}

          {/* The Collective Logo Card */}
          <AnimatePresence>
            {!isScattered && (
              <motion.div
                onClick={handleShuffle}
                initial={{ opacity: 0, scale: 0.5, y: -50, rotate: 0 }}
                animate={{ opacity: 1, scale: 1, y: 0, rotate: 0, zIndex: 100 }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 15 }}
                className="absolute inset-0 flex h-96 w-80 cursor-pointer flex-col items-center justify-center rounded-xl bg-zinc-950 border border-orange-500/30 p-4 shadow-2xl"
              >
                <div className="relative h-40 w-40 mb-4">
                  <img src={logoSrc} alt="Out Doers Logo" className="h-full w-full rounded-full object-cover border-2 border-orange-500/50" />
                </div>
                <p className="font-serif text-3xl italic text-white">The Collective</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Pop-up Modal for Individual Member */}
      <AnimatePresence>
        {selectedMember && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMember(null)}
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
              <button 
                onClick={() => setSelectedMember(null)}
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/50 text-gray-400 hover:text-white hover:bg-black/80 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative h-64 w-full overflow-hidden">
                <img src={selectedMember.src} alt={selectedMember.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
              </div>

              <div className="p-6 -mt-12 relative z-10">
                <h3 className="text-2xl font-bold text-white">{selectedMember.name}</h3>
                {selectedMember.speciality && (
                  <p className="text-sm text-orange-400 font-medium mb-4">{selectedMember.speciality}</p>
                )}
                {selectedMember.description && (
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {selectedMember.description}
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}