"use client";
import React from "react";
import { motion } from "motion/react";
import { Button } from "./ui/button";
import { heroData, siteConfig } from "@/data/data";
import Image from "next/image";
import { CardContainer, CardBody, CardItem } from "./ui/3d-card";

export const Hero = () => {
  return (
    <div className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden bg-white dark:bg-black pt-20">
      {/* Background Gradients */}
      <div className="absolute inset-0 w-full h-full bg-white dark:bg-black [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
      <div className="absolute top-0 left-0 w-full h-full opacity-30">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-400 dark:bg-blue-600 blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-400 dark:bg-purple-600 blur-[120px] animate-pulse" />
      </div>

      <div className="relative z-10 container mx-auto px-4 flex flex-col items-center text-center gap-8">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-zinc-900 to-zinc-500 dark:from-neutral-50 dark:to-neutral-400 max-w-4xl"
        >
          {heroData.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl"
        >
          {heroData.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Button
            onClick={() => window.open(siteConfig.downloadLink)}
            size="lg"
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-8 py-7 text-lg shadow-[0_0_20px_rgba(37,99,235,0.3)] dark:shadow-[0_0_20px_rgba(37,99,235,0.5)] flex flex-col   "
          >
            <span>
              {heroData.ctaText}
            </span>
            <span className="text-muted text-sm block">
             Version : {siteConfig.version}
            </span>
          </Button>
        </motion.div>

        <CardContainer className="inter-var !max-w-6xl w-full">
          <CardBody className="bg-gray-50 relative group/card dark:hover:shadow-2xl dark:hover:shadow-emerald-500/10 dark:bg-black dark:border-white/20 border-black/10 w-[80vw] h-[80vh] rounded-xl p-6 border overflow-hidden">
            <CardItem
              translateZ="50"
              className="text-xl font-bold text-neutral-600 dark:text-white"
            >
              App Screenshot
            </CardItem>

            <CardItem translateZ="10" className="w-full h-[70vh] mt-4">
              {/* Placeholder for the app screenshot */}
              <div className="flex items-center justify-center text-zinc-600 aspect-video w-full object-cover rounded-xl group-hover/card:shadow-xl bg-zinc-100 dark:bg-zinc-900">
                <span className="text-zinc-500 text-lg">
                  App Screenshot Placeholder
                </span>
              </div>
            </CardItem>
          </CardBody>
        </CardContainer>
      </div>
    </div>
  );
};
