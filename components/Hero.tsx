"use client";
import React from "react";
import { motion } from "motion/react";
import { Button } from "./ui/button";
import { heroData, siteConfig } from "@/data/data";
import Image from "next/image";
import { CardContainer, CardBody, CardItem } from "./ui/3d-card";

export const Hero = () => {
  return (
    <div className="relative  w-full min-h-screen flex flex-col items-center justify-center overflow-hidden bg-white dark:bg-black pt-30">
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
            className="group relative bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6 py-8 md:py-10 text-lg shadow-[0_0_20px_rgba(37,99,235,0.3)] dark:shadow-[0_0_20px_rgba(37,99,235,0.5)] flex flex-col items-center justify-center gap-1 transition-all hover:scale-105 active:scale-95"
          >
            <div className="flex items-center gap-3">
              <span className="font-bold text-xl md:text-2xl">
                {heroData.ctaText}
              </span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-6 h-6 md:w-7 md:h-7 animate-bounce"
              >
                <path d="M7 10v12" />
                <path d="M15 10.5a3 3 0 1 1-6 0v-6a3 3 0 0 1 6 0l1.2 5.5" />
                <path d="M9 3a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2" />
                <path d="M12 2v7.5" />
                <path d="M7 10a7 7 0 1 0 10 0" />
              </svg>
            </div>
            <span className="text-blue-100 text-sm md:text-base font-medium opacity-90">
              Version: {siteConfig.version}
            </span>
            <div className="absolute inset-0 rounded-full ring-blue-400 ring-2 opacity-0 group-hover:opacity-100 group-hover:animate-pulse duration-1000 -z-10" />
          </Button>
        </motion.div>

        <CardContainer className="inter-var !max-w-6xl w-full p-0">
          <CardBody className="bg-gray-50 relative group/card dark:hover:shadow-2xl dark:hover:shadow-emerald-500/10 dark:bg-black dark:border-white/20 border-black/10 w-[80vw] h-auto min-h-[50vh] rounded-xl p-2 border overflow-hidden">
            <CardItem
              translateZ="50"
              className="text-xl font-bold text-neutral-600 dark:text-white"
            >
              App Screenshots
            </CardItem>

            <CardItem
              translateZ="10"
              className="w-full grid grid-cols-3 gap-4 mt-4"
            >
              {heroData.images.map((img, idx) => (
                <div
                  key={idx}
                  className={`relative overflow-hidden rounded-2xl ${
                    idx === 3
                      ? "col-span-1 row-span-2"
                      : idx === 1 || idx === 2
                      ? "col-span-1 row-span-1"
                      : idx === 0
                      ? "col-span-1"
                      : "col-span-1"
                  }`}
                >
                  <Image
                    width={800}
                    height={800}
                    alt="video downloader preview"
                    src={img}
                    className="object-cover w-full h-full hover:scale-105 transition-transform duration-500  border border-blue-300/30 rounded-2xl"
                  />
                </div>
              ))}
            </CardItem>
          </CardBody>
        </CardContainer>
      </div>
    </div>
  );
};
