"use client";
import React, { useEffect } from "react";
import { cn } from "@/lib/utils";

interface AdBannerProps {
  className?: string;
}

declare global {
  interface Window {
    adsbygoogle: any[];
  }
}

export const AdBanner: React.FC<AdBannerProps> = ({ className }) => {
  useEffect(() => {
    try {
      if (typeof window !== undefined) {
        (window as any).adsbygoogle = (window as any).adsbygoogle || [];
        (window as any).adsbygoogle.push({});
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  return (
    <div className={cn("my-4 text-center", className)}>
      {/* banner ads */}
      <ins
        className="adsbygoogle"
        style={{ display: "block", minWidth : 100}}
        data-ad-client="ca-pub-4597858955128032"
        data-ad-slot="6226461568"
        data-ad-format="auto"
        data-full-width-responsive="true"
      ></ins>
    </div>
  );
};
