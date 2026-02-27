"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, Github, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full border-t bg-background py-12 md:py-16">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="flex min-w-[220px] flex-1 flex-col items-start justify-start">
            <div className="mb-2 flex items-center gap-3">
              <Image
                src="/SEA/images/logo.png"
                alt="Logo SEA"
                width={110}
                height={60}
                className="object-contain"
                priority
              />
            </div>
            <p className="mb-4 max-w-xs text-sm text-muted-foreground">
              Software Engineering and Application (SEA) adalah lab riset yang
              berkaitan dengan bidang rekayasa perangkat lunak (software) dan
              aplikasi.
            </p>
          </div>

          <div className="flex min-w-[220px] flex-1 flex-col items-center">
            <h3 className="mb-3 text-lg font-semibold text-foreground">Social Links</h3>
            <div className="flex w-full flex-col gap-4">
              <a
                href="https://www.instagram.com/sea.laboratory"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-lg border border-blue-100 bg-blue-50 p-3 transition hover:bg-blue-100 dark:border-neutral-700 dark:bg-neutral-800 dark:hover:bg-neutral-700"
              >
                <span className="rounded-full bg-blue-100 p-2 dark:bg-neutral-700">
                  <Instagram className="h-5 w-5 text-blue-500 dark:text-blue-400" />
                </span>
                <div>
                  <div className="font-semibold text-foreground">Instagram</div>
                  <div className="text-xs text-muted-foreground">
                    Follow our latest activities
                  </div>
                </div>
              </a>
              <a
                href="https://www.linkedin.com/company/sea-laboratory"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-lg border border-blue-100 bg-blue-50 p-3 transition hover:bg-blue-100 dark:border-neutral-700 dark:bg-neutral-800 dark:hover:bg-neutral-700"
              >
                <span className="rounded-full bg-blue-100 p-2 dark:bg-neutral-700">
                  <Linkedin className="h-5 w-5 text-blue-500 dark:text-blue-400" />
                </span>
                <div>
                  <div className="font-semibold text-foreground">LinkedIn</div>
                  <div className="text-xs text-muted-foreground">
                    Connect professionally
                  </div>
                </div>
              </a>
              <a
                href="https://line.me/R/ti/p/@748waapd"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-lg border border-blue-100 bg-blue-50 p-3 transition hover:bg-blue-100 dark:border-neutral-700 dark:bg-neutral-800 dark:hover:bg-neutral-700"
              >
                <span className="rounded-full bg-blue-100 p-2 dark:bg-neutral-700">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="h-5 w-5 text-blue-500 dark:text-blue-400"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21.75 12c0-4.556-4.694-8.25-9.75-8.25S2.25 7.444 2.25 12c0 2.1 1.05 4.05 2.85 5.55-.15.45-.6 1.8-.675 2.025-.075.225.075.45.3.45.075 0 .15 0 .225-.075.3-.075 2.025-1.35 2.475-1.65.825.225 1.725.3 2.625.3 5.056 0 9.75-3.694 9.75-8.25Z"
                    />
                  </svg>
                </span>
                <div>
                  <div className="font-semibold text-foreground">LINE</div>
                  <div className="text-xs text-muted-foreground">
                    Add our LINE Official Account
                  </div>
                </div>
              </a>
            </div>
          </div>

          <div className="flex min-w-[260px] flex-1 flex-col items-end">
            <h3 className="mb-3 text-lg font-semibold text-foreground">Address</h3>
            <div className="mb-2 w-full overflow-hidden rounded-lg border border-border dark:border-neutral-700">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.338981620481!2d107.62558207362947!3d-6.969276668237241!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e9bc3974981d%3A0x613eec0feec9fcf7!2sTelkom%20University%20Landmark%20Tower%20(TULT)!5e0!3m2!1sen!2sid!4v1757624044079!5m2!1sen!2sid"
                width="100%"
                height="220"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full rounded-lg"
              />
            </div>
            <div className="flex w-full items-start gap-2">
              <svg
                className="mt-1 h-4 w-4 text-muted-foreground"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-sm text-muted-foreground">
                Telkom University Landmark Tower TULT-14.05 CL SEA Bandung, West
                Java 40257
              </span>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t pt-6 text-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Software Engineering Application. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
