"use client";
import {
  Navbar,
  NavBody,
  MobileNav,
  NavbarLogo,
  NavbarButton,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "@/components/landing/resizable-navbar";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

export function HomeNav() {
  const navItems = [
    { name: "Home", link: "home" },
    { name: "Learning", link: "about" },
    { name: "Assistants", link: "assistants" },
    { name: "Contact", link: "contact" },
  ];

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const router = useRouter();

  const handleScroll = (id: string) => {
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <div className="relative w-full">
      <Navbar>
        {/* Desktop Navigation */}
        <NavBody>
          <NavbarLogo />
          <div className="flex gap-6">
            {navItems.map((item, idx) => (
              <button
                key={`nav-link-${idx}`}
                onClick={() => handleScroll(item.link)}
                className="group relative py-2 text-neutral-700 dark:text-neutral-200 transition-colors duration-200 hover:text-blue-600 dark:hover:text-blue-400"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Button
              variant="default"
              className="min-w-[120px] rounded-full bg-gradient-to-r from-primary via-primary/80 to-blue-400 px-4 py-2 font-medium text-white ring-offset-2 transition-all duration-300 hover:from-primary/90 hover:via-primary/90 hover:to-blue-500 hover:ring-2 hover:ring-primary/50 hover:ring-offset-2"
              onClick={() => {
                router.push("/login");
              }}
            >
              Login
            </Button>
          </div>
        </NavBody>

        {/* Mobile Navigation */}
        <MobileNav>
          <MobileNavHeader>
            <NavbarLogo />
            <MobileNavToggle
              isOpen={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            />
          </MobileNavHeader>

          <MobileNavMenu
            isOpen={isMobileMenuOpen}
            onClose={() => setIsMobileMenuOpen(false)}
          >
            {navItems.map((item, idx) => (
              <button
                key={`mobile-link-${idx}`}
                onClick={() => {
                  handleScroll(item.link);
                  setIsMobileMenuOpen(false);
                }}
                className="w-full rounded-lg border border-black/20 dark:border-white/20 bg-white/50 dark:bg-neutral-800/50 px-4 py-3 text-left text-neutral-700 dark:text-neutral-200 transition-all duration-200 hover:border-black/40 dark:hover:border-white/40 hover:bg-white/70 dark:hover:bg-neutral-700/70 hover:text-blue-600 dark:hover:text-blue-400"
              >
                {item.name}
              </button>
            ))}
            <div className="flex w-full flex-col gap-4">
              <div className="flex justify-center">
                <ThemeToggle />
              </div>
              <Button
                variant="default"
                className="w-full rounded-full bg-gradient-to-r from-primary via-primary/80 to-blue-400 px-4 py-2 font-medium text-white transition-all duration-300 hover:from-primary/90 hover:via-primary/90 hover:to-blue-500 hover:ring-2 hover:ring-primary/50 hover:ring-offset-2"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  router.push("/login");
                }}
              >
                Login
              </Button>
            </div>
          </MobileNavMenu>
        </MobileNav>
      </Navbar>
    </div>
  );
}
