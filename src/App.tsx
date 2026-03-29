/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import emailjs from "@emailjs/browser";
import { 
  Video, 
  Film, 
  Zap, 
  Monitor, 
  Play, 
  Mail, 
  Instagram, 
  Linkedin, 
  ExternalLink, 
  Menu, 
  X, 
  ChevronRight, 
  ChevronDown, 
  Award, 
  Briefcase, 
  User, 
  Layers, 
  Phone, 
  Send, 
  CheckCircle2, 
  AlertCircle,
  Scissors,
  Music,
  Clapperboard
} from "lucide-react";

// --- Types ---

interface Project {
  id: number;
  title: string;
  category: string;
  thumbnail: string;
  videoUrl: string;
  aspectRatio?: "9/16" | "16/9";
}

interface Experience {
  id: number;
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  aboutTitle: string;
  description: string;
}

// --- Data ---

const PROJECTS: Project[] = [
  // UGC Ads
  { id: 1, title: "UGC Ad Campaign 1", category: "UGC Ads", thumbnail: "https://images.pexels.com/photos/3585088/pexels-photo-3585088.jpeg?auto=compress&cs=tinysrgb&w=400", videoUrl: "https://player.vimeo.com/external/494252666.sd.mp4?s=72ad57a58265679fa431c3621991281ad2190571&profile_id=165&oauth2_token_id=57447761" },
  { id: 2, title: "UGC Ad Campaign 2", category: "UGC Ads", thumbnail: "https://images.pexels.com/photos/3585089/pexels-photo-3585089.jpeg?auto=compress&cs=tinysrgb&w=400", videoUrl: "https://player.vimeo.com/external/494252666.sd.mp4?s=72ad57a58265679fa431c3621991281ad2190571&profile_id=165&oauth2_token_id=57447761" },
  { id: 3, title: "UGC Ad Campaign 3", category: "UGC Ads", thumbnail: "https://images.pexels.com/photos/3585090/pexels-photo-3585090.jpeg?auto=compress&cs=tinysrgb&w=400", videoUrl: "https://player.vimeo.com/external/494252666.sd.mp4?s=72ad57a58265679fa431c3621991281ad2190571&profile_id=165&oauth2_token_id=57447761" },
  { id: 4, title: "UGC Ad Campaign 4", category: "UGC Ads", thumbnail: "https://images.pexels.com/photos/3585091/pexels-photo-3585091.jpeg?auto=compress&cs=tinysrgb&w=400", videoUrl: "https://player.vimeo.com/external/494252666.sd.mp4?s=72ad57a58265679fa431c3621991281ad2190571&profile_id=165&oauth2_token_id=57447761" },
  { id: 5, title: "UGC Ad Campaign 5", category: "UGC Ads", thumbnail: "https://images.pexels.com/photos/3585092/pexels-photo-3585092.jpeg?auto=compress&cs=tinysrgb&w=400", videoUrl: "https://player.vimeo.com/external/494252666.sd.mp4?s=72ad57a58265679fa431c3621991281ad2190571&profile_id=165&oauth2_token_id=57447761" },
  
  // AI Ads
  { id: 6, title: "AI Cinematic Sequence", category: "AI Ads", thumbnail: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=400", videoUrl: "https://pub-74c2f76516df4dc380b570fd138f8858.r2.dev/Sequence%2002_6_1.mp4" },
  { id: 7, title: "AI Product Showcase 2", category: "AI Ads", thumbnail: "https://images.pexels.com/photos/8386441/pexels-photo-8386441.jpeg?auto=compress&cs=tinysrgb&w=400", videoUrl: "https://player.vimeo.com/external/459389137.sd.mp4?s=9644591d3060a614bf78d05c695832769ba49c3b&profile_id=165&oauth2_token_id=57447761" },
  { id: 8, title: "AI Product Showcase 3", category: "AI Ads", thumbnail: "https://images.pexels.com/photos/8386442/pexels-photo-8386442.jpeg?auto=compress&cs=tinysrgb&w=400", videoUrl: "https://player.vimeo.com/external/459389137.sd.mp4?s=9644591d3060a614bf78d05c695832769ba49c3b&profile_id=165&oauth2_token_id=57447761" },
  { id: 9, title: "AI Product Showcase 4", category: "AI Ads", thumbnail: "https://images.pexels.com/photos/8386443/pexels-photo-8386443.jpeg?auto=compress&cs=tinysrgb&w=400", videoUrl: "https://player.vimeo.com/external/459389137.sd.mp4?s=9644591d3060a614bf78d05c695832769ba49c3b&profile_id=165&oauth2_token_id=57447761" },
  { id: 10, title: "AI Product Showcase 5", category: "AI Ads", thumbnail: "https://images.pexels.com/photos/8386444/pexels-photo-8386444.jpeg?auto=compress&cs=tinysrgb&w=400", videoUrl: "https://player.vimeo.com/external/459389137.sd.mp4?s=9644591d3060a614bf78d05c695832769ba49c3b&profile_id=165&oauth2_token_id=57447761" },

  // Long-form
  { id: 11, title: "Documentary Short 1", category: "Long-form", thumbnail: "https://images.pexels.com/photos/3062541/pexels-photo-3062541.jpeg?auto=compress&cs=tinysrgb&w=400", videoUrl: "https://player.vimeo.com/external/371433846.sd.mp4?s=231da737788348a170ee6111ae23f7499dcc321c&profile_id=165&oauth2_token_id=57447761" },
  { id: 12, title: "Documentary Short 2", category: "Long-form", thumbnail: "https://images.pexels.com/photos/3062542/pexels-photo-3062542.jpeg?auto=compress&cs=tinysrgb&w=400", videoUrl: "https://player.vimeo.com/external/371433846.sd.mp4?s=231da737788348a170ee6111ae23f7499dcc321c&profile_id=165&oauth2_token_id=57447761" },
  { id: 13, title: "Documentary Short 3", category: "Long-form", thumbnail: "https://images.pexels.com/photos/3062543/pexels-photo-3062543.jpeg?auto=compress&cs=tinysrgb&w=400", videoUrl: "https://player.vimeo.com/external/371433846.sd.mp4?s=231da737788348a170ee6111ae23f7499dcc321c&profile_id=165&oauth2_token_id=57447761" },
  { id: 14, title: "Documentary Short 4", category: "Long-form", thumbnail: "https://images.pexels.com/photos/3062544/pexels-photo-3062544.jpeg?auto=compress&cs=tinysrgb&w=400", videoUrl: "https://player.vimeo.com/external/371433846.sd.mp4?s=231da737788348a170ee6111ae23f7499dcc321c&profile_id=165&oauth2_token_id=57447761" },
  { id: 15, title: "Documentary Short 5", category: "Long-form", thumbnail: "https://images.pexels.com/photos/3062545/pexels-photo-3062545.jpeg?auto=compress&cs=tinysrgb&w=400", videoUrl: "https://player.vimeo.com/external/371433846.sd.mp4?s=231da737788348a170ee6111ae23f7499dcc321c&profile_id=165&oauth2_token_id=57447761" },

  // Motion Graphics
  { id: 16, title: "Dynamic Motion Graphics 1", category: "Motion Graphics", thumbnail: "https://images.pexels.com/photos/257700/pexels-photo-257700.jpeg?auto=compress&cs=tinysrgb&w=400", videoUrl: "https://player.vimeo.com/external/434045526.sd.mp4?s=c27db30709f0561e5e73b2c9973549f64b3e093f&profile_id=165&oauth2_token_id=57447761" },
  { id: 17, title: "Dynamic Motion Graphics 2", category: "Motion Graphics", thumbnail: "https://images.pexels.com/photos/257701/pexels-photo-257701.jpeg?auto=compress&cs=tinysrgb&w=400", videoUrl: "https://player.vimeo.com/external/434045526.sd.mp4?s=c27db30709f0561e5e73b2c9973549f64b3e093f&profile_id=165&oauth2_token_id=57447761" },
  { id: 18, title: "Dynamic Motion Graphics 3", category: "Motion Graphics", thumbnail: "https://images.pexels.com/photos/257702/pexels-photo-257702.jpeg?auto=compress&cs=tinysrgb&w=400", videoUrl: "https://player.vimeo.com/external/434045526.sd.mp4?s=c27db30709f0561e5e73b2c9973549f64b3e093f&profile_id=165&oauth2_token_id=57447761" },
  { id: 19, title: "Dynamic Motion Graphics 4", category: "Motion Graphics", thumbnail: "https://images.pexels.com/photos/257703/pexels-photo-257703.jpeg?auto=compress&cs=tinysrgb&w=400", videoUrl: "https://player.vimeo.com/external/434045526.sd.mp4?s=c27db30709f0561e5e73b2c9973549f64b3e093f&profile_id=165&oauth2_token_id=57447761" },
  { id: 20, title: "Dynamic Motion Graphics 5", category: "Motion Graphics", thumbnail: "https://images.pexels.com/photos/257704/pexels-photo-257704.jpeg?auto=compress&cs=tinysrgb&w=400", videoUrl: "https://player.vimeo.com/external/434045526.sd.mp4?s=c27db30709f0561e5e73b2c9973549f64b3e093f&profile_id=165&oauth2_token_id=57447761" },

  // Logo Animation
  { id: 21, title: "AI Interface Logo Animation", category: "Logo Animation", thumbnail: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=400", videoUrl: "https://pub-74c2f76516df4dc380b570fd138f8858.r2.dev/prompt-message-interface-of-artificial-intelligenc-2026-01-28-04-41-08-utc.mov", aspectRatio: "16/9" },
  { id: 22, title: "Brand Logo Animation 2", category: "Logo Animation", thumbnail: "https://images.pexels.com/photos/4050313/pexels-photo-4050313.jpeg?auto=compress&cs=tinysrgb&w=400", videoUrl: "https://player.vimeo.com/external/517090025.sd.mp4?s=f0962372580c86715f333303698d2f098555294b&profile_id=165&oauth2_token_id=57447761" },
  { id: 23, title: "Brand Logo Animation 3", category: "Logo Animation", thumbnail: "https://images.pexels.com/photos/4050314/pexels-photo-4050314.jpeg?auto=compress&cs=tinysrgb&w=400", videoUrl: "https://player.vimeo.com/external/517090025.sd.mp4?s=f0962372580c86715f333303698d2f098555294b&profile_id=165&oauth2_token_id=57447761" },
  { id: 24, title: "Brand Logo Animation 4", category: "Logo Animation", thumbnail: "https://images.pexels.com/photos/4050315/pexels-photo-4050315.jpeg?auto=compress&cs=tinysrgb&w=400", videoUrl: "https://player.vimeo.com/external/517090025.sd.mp4?s=f0962372580c86715f333303698d2f098555294b&profile_id=165&oauth2_token_id=57447761" },
  { id: 25, title: "Brand Logo Animation 5", category: "Logo Animation", thumbnail: "https://images.pexels.com/photos/4050316/pexels-photo-4050316.jpeg?auto=compress&cs=tinysrgb&w=400", videoUrl: "https://player.vimeo.com/external/517090025.sd.mp4?s=f0962372580c86715f333303698d2f098555294b&profile_id=165&oauth2_token_id=57447761" },

  // SaaS Explainers
  { id: 26, title: "SaaS Platform Explainer 1", category: "SaaS Explainers", thumbnail: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=400", videoUrl: "https://player.vimeo.com/external/403737155.sd.mp4?s=74b9217a29c77d38378c0955d9fb9d1f607266d2&profile_id=165&oauth2_token_id=57447761" },
  { id: 27, title: "SaaS Platform Explainer 2", category: "SaaS Explainers", thumbnail: "https://images.pexels.com/photos/3183151/pexels-photo-3183151.jpeg?auto=compress&cs=tinysrgb&w=400", videoUrl: "https://player.vimeo.com/external/403737155.sd.mp4?s=74b9217a29c77d38378c0955d9fb9d1f607266d2&profile_id=165&oauth2_token_id=57447761" },
  { id: 28, title: "SaaS Platform Explainer 3", category: "SaaS Explainers", thumbnail: "https://images.pexels.com/photos/3183152/pexels-photo-3183152.jpeg?auto=compress&cs=tinysrgb&w=400", videoUrl: "https://player.vimeo.com/external/403737155.sd.mp4?s=74b9217a29c77d38378c0955d9fb9d1f607266d2&profile_id=165&oauth2_token_id=57447761" },
  { id: 29, title: "SaaS Platform Explainer 4", category: "SaaS Explainers", thumbnail: "https://images.pexels.com/photos/3183153/pexels-photo-3183153.jpeg?auto=compress&cs=tinysrgb&w=400", videoUrl: "https://player.vimeo.com/external/403737155.sd.mp4?s=74b9217a29c77d38378c0955d9fb9d1f607266d2&profile_id=165&oauth2_token_id=57447761" },
  { id: 30, title: "SaaS Platform Explainer 5", category: "SaaS Explainers", thumbnail: "https://images.pexels.com/photos/3183154/pexels-photo-3183154.jpeg?auto=compress&cs=tinysrgb&w=400", videoUrl: "https://player.vimeo.com/external/403737155.sd.mp4?s=74b9217a29c77d38378c0955d9fb9d1f607266d2&profile_id=165&oauth2_token_id=57447761" },
];

const EXPERIENCES: Experience[] = [
  {
    id: 2,
    role: "Video Editing Intern",
    company: "ZIGIWI DIGITAL MARKETING",
    location: "JUNAGADH, GUJARAT",
    period: "MAR 2023 - APR 2023",
    type: "INTERNSHIP",
    aboutTitle: "About Internship",
    description: "I started my journey at Zigiwigi Digital Marketing as a video editing intern. During this time, I learned how to edit marketing video and social media videos, understand client needs, and manage projects from start to finish.",
  },
  {
    id: 1,
    role: "Video Editor",
    company: "ZIGIWI DIGITAL MARKETING",
    location: "JUNAGADH, GUJARAT",
    period: "APR 2023 - PRESENT",
    type: "FULL TIME",
    aboutTitle: "About Company",
    description: "Zigiwigi Digital Marketing is a digital agency based in Junagadh, Gujarat. I work here as a full-time video editor, creating marketing videos, ad campaigns video, and social media content for clients. My main goal is to make every video look creative, clean, and ready to perform online.",
  },
  {
    id: 3,
    role: "Freelance Video Editor",
    company: "SELF EMPLOYED",
    location: "REMOTE",
    period: "FEB 2024 - PRESENT",
    type: "FREELANCE",
    aboutTitle: "About My Work",
    description: "Along with my full-time job, I also work as a freelance video editor. I edit YouTube videos, reels, and promotional content for creators, startups, and small businesses. I enjoy giving each project a unique touch that fits the client's style and story.",
  },
];

const CATEGORIES = ["UGC Ads", "AI Ads", "Long-form", "Motion Graphics", "Logo Animation", "SaaS Explainers"];

// --- Icons ---
const XIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
  </svg>
);

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

// --- Hooks ---
const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return isMobile;
};

// --- Components ---

const Background = React.memo(() => {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden pointer-events-none bg-[#050505] will-change-transform">
      {/* Static Mesh Gradient / Aurora Effect - Mimics the animated version but static */}
      <div 
        className="absolute inset-0 opacity-[0.12]"
        style={{
          background: `
            radial-gradient(circle at 20% 20%, #a3e635 0%, transparent 35%),
            radial-gradient(circle at 80% 30%, #3b82f6 0%, transparent 35%),
            radial-gradient(circle at 50% 80%, #a3e635 0%, transparent 35%),
            radial-gradient(circle at 10% 90%, #3b82f6 0%, transparent 25%)
          `,
          transform: 'translateZ(0)',
          filter: 'blur(60px)'
        }}
      />

      {/* Static Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.08]" 
        style={{ 
          backgroundImage: `
            linear-gradient(to right, #ffffff10 1px, transparent 1px),
            linear-gradient(to bottom, #ffffff10 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }} 
      />

      {/* Static Subtle Dots */}
      <div 
        className="absolute inset-0 opacity-[0.1]" 
        style={{ 
          backgroundImage: `radial-gradient(#ffffff15 1px, transparent 1px)`,
          backgroundSize: '30px 30px'
        }} 
      />

      {/* Static Noise Texture Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Vignette effect for depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]" />
    </div>
  );
});

const Preloader = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 100);
          return 100;
        }
        return prev + Math.random() * 40;
      });
    }, 80);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center p-6"
    >
      <div className="max-w-md w-full">
        <div className="flex justify-between items-end mb-4">
          <div className="space-y-1">
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-lime-400 font-black tracking-[0.2em] text-xs uppercase"
            >
              System Status: Rendering
            </motion.p>
            <h2 className="text-2xl font-black text-white tracking-tighter">VIDEO EXPORTING... HOLD ON</h2>
          </div>
          <span className="text-white/40 font-mono text-sm">{Math.round(progress)}%</span>
        </div>
        
        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/10">
          <motion.div 
            className="h-full bg-lime-400"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "easeOut" }}
          />
        </div>
        
        <div className="mt-8 grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <p className="text-[10px] text-white/20 uppercase font-bold tracking-widest">Format</p>
            <p className="text-xs text-white/60 font-medium">4K CINEMATIC PRORES</p>
          </div>
          <div className="space-y-1 text-right">
            <p className="text-[10px] text-white/20 uppercase font-bold tracking-widest">Destination</p>
            <p className="text-xs text-white/60 font-medium">ALISH_PORTFOLIO_V2</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const VideoPlayer = ({ project }: { project: Project }) => {
  const isMobile = useIsMobile();
  const [isPlaying, setIsPlaying] = useState(false);
  const [aspectRatio, setAspectRatio] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        setIsLoading(true);
        videoRef.current.play().catch(() => setIsLoading(false));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleMetadata = () => {
    if (videoRef.current) {
      const { videoWidth, videoHeight } = videoRef.current;
      if (videoWidth > videoHeight) {
        setAspectRatio(16 / 9);
      } else {
        setAspectRatio(9 / 16);
      }
    }
  };

  const handlePlaying = () => {
    setIsLoading(false);
  };

  const handleWaiting = () => {
    setIsLoading(true);
  };

  // Determine initial aspect ratio
  const initialAspectRatio = project.aspectRatio === "16/9" ? "16/9" : "9/16";

  return (
    <div
      className={`group relative w-full bg-white/5 rounded-2xl overflow-hidden border border-white/10 cursor-pointer`}
      style={{ aspectRatio: aspectRatio ? `${aspectRatio}` : initialAspectRatio }}
      onClick={togglePlay}
    >
      <video
        ref={videoRef}
        src={project.videoUrl}
        poster={project.thumbnail}
        onLoadedMetadata={handleMetadata}
        onPlaying={handlePlaying}
        onWaiting={handleWaiting}
        onLoadStart={() => setIsLoading(true)}
        onCanPlay={() => setIsLoading(false)}
        className="w-full h-full object-cover block"
        playsInline
        preload={isMobile ? "none" : "metadata"}
        controlsList="nodownload"
        onContextMenu={(e) => e.preventDefault()}
        onEnded={() => setIsPlaying(false)}
      />
      
      <AnimatePresence>
        {!isPlaying && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={`absolute inset-0 bg-black/40 flex items-center justify-center`}
          >
            <div className="w-14 h-14 md:w-20 md:h-20 bg-lime-400 rounded-full flex items-center justify-center text-black shadow-[0_0_30px_rgba(163,230,53,0.3)] group-hover:scale-110 transition-transform duration-500">
              <Play className="w-6 h-6 md:w-8 md:h-8 fill-current ml-1" />
            </div>
          </motion.div>
        )}
        {isLoading && isPlaying && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={`absolute inset-0 bg-black/20 ${!isMobile ? 'backdrop-blur-[1px]' : ''} flex items-center justify-center`}
          >
            <div className="w-10 h-10 border-2 border-lime-400/20 border-t-lime-400 rounded-full animate-spin" />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      
      <div className="absolute bottom-0 left-0 w-full p-4 md:p-6 translate-y-2 group-hover:translate-y-0 transition-all duration-300 pointer-events-none">
        <span className="text-[10px] font-black tracking-widest text-lime-400 uppercase mb-1 block">{project.category}</span>
        <h3 className="text-lg md:text-xl font-bold text-white leading-tight">{project.title}</h3>
      </div>
    </div>
  );
};

const Navbar = () => {
  const isMobile = useIsMobile();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Work", href: "#work" },
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? `bg-black/95 py-3 md:py-4 border-b border-white/10` : "bg-transparent py-4 md:py-6"}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex justify-between items-center">
        <a href="#" className="text-lg md:text-xl font-bold tracking-tighter text-white flex items-center gap-2">
          <div className="w-7 h-7 md:w-8 md:h-8 bg-lime-400 rounded-full flex items-center justify-center">
            <Video className="w-3.5 h-3.5 md:w-4 h-4 text-black" />
          </div>
          ALISH KANERIYA
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium text-white/70 hover:text-lime-400 transition-all hover:drop-shadow-[0_0_8px_rgba(163,230,53,0.5)]"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            className="px-5 py-2 bg-white text-black text-sm font-bold rounded-full hover:bg-lime-400 hover:text-white transition-all"
          >
            LET'S TALK
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`absolute top-full left-0 w-full bg-black/98 ${!isMobile ? 'backdrop-blur-xl' : ''} border-b border-white/10 py-10 px-6 flex flex-col gap-8 md:hidden shadow-2xl will-change-transform`}
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-3xl font-black tracking-tighter text-white hover:text-lime-400 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact" 
              onClick={() => setIsOpen(false)}
              className="w-full py-4 bg-lime-400 text-black text-center font-black rounded-xl tracking-tighter"
            >
              LET'S TALK
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-transparent">
      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="will-change-transform"
        >
          <span className="inline-block px-4 py-1.5 bg-white/10 border border-white/20 rounded-full text-xs font-bold tracking-widest text-lime-400 mb-6 uppercase">
            Video Editor & Motion Designer
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-8xl font-black tracking-tighter text-white mb-8 leading-[0.9] group cursor-default">
            CRAFTING <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-lime-300 relative">
              CINEMATIC
              <span className="absolute inset-0 text-lime-400/30 blur-[2px] translate-x-[2px] translate-y-[1px] opacity-0 group-hover:opacity-100 transition-opacity">CINEMATIC</span>
              <span className="absolute inset-0 text-blue-400/30 blur-[2px] -translate-x-[2px] -translate-y-[1px] opacity-0 group-hover:opacity-100 transition-opacity">CINEMATIC</span>
            </span><br />
            STORIES THAT STICK.
          </h1>
          <p className="max-w-2xl mx-auto text-base md:text-xl text-white/60 mb-10 md:mb-12 font-medium px-4 md:px-0">
            Helping brands and creators stand out with high-quality video editing, motion graphics, and visual storytelling. Founder of Vismate.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#work" 
              className="group px-8 py-4 bg-lime-400 text-black font-black rounded-full hover:bg-white transition-all flex items-center gap-2"
            >
              VIEW MY WORK
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#contact" 
              className="px-8 py-4 bg-white/5 border border-white/10 text-white font-black rounded-full hover:bg-white/10 transition-all"
            >
              LET'S COLLABORATE
            </a>
          </div>
        </motion.div>
      </div>

      {/* Floating Icons Decor */}
      <motion.div 
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 right-[10%] hidden lg:block opacity-20 will-change-transform"
      >
        <Film className="w-16 h-16 text-white" />
      </motion.div>
      <motion.div 
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/3 left-[10%] hidden lg:block opacity-20 will-change-transform"
      >
        <Zap className="w-16 h-16 text-white" />
      </motion.div>
    </section>
  );
};

const Work = () => {
  const isMobile = useIsMobile();
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0]);

  const filteredProjects = PROJECTS.filter(p => p.category === activeCategory);

  return (
    <section id="work" className="py-20 md:py-32 relative bg-white/[0.01] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-8">
          <div>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white mb-4">SELECTED WORK</h2>
            <p className="text-white/50 max-w-md text-sm md:text-base">A collection of projects ranging from high-energy ads to cinematic long-form content.</p>
          </div>
          
          <div className="flex flex-wrap gap-2 md:gap-3">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-[10px] md:text-xs font-bold transition-all border whitespace-nowrap will-change-transform ${!isMobile ? 'backdrop-blur-sm' : ''} ${
                  activeCategory === cat 
                    ? "bg-lime-400 text-black border-lime-400 shadow-[0_0_20px_rgba(163,230,53,0.4)] scale-105" 
                    : "bg-white/5 text-white/80 border-lime-400/30 shadow-[0_0_10px_rgba(163,230,53,0.1)] hover:bg-white/10 hover:border-lime-400/60 hover:shadow-[0_0_15px_rgba(163,230,53,0.2)]"
                }`}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {isMobile ? (
            filteredProjects.map((project) => (
              <div key={project.id} className="max-w-[450px] mx-auto w-full">
                <VideoPlayer project={project} />
              </div>
            ))
          ) : (
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.4 }}
                  className="max-w-[450px] mx-auto w-full will-change-transform"
                >
                  <VideoPlayer project={project} />
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  const skills = ["Adobe Premiere Pro", "After Effects", "DaVinci Resolve", "Photoshop", "Motion Graphics", "Color Grading", "Sound Design", "AI Video Tools"];

  return (
    <section id="about" className="py-20 md:py-32 bg-lime-400/[0.02] border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="relative px-4 md:px-0">
            <div className="aspect-square rounded-3xl overflow-hidden border-2 border-lime-400/20 p-4 will-change-transform">
              <img 
                src="https://picsum.photos/seed/alish/600/600" 
                alt="Alish Kaneriya" 
                className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-lime-400 rounded-3xl -z-10 hidden md:block" />
          </div>

          <div>
            <span className="text-lime-400 font-black tracking-widest text-xs uppercase mb-4 block">About Me</span>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white mb-8">I BRING IDEAS TO LIFE THROUGH VIDEO.</h2>
            <p className="text-white/60 text-lg mb-8 leading-relaxed">
              I'm Alish Kaneriya, a passionate Video Editor and Motion Designer with a keen eye for detail and a love for cinematic storytelling. With years of experience in the digital marketing space, I understand how to create content that not only looks good but drives results.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-lime-400 shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Quality First</h4>
                  <p className="text-white/40 text-sm">Committed to delivering high-end production value in every frame.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-lime-400 shrink-0">
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Fast Turnaround</h4>
                  <p className="text-white/40 text-sm">Efficient workflows that don't compromise on creative excellence.</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {skills.map(skill => (
                <span key={skill} className="px-4 py-2 bg-white/5 border border-lime-400/30 rounded-lg text-xs font-bold text-white shadow-[0_0_10px_rgba(163,230,53,0.1)] hover:border-lime-400/60 transition-all cursor-default">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ExperienceSection = () => {
  const isMobile = useIsMobile();
  return (
    <section id="experience" className="py-20 md:py-32 bg-blue-500/[0.01] border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white mb-4">MY JOURNEY</h2>
          <p className="text-white/50 text-sm md:text-base">Professional experience in the world of video production.</p>
        </div>

        <div className="max-w-3xl mx-auto">
          {EXPERIENCES.map((exp, index) => (
            <motion.div 
              key={exp.id}
              initial={isMobile ? { opacity: 0 } : { opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: isMobile ? 0 : index * 0.1, duration: 0.4 }}
              className="relative pl-8 pb-12 border-l border-white/10 last:pb-0 will-change-transform"
            >
              <div className="absolute left-[-5px] top-0 w-[10px] h-[10px] bg-lime-400 rounded-full" />
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <span className="text-lime-400 font-bold text-xs uppercase tracking-widest">{exp.period}</span>
                <span className="px-2 py-0.5 bg-white/5 border border-white/10 rounded text-[10px] font-bold text-white/40 uppercase tracking-widest">
                  {exp.type}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-1">{exp.role}</h3>
              <p className="text-white/70 font-medium mb-4">
                {exp.company} <span className="text-white/30 mx-2">|</span> <span className="text-white/50">{exp.location}</span>
              </p>
              <div className="space-y-2">
                <h4 className="text-sm font-bold text-white/80 uppercase tracking-tight">{exp.aboutTitle}</h4>
                <p className="text-white/40 leading-relaxed text-sm md:text-base">{exp.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const isMobile = useIsMobile();
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');

    emailjs.sendForm(
      'service_qvdtvxl', 
      'template_n0rmvq6', 
      formRef.current, 
      'yF-Zn5C2CaEv1DqaY'
    )
      .then((result) => {
          console.log(result.text);
          setSubmitStatus('success');
          formRef.current?.reset();
      }, (error) => {
          console.log(error.text);
          setSubmitStatus('error');
      })
      .finally(() => {
        setIsSubmitting(false);
        setTimeout(() => setSubmitStatus('idle'), 5000);
      });
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-transparent overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-start">
          <motion.div
            initial={isMobile ? { opacity: 0 } : { opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-lime-400 font-black tracking-widest text-[10px] md:text-xs uppercase mb-4 block">Get In Touch</span>
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tighter text-white mb-6 md:mb-8 leading-none">
              LET'S WORK<br />TOGETHER
            </h2>
            <p className="text-lg md:text-xl text-white/60 mb-10 md:mb-12 max-w-md">
              Have a project in mind? Fill out the form or reach out directly via email or social media.
            </p>
            
            <div className="space-y-4 md:space-y-6 mb-10 md:mb-12">
              <a 
                href="mailto:vismateoffice@gmail.com" 
                className="flex items-center gap-3 md:gap-4 text-base md:text-xl font-bold text-white hover:text-lime-400 transition-colors group break-all"
              >
                <div className="w-10 h-10 md:w-12 md:h-12 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-lime-400 group-hover:text-black transition-all shrink-0">
                  <Mail className="w-5 h-5 md:w-6 md:h-6" />
                </div>
                vismateoffice@gmail.com
              </a>
              <a 
                href="tel:+919106955702" 
                className="flex items-center gap-3 md:gap-4 text-base md:text-xl font-bold text-white hover:text-lime-400 transition-colors group"
              >
                <div className="w-10 h-10 md:w-12 md:h-12 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-lime-400 group-hover:text-black transition-all shrink-0">
                  <Phone className="w-5 h-5 md:w-6 md:h-6" />
                </div>
                +91 9106955702
              </a>
            </div>

            <div className="flex gap-4">
              {[
                { icon: <Instagram className="w-5 h-5 md:w-6 md:h-6" />, href: "#" },
                { icon: <Linkedin className="w-5 h-5 md:w-6 md:h-6" />, href: "#" },
                { icon: <XIcon className="w-5 h-5 md:w-6 md:h-6" />, href: "#" },
                { icon: <WhatsAppIcon className="w-5 h-5 md:w-6 md:h-6" />, href: "https://wa.me/919106955702" },
              ].map((social, i) => (
                <a 
                  key={i} 
                  href={social.href} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 md:w-12 md:h-12 bg-white/10 border border-white/20 rounded-xl flex items-center justify-center text-white hover:bg-lime-400 hover:text-black transition-all"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={isMobile ? { opacity: 0 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`bg-white/[0.03] ${!isMobile ? 'backdrop-blur-md' : ''} border border-white/10 p-6 md:p-10 rounded-[1.5rem] md:rounded-[2rem] relative shadow-2xl`}
          >
            <form ref={formRef} onSubmit={sendEmail} className="space-y-5 md:space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black tracking-widest text-white/60 uppercase ml-1">Name</label>
                  <input 
                    type="text" 
                    name="from_name" 
                    required 
                    placeholder="Your name"
                    className="w-full bg-white/10 border border-white/20 rounded-xl md:rounded-2xl px-5 md:px-6 py-3 md:py-4 text-white placeholder:text-white/40 focus:outline-none focus:border-lime-400/50 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black tracking-widest text-white/60 uppercase ml-1">Email</label>
                  <input 
                    type="email" 
                    name="reply_to" 
                    required 
                    placeholder="you@company.com"
                    className="w-full bg-white/10 border border-white/20 rounded-xl md:rounded-2xl px-5 md:px-6 py-3 md:py-4 text-white placeholder:text-white/40 focus:outline-none focus:border-lime-400/50 transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black tracking-widest text-white/60 uppercase ml-1">Phone</label>
                  <input 
                    type="tel" 
                    name="phone" 
                    placeholder="+91 0000000000"
                    className="w-full bg-white/10 border border-white/20 rounded-2xl px-6 py-4 text-white placeholder:text-white/40 focus:outline-none focus:border-lime-400/50 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black tracking-widest text-white/60 uppercase ml-1">Project Type</label>
                  <div className="relative">
                    <select 
                      name="work_category"
                      className="w-full bg-white/10 border border-white/20 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-lime-400/50 transition-all appearance-none cursor-pointer"
                    >
                      <option value="UGC Ad">UGC Ad</option>
                      <option value="AI Ad">AI Ad</option>
                      <option value="Long-form Video">Long-form Video</option>
                      <option value="Motion Graphics">Motion Graphics</option>
                      <option value="Logo Animation">Logo Animation</option>
                      <option value="SaaS Explainer">SaaS Explainer</option>
                      <option value="Other">Other</option>
                    </select>
                    <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-white/40">
                      <ChevronDown className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black tracking-widest text-white/60 uppercase ml-1">Message</label>
                <textarea 
                  name="message" 
                  required 
                  rows={4}
                  placeholder="Tell me about your project, timeline, and references."
                  className="w-full bg-white/10 border border-white/20 rounded-2xl px-6 py-4 text-white placeholder:text-white/40 focus:outline-none focus:border-lime-400/50 transition-all resize-none"
                />
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className={`w-full py-5 rounded-2xl font-black text-sm tracking-widest uppercase transition-all flex items-center justify-center gap-3 ${
                  isSubmitting 
                    ? "bg-white/10 text-white/40 cursor-not-allowed" 
                    : "bg-lime-400 text-black hover:bg-white"
                }`}
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                    SENDING...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    SEND MESSAGE
                  </>
                )}
              </button>

              <AnimatePresence>
                {submitStatus === 'success' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 text-lime-400 text-sm font-bold justify-center"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Message sent successfully!
                  </motion.div>
                )}
                {submitStatus === 'error' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 text-red-500 text-sm font-bold justify-center"
                  >
                    <AlertCircle className="w-4 h-4" />
                    Something went wrong. Please try again.
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = React.memo(() => {
  return (
    <footer className="py-12 bg-transparent border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8 text-center md:text-left">
        <p className="text-white/30 text-xs md:text-sm font-medium">
          © {new Date().getFullYear()} ALISH KANERIYA. ALL RIGHTS RESERVED.
        </p>
        <div className="flex gap-6 md:gap-8">
          <a href="#" className="text-white/30 hover:text-white text-[10px] md:text-sm font-medium transition-colors">PRIVACY POLICY</a>
          <a href="#" className="text-white/30 hover:text-white text-[10px] md:text-sm font-medium transition-colors">TERMS OF SERVICE</a>
        </div>
      </div>
    </footer>
  );
});

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const isMobile = useIsMobile();

  // JSON-LD for SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Alish Kaneriya",
    "jobTitle": "Video Editor & Motion Designer",
    "url": "https://ais-dev-hkcyzeaf2zejj6k5lzn3lz-342657512128.asia-east1.run.app",
    "sameAs": [
      "https://www.instagram.com/",
      "https://www.linkedin.com/"
    ],
    "description": "Professional Video Editor and Motion Designer specializing in cinematic UGC ads, AI-driven content, and motion graphics.",
    "knowsAbout": ["Video Editing", "Motion Graphics", "Adobe Premiere Pro", "After Effects", "DaVinci Resolve", "AI Video Tools"]
  };

  return (
    <div className="min-h-screen font-sans selection:bg-lime-400 selection:text-black relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Background />
      <AnimatePresence>
        {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>
      
      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: isMobile ? 0.4 : 0.8 }}
        >
          <Navbar />
          <Hero />
          <Work />
          <About />
          <ExperienceSection />
          <Contact />
          <Footer />
        </motion.div>
      )}
    </div>
  );
}
