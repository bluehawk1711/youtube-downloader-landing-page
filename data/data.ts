import {
  Download,
  Zap,
  Layers,
  Monitor,
  Shield,
  Video,
  Music,
  FileVideo,
  Settings,
  HelpCircle,
} from "lucide-react";

export const siteConfig = {
  name: "VideoDownloader",
  description: "The Ultimate Video Downloader for Your Desktop",
  downloadLink: "#", // Static link for now
};

export const heroData = {
  title: "The Ultimate Video Downloader for Your Desktop",
  subtitle:
    "Download videos from your favorite platforms in HD, 4K, and any format you need. Fast, simple, and watermark-free.",
  ctaText: "Download for Windows",
  image: "/hero-mockup.png", // Placeholder, we might need to generate or use a generic one
};

export const featuresData = [
  {
    title: "Sleek & Intuitive Interface",
    description: "A modern, easy-to-navigate design that gets the job done.",
    icon: Layers,
  },
  {
    title: "Choose Your Format & Quality",
    description: "Select from MP4, MP3, and more in resolutions up to 4K.",
    icon: Settings,
  },
  {
    title: "Download Entire Playlists",
    description: "Save time by downloading multiple videos at once.",
    icon: ListVideo,
  },
  {
    title: "Blazing-Fast Downloads",
    description: "Optimized for speed, so you spend less time waiting.",
    icon: Zap,
  },
  {
    title: "Multiple Formats",
    description: "Convert videos to MP4, MP3, AVI, and more.",
    icon: FileVideo,
  },
  {
    title: "Playlist & Channel Support",
    description: "Grab entire playlists or channels with a single click.",
    icon: ListVideo,
  },
  {
    title: "No Watermarks",
    description: "Get clean, original quality videos every time.",
    icon: Shield,
  },
  {
    title: "Ready for Offline",
    description: "Save videos to your device for viewing anywhere, anytime.",
    icon: Monitor,
  },
  {
    title: "HD & 4K Support",
    description: "Download in the highest quality available, up to 8K.",
    icon: Video,
  },
];

// Helper for icon since we can't directly use the component in the array if we want to map cleanly in some contexts,
// but for this simple app, passing the component is fine.
import { ListVideo } from "lucide-react";

export const supportedPlatforms = [
  { name: "YouTube", icon: "youtube" },
  { name: "Instagram", icon: "instagram" },
  { name: "TikTok", icon: "tiktok" },
  { name: "Twitter", icon: "twitter" },
];

export const stepsData = [
  {
    step: 1,
    title: "Copy & Paste URL",
    description:
      "Find the video you want to download and copy its link from the browser.",
  },
  {
    step: 2,
    title: "Choose Format",
    description:
      "Paste the link into our app and select your desired video quality and format (MP4, MP3, etc.).",
  },
  {
    step: 3,
    title: "Click Download",
    description:
      "Hit the download button and the video will be saved to your computer in seconds.",
  },
];

export const faqData = [
  {
    question: "Is this app free to use?",
    answer:
      "Yes, the basic version of our Video Downloader is completely free. We also offer a premium version with advanced features like batch downloads and higher quality options.",
  },
  {
    question: "Is it safe to download and install this application?",
    answer:
      "Absolutely. Our application is verified and free from malware or adware. We prioritize user security and privacy.",
  },
  {
    question: "What operating systems are supported?",
    answer:
      "Currently, we support Windows 10 and 11. A macOS version is in development and will be released soon.",
  },
];

export const footerData = {
  copyright: "© 2024 VideoDownloader. All rights reserved.",
  links: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Contact", href: "#" },
  ],
};
