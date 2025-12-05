import React from "react";
import { cn } from "@/lib/utils";

interface AdBannerProps {
  className?: string;
  size?: "banner" | "rectangle" | "vertical";
}

export const AdBanner: React.FC<AdBannerProps> = ({
  className,
  size = "banner",
}) => {
  return (
    <div
      className={cn(
        "bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-xs text-zinc-400 uppercase tracking-widest",
        size === "banner" && "w-full h-24",
        size === "rectangle" && "w-[300px] h-[250px]",
        size === "vertical" && "w-[160px] h-[600px]",
        className
      )}
    >
      Ad Space ({size})
    </div>
  );
};
