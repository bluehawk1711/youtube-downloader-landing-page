"use client";
import React from "react";
import { stepsData, supportedPlatforms } from "@/data/data";
import { motion } from "motion/react";
import { AdBanner } from "./adsComponent/AdBanner";
import { Youtube, Instagram, Twitter, Music2 } from "lucide-react";

// Mapping string icons to components for platforms
const iconMap: Record<string, any> = {
  youtube: Youtube,
  instagram: Instagram,
  tiktok: Music2,
  twitter: Twitter,
};

export const Steps = () => {
  return (
    <section className="py-24 bg-white dark:bg-black relative">
      <div className="container mx-auto px-4">
        {/* Supported Platforms */}
        <div className="mb-24 text-center">
          <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-8">
            Supported Platforms
          </h3>
          <div className="flex justify-center gap-6 flex-wrap">
            {supportedPlatforms.map((platform, index) => {
              const Icon = iconMap[platform.icon] || Youtube;
              return (
                <div
                  key={index}
                  className="w-16 h-16 rounded-2xl bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-all cursor-pointer"
                >
                  <Icon className="w-8 h-8" />
                </div>
              );
            })}
          </div>
        </div>

        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-zinc-900 dark:text-white mb-4">
            How It Works in 3 Simple Steps
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400">
            Downloading your favorite content has never been easier. Just follow
            these steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stepsData.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative p-8 rounded-2xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 text-center"
            >
              <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-bold text-xl flex items-center justify-center mx-auto mb-6 shadow-[0_0_15px_rgba(37,99,235,0.3)] dark:shadow-[0_0_15px_rgba(37,99,235,0.5)]">
                {step.step}
              </div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-4">
                {step.title}
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 flex justify-center">
          <AdBanner size="banner" className="max-w-3xl" />
        </div>
      </div>
    </section>
  );
};
