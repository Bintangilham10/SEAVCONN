"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Code, Sparkles, Users, ArrowRight, BookOpen } from "lucide-react";
import { motion } from "framer-motion";

export default function HeroHome() {
  const [scrollY, setScrollY] = useState(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isImageVisible, setIsImageVisible] = useState(true);

  const images = [
    { src: "/SEA/hero.png", alt: "SEA Laboratory Hero" },
    { src: "/SEA/HeroHero.png", alt: "Sea Laboratory Hero 2" }
  ];

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsImageVisible(false); 
      setTimeout(() => {
        setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
        setIsImageVisible(true); 
      }, 500); 
    }, 5000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section className="relative flex min-h-screen w-full items-center overflow-hidden pt-24 pb-12 md:pt-32 md:pb-20">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-0 top-0 h-full w-full bg-gradient-to-b from-background to-background/50" />

        <div
          className="absolute -left-20 top-1/4 h-60 w-60 rounded-full bg-gradient-to-r from-primary/20 to-blue-400/20 blur-3xl sm:h-80 sm:w-80"
          style={{
            transform: `translate(${scrollY * 0.1}px, ${scrollY * -0.05}px)`,
            opacity: Math.max(0.2, 1 - scrollY * 0.001),
          }}
        />
        <div
          className="absolute -right-20 bottom-1/3 h-60 w-60 rounded-full bg-gradient-to-r from-blue-400/20 to-primary/20 blur-3xl sm:h-80 sm:w-80"
          style={{
            transform: `translate(${scrollY * -0.1}px, ${scrollY * 0.05}px)`,
            opacity: Math.max(0.2, 1 - scrollY * 0.001),
          }}
        />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.05)_1px,transparent_1px),linear-gradient(to_right,rgba(59,130,246,0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="container relative px-4 md:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 xl:gap-20">
          <motion.div
            className="flex flex-col justify-center space-y-7 text-center lg:text-left lg:pr-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center self-center rounded-full border px-3 py-1 text-sm lg:self-start">
              <Sparkles className="mr-1 h-3.5 w-3.5 text-primary" />
              <span>Telkom University - Teknik Komputer</span>
            </div>

            <div className="space-y-4">
              <h1 className="bg-gradient-to-r from-foreground via-foreground to-foreground/70 bg-clip-text text-3xl font-bold tracking-tighter text-transparent sm:text-5xl lg:text-6xl lg:leading-[1.05]">
                Laboratorium SEA <br />
                <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
                  Inovasi, Riset, dan Pembelajaran
                </span>
              </h1>

              <p className="mx-auto max-w-[560px] text-base text-muted-foreground sm:text-lg md:text-xl lg:mx-0">
                SEA Laboratory berfokus pada pengembangan Software Engineering
                dan Application. Menaungi praktikum Algoritma & Pemrograman
                serta Struktur Data.
              </p>
            </div>

            <div className="flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
              <Link href="/login" passHref legacyBehavior>
                <Button
                  size="lg"
                  className="group w-full bg-gradient-to-r from-primary to-blue-400 transition-all duration-300 hover:from-primary/90 hover:to-blue-400/90 sm:w-auto"
                >
                  <span className="flex items-center gap-2">
                    Get Started
                    <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Button>
              </Link>

              <a
                href="https://drive.google.com/file/d/18HprLSiPbw02Z4V76YaAjWaRTgFchdgz/view?usp=drivesdk"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="lg"
                  variant="outline"
                  className="group relative flex w-full items-center justify-center gap-2 overflow-hidden border-primary sm:w-auto"
                >
                  <span className="absolute inset-0 translate-y-full bg-gradient-to-r from-primary/10 to-blue-400/10 transition-transform duration-300 group-hover:translate-y-0" />

                  <span className="relative flex items-baseline gap-2">
                    Modul
                    <BookOpen className="h-5 w-5 translate-y-[2px]" />
                  </span>
                </Button>
              </a>
            </div>
          </motion.div>

          <motion.div
            className="relative mx-auto w-full max-w-md lg:max-w-lg"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="relative">
              <div className="absolute -left-6 -top-6 flex h-10 w-10 items-center justify-center rounded-lg border border-primary/30 bg-background/50 backdrop-blur-sm sm:h-12 sm:w-12">
                <Code className="h-5 w-5 text-primary sm:h-6 sm:w-6" />
              </div>
              <div className="absolute -bottom-6 -right-6 flex h-10 w-10 items-center justify-center rounded-lg border border-blue-400/30 bg-background/50 backdrop-blur-sm sm:h-12 sm:w-12">
                <Users className="h-5 w-5 text-blue-400 sm:h-6 sm:w-6" />
              </div>

              <div
                className="group relative z-10 overflow-hidden rounded-2xl border shadow-2xl"
                onContextMenu={(e) => {
                  e.preventDefault();
                  return false;
                }}
                onDragStart={(e) => e.preventDefault()}
                style={{
                  WebkitUserSelect: "none",
                  userSelect: "none",
                  WebkitTouchCallout: "none",
                }}
                aria-hidden="false"
              >
                <div
                  className="relative z-0 w-full aspect-square sm:aspect-[4/3] lg:w-[500px] lg:h-[500px] lg:aspect-auto bg-contain bg-center bg-no-repeat transition-opacity duration-500 select-none"
                  style={{
                    backgroundImage: `url(${images[currentImageIndex].src || "/SEA/hero.png"})`,
                    WebkitUserSelect: "none",
                    userSelect: "none",
                    MozUserSelect: "none",
                    msUserSelect: "none",
                    WebkitTouchCallout: "none",
                    pointerEvents: "none",
                    opacity: isImageVisible ? 1 : 0,
               
                    WebkitTapHighlightColor: "transparent",
                  }}
                  role="img"
                  aria-label={images[currentImageIndex].alt || "SEA Laboratory Hero"}
                  onContextMenu={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    return false;
                  }}
                  onDragStart={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    return false;
                  }}
                  onMouseDown={(e) => {
                    if (e.button === 2) {
                      e.preventDefault();
                      e.stopPropagation();
                      return false;
                    }
                  }}

                >
                  
                  <div 
                    className="absolute inset-0 z-10 bg-transparent pointer-events-none select-none"
                    style={{
                      userSelect: "none",
                      WebkitUserSelect: "none",
                      MozUserSelect: "none",
                      msUserSelect: "none",
                      WebkitTouchCallout: "none",
                      background: "transparent",
                    
                    }}
                    onContextMenu={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      return false;
                    }}
                    onDragStart={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      return false;
                    }}
                  />
                  <div 
                    className="absolute inset-0 z-20 bg-transparent pointer-events-none select-none"
                    style={{
                      userSelect: "none",
                      WebkitUserSelect: "none",
                      background: "transparent",
                      WebkitTapHighlightColor: "transparent",
                    }}
                  />
                </div>

                <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-tr from-primary/10 to-blue-400/10" />

                <div
                  className="absolute inset-0 z-20"
                  onContextMenu={(e) => {
                    e.preventDefault();
                    return false;
                  }}
                  onDragStart={(e) => e.preventDefault()}
                  onMouseDown={(e) => e.preventDefault()}
                  style={{
                    pointerEvents: "auto",
                    WebkitUserSelect: "none",
                    userSelect: "none",
                    WebkitTouchCallout: "none",
                    background: "transparent",
                  }}
                  aria-hidden
                />

                <div className="pointer-events-none absolute bottom-3 right-3 z-20 select-none rounded-md bg-black/40 px-2 py-1 text-xs font-medium text-white/90 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-0">
                  © SEA Lab
                </div>

                <a
                  href="https://store.line.me/stickershop/product/24251649/id"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Buka LINE Sticker Shop"
                  className="pointer-events-auto absolute bottom-3 right-3 z-20 translate-y-1 select-none rounded-md bg-black/50 px-2 py-1 text-xs font-medium text-white/90 opacity-0 backdrop-blur-sm transition-all duration-200 hover:bg-black/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary group-hover:translate-y-0 group-hover:opacity-100"
                >
                  LINE Sticker Shop →
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
