"use client";
import React from "react";
import { stepsData, supportedPlatforms, supportedSites } from "@/data/data";
import { motion } from "motion/react";
import { AdBanner } from "./adsComponent/AdBanner";
import { Youtube, Instagram, Twitter, Music2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";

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
                  className="duration-300 hover:scale-125 w-16 h-16 rounded-2xl bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-all cursor-pointer"
                >
                  <Icon className="w-8 h-8" />
                </div>
              );
            })}
          </div>
          <div className="mt-8">
            <Button
              asChild
              variant="outline"
              className="rounded-full group hover:border-blue-600 hover:text-blue-600 dark:hover:border-blue-500 dark:hover:text-blue-500 transition-all dark:bg-transparent"
            >
              <Link href={supportedSites} className="flex items-center gap-2">
                Check All Supported Sites
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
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
              whileHover={{
                scale: 1.01,
                y: -10,
                transition: { delay: 0, duration: 0.2 },
              }}
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative p-8 rounded-2xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 text-center transition-all duration-300 hover:border-blue-500/70 hover:shadow-[0_0_25px_rgba(37,99,235,0.25)] dark:hover:shadow-[0_0_25px_rgba(37,99,235,0.3)] hover:-translate-y-1"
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
