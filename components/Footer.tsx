import React from "react";
import Link from "next/link";
import { footerData } from "@/data/data";

export const Footer = () => {
  return (
    <footer className="bg-zinc-100 dark:bg-black border-t border-zinc-200 dark:border-white/10 py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-zinc-600 dark:text-zinc-400 text-sm">
            {footerData.copyright}
          </div>

          <div className="flex gap-6">
            { footerData.links.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white text-sm transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
