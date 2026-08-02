"use client";

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { VideoPlayer } from "@/components/ui/video-player";
import { supabase } from "@/lib/supabase";

// Define the shape of our Supabase data (using snake_case)
interface CraftItem {
  id: string;
  title: string;
  description: string;
  image_src: string;
  video_url: string;
}

const VideoGallery = () => {
    const [items, setItems] = useState<CraftItem[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            const { data, error } = await supabase
                .from("craft_items")
                .select("*")
                .order("created_at", { ascending: false });

            if (error) {
                console.error("Error fetching craft items:", error);
            } else if (data) {
                setItems(data as CraftItem[]);
            }
            setLoading(false);
        };
        fetchData();
    }, []);

    return (
        <div className="relative w-full min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-8 md:p-16 overflow-hidden pt-32">
            <div className="relative z-10 flex flex-col items-center text-center mb-16">
                <motion.h1 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.8, ease: "easeInOut" }}
                    className="text-5xl md:text-6xl font-bold tracking-tighter mb-4 text-white"
                >
                    Our Creations
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.8, ease: "easeInOut" }}
                    className="text-lg text-gray-400 max-w-2xl"
                >
                    A curated selection of our finest work, where extreme sports meets cinematic storytelling.
                </motion.p>
            </div>

            {/* Loading State */}
            {loading && (
                <div className="text-orange-400 animate-pulse text-xl">
                    Loading creations...
                </div>
            )}

            {/* Video Grid */}
            {!loading && (
                <div className="relative z-10 w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {items.length > 0 ? (
                        items.map((item, index) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.3 }}
                                transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                            >
                                <VideoPlayer 
                                    thumbnailUrl={item.image_src}
                                    videoUrl={item.video_url}
                                    title={item.title}
                                    description={item.description}
                                    aspectRatio="16/9"
                                />
                            </motion.div>
                        ))
                    ) : (
                        <div className="col-span-full text-center text-gray-500 text-lg py-10">
                            No videos added yet. Go to <span className="text-orange-400 font-bold">/admin</span> to add some!
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default VideoGallery;