"use client";

import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

export const HoverEffect = ({
  items,
  className,
}: {
  items: {
    title: string;
    description: string;
    icon: React.ReactNode;
    cta?: { href: string; text?: string };
  }[];
  className?: string;
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-6 py-10 md:grid-cols-2 lg:grid-cols-3",
        className
      )}
    >
      {items.map((item, idx) => (
        <div
          key={idx}
          className="group relative block h-full w-full cursor-default p-2"
          onMouseEnter={() => setHoveredIndex(idx)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <AnimatePresence>
            {hoveredIndex === idx && (
              <motion.span
                className="absolute inset-0 h-full w-full rounded-3xl bg-white/10 shadow-lg backdrop-blur-xl"
                layoutId="hoverBackground"
                initial={{ opacity: 0 }}
                animate={{
                  opacity: 1,
                  transition: { duration: 0.2 },
                }}
                exit={{
                  opacity: 0,
                  transition: { duration: 0.2, delay: 0.1 },
                }}
              />
            )}
          </AnimatePresence>

          <Card className="relative z-20 h-full w-full rounded-3xl border border-border bg-background shadow-lg backdrop-blur-lg transition-all duration-300">
            <CardHeader>
              {item.icon && (
                <div className="mb-4">
                  {item.cta?.href ? (
                    <a
                      href={item.cta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${item.title}`}
                      className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-muted shadow-md transition-transform hover:scale-95"
                    >
                      {item.icon}
                    </a>
                  ) : (
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted shadow-md">
                      {item.icon}
                    </div>
                  )}
                </div>
              )}
              <CardTitle className="text-lg font-semibold tracking-wide text-gray-900 dark:text-white">
                {item.title}
              </CardTitle>
              <CardDescription className="text-sm leading-relaxed tracking-wide text-gray-600 dark:text-gray-300">
                {item.description}
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      ))}
    </div>
  );
};
