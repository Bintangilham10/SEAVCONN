"use client";

import { HoverEffect } from "./card-hover-effect";
import { Video, BookOpen, Share2 } from "lucide-react";

const projects = [
  {
    title: "Video Tutorial",
    description: "Belajar melalui tutorial video youtube.",
    icon: <Video className="h-8 w-8 text-teal-500" />,
    cta: {
      text: "Lihat Video →",
      href: "https://www.youtube.com/@SEALaboratory",
    },
  },
  {
    title: "Modul",
    description: "Pelajari konsep pemrograman melalui Modul terstruktur.",
    icon: <BookOpen className="h-8 w-8 text-green-500" />,
    cta: {
      text: "Baca Modul →",
      href: "https://drive.google.com/file/d/18HprLSiPbw02Z4V76YaAjWaRTgFchdgz/view?usp=drivesdk",
    },
  },
  {
    title: "Grup Komunitas",
    description: "Join sesi berbagi informasi dengan komunitas grup WhatsApp.",
    icon: <Share2 className="h-8 w-8 text-blue-500" />,
    cta: { text: "Join Grup →", href: "https://chat.whatsapp.com/" },
  },
];

export default function LearningResources() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      
      <div className="absolute inset-0 -z-10 overflow-hidden">
       
        <div className="absolute inset-0 bg-gradient-to-b from-background to-background/50" />

       
        <div
          className="absolute -left-20 top-1/4 h-48 w-48 rounded-full bg-gradient-to-r from-primary/20 to-blue-400/20 blur-3xl sm:h-64 sm:w-64"
          style={{ opacity: 0.6 }}
        />

        <div
          className="absolute -right-20 bottom-1/3 h-48 w-48 rounded-full bg-gradient-to-r from-blue-400/20 to-primary/20 blur-3xl sm:h-64 sm:w-64"
          style={{ opacity: 0.6 }}
        />

     
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(to_right,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />

   
        <div className="absolute inset-x-0 bottom-0 h-32 pointer-events-none" aria-hidden>
          <div className="absolute inset-0" style={{
            background: `linear-gradient(to bottom, hsl(var(--background) / 0) 0%, hsl(var(--primary) / 0.06) 60%, hsl(var(--primary) / 0.12) 100%)`
          }} />
          <svg className="absolute left-0 right-0 bottom-0 w-full h-20" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden>
            <path d="M0,40 C240,80 360,0 720,20 C1080,40 1200,100 1440,60 L1440,120 L0,120 Z" fill={`hsl(var(--primary) / 0.06)`} opacity="0.9" />
          </svg>
        </div>

        
        <svg
          className="absolute left-1/2 transform -translate-x-1/2 bottom-6 w-[140%] h-56 opacity-90 pointer-events-none"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          aria-hidden
        >
          <defs>
            <linearGradient id="centerWave" x1="0%" x2="100%">
              <stop offset="0%" stopColor={`hsl(var(--primary) / 0.08)`} />
              <stop offset="100%" stopColor={`hsl(var(--primary) / 0.02)`} />
            </linearGradient>
          </defs>
          <path
            d="M0,160 C320,120 480,40 720,60 C960,80 1120,200 1440,160 L1440,320 L0,320 Z"
            fill="url(#centerWave)"
            opacity="0.95"
          />
        </svg>
      </div>

     
      <section className="relative z-10 scroll-mt-36 pt-36" id="learning">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl lg:text-5xl">
            Sumber{" "}
            <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
              Belajar
            </span>
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
            Berbagai sumber materi belajar yang akan membantu kamu menguasai
            konsep pemrograman dengan cara yang menyenangkan.
          </p>
        </div>

    
        <div className="mx-auto max-w-5xl px-4 pt-6 sm:px-6 lg:px-8">
          <HoverEffect items={projects} />
        </div>
      </section>

  
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background/80 via-background/40 to-transparent backdrop-blur-md" />
    </div>
  );
}
