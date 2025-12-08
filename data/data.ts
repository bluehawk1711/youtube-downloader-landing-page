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
  downloadLink:
    "https://github.com/gourav-1711/4k-video-downloader/releases/download/First/4k-video-downloader.Setup.1.0.0.exe",
  version: "1.0.1",
};

export const heroData = {
  title: "The Ultimate Video Downloader for Your Desktop",
  subtitle:
    "Download videos from your favorite platforms in HD, 4K, and any format you need. Fast, simple, and watermark-free.",
  ctaText: "Download for Windows",
  image: "/hero-mockup.png",
};

export const featuresData = [
  {
    title: "Sleek & Intuitive Interface",
    description: "A Modern, easy to navigate design that gets the job done.",
    icon: Layers,
  },
  {
    title: "Choose Your Format & Quality",
    description: "Select from MP4, MP3, and more in resolutions up to 4K.",
    icon: Settings,
  },
  {
    title: "Download Entire Playlists In One Click",
    description: "Save time by downloading multiple videos at once.",
    icon: ListVideo,
  },
  {
    title: "Super Fast Downloads",
    description: "Optimized for speed, so you spend less time waiting.",
    icon: Zap,
  },
  {
    title: "Multiple Formats Availible",
    description: "Convert videos to MP4, MP3 and more.",
    icon: FileVideo,
  },
  {
    title: "Playlist & Channel Support",
    description: "Grab entire playlists or channels with a single click.",
    icon: ListVideo,
  },
  {
    title: "No Watermarks",
    description: "Get clean, original high quality videos every time.",
    icon: Shield,
  },
  {
    title: "Ready for Offline",
    description: "Save videos to your device for viewing anywhere, anytime.",
    icon: Monitor,
  },
  {
    title: "FHD & 4K Support",
    description: "Download in the highest quality available, up to 4K.",
    icon: Video,
  },
];

import { ListVideo } from "lucide-react";

export const supportedPlatforms = [
  { name: "YouTube", icon: "youtube" },
  { name: "Instagram", icon: "instagram" },
  { name: "TikTok", icon: "tiktok" },
  { name: "Twitter", icon: "twitter" },
];

export const supportedSites =
  "https://ytdl-org.github.io/youtube-dl/supportedsites.html";

export const stepsData = [
  {
    step: 1,
    title: "Copy & Paste URL",
    description:
      "Find the video or playlist you want to download and copy its link from the browser.",
  },
  {
    step: 2,
    title: "Choose Format",
    description:
      "Paste the link into our app and select your desired video or playlist quality and format (MP4, MP3, etc.).",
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
      "Yes, This App Is Completely free and ad free to use and has no limit ",
  },
  {
    question: "Is it safe to download and install this application?",
    answer:
      "Absolutely Yes. This App doesnt Collect any data or send malware or virus.",
  },
  {
    question: "What operating systems are supported?",
    answer: "Currently, we support Windows 10 and 11.",
  },
];

export const footerData = {
  copyright: "©2025 4k Video Downloader. All rights reserved.",
  links: [{
    label : "Home",
    href : "/"
  }],
};
