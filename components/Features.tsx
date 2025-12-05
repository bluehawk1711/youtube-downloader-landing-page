"use client";
import React from "react";
import { featuresData } from "@/data/data";
import { motion } from "motion/react";
import { AdBanner } from "./adsComponent/AdBanner";

export const Features = () => {
  return (
    <section className="py-24 bg-zinc-50 dark:bg-zinc-950 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-zinc-900 dark:text-white mb-4">
            Everything You Need for a Perfect Download
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Our app is packed with powerful features to make your video
            downloading experience seamless and efficient.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
          {featuresData.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative p-8 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-blue-500/50 transition-colors shadow-sm dark:shadow-none"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />

              <div className="relative z-10">
                <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center mb-4 text-blue-600 dark:text-blue-500 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Ad Space */}
        <div className="mt-20 flex justify-between items-center gap-8">
          <div className="hidden lg:block w-[160px]">
            <AdBanner size="vertical" className="h-full min-h-[400px]" />
          </div>
          <div className="flex-1 flex justify-center">
            {/* Maybe a horizontal ad here if needed, or just keep the vertical ones on sides */}
          </div>
          <div className="hidden lg:block w-[160px]">
            <AdBanner size="vertical" className="h-full min-h-[400px]" />
          </div>
        </div>
      </div>
    </section>
  );
};
