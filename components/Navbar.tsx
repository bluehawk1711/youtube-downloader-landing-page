"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "./ui/button";
import { siteConfig } from "@/data/data";
import { Download } from "lucide-react";
import { ModeToggle } from "./mode-toggle";
import { motion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

export const Navbar = () => {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  // Transform values for shrinking effect
  // Height changes from 80px (h-20) to 64px (h-16)
  // Padding changes
  // Width is handled by CSS (75%)

  useEffect(() => {
    const unsubscribe = scrollY.on("change", (latest) => {
      setIsScrolled(latest > 50);
    });
    return () => unsubscribe();
  }, [scrollY]);

  return (
    <motion.nav
      className={cn(
        "fixed top-4 left-0 right-0 z-50 mx-auto max-w-[95%] w-full sm:w-[90%] md:w-[75%] rounded-full border transition-all duration-300 ease-in-out",
        isScrolled
          ? "bg-white/80 dark:bg-black/50 backdrop-blur-md border-zinc-200 dark:border-white/10 py-3 md:py-4 shadow-lg w-[95%] sm:w-[85%] md:w-[70%]"
          : "bg-transparent border-transparent py-3 md:py-4 "
      )}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div
            className={cn(
              "p-1.5 md:p-2 rounded-xl transition-colors",
              isScrolled
                ? "bg-blue-600 text-white"
                : "bg-white/10 text-blue-600 dark:text-blue-500"
            )}
          >
            <Download className="w-4 h-4 md:w-5 md:h-5" />
          </div>
          <span
            className={cn(
              "font-bold text-lg md:text-xl transition-colors",
              isScrolled
                ? "text-zinc-900 dark:text-white"
                : "text-zinc-900 dark:text-white"
            )}
          >
            {siteConfig.name}
          </span>
        </Link>

        <div className="flex items-center gap-2 md:gap-4">
          <ModeToggle />
          <Button
            asChild
            className={cn(
              "rounded-full transition-all",
              isScrolled
                ? "h-9 px-3 md:px-4 text-sm"
                : "h-9 md:h-10 px-3 md:px-6"
            )}
          >
            <Link
              href={siteConfig.downloadLink}
              className="flex items-center gap-2"
            >
              <span className="hidden sm:inline">Download Now</span>
              <Download className="w-4 h-4 sm:hidden" />
            </Link>
          </Button>
        </div>
      </div>
    </motion.nav>
  );
};
