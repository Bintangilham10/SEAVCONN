"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useLab } from "@/context/lab-context";
import { Separator } from "@/components/ui/separator";
import {
  LayoutDashboard,
  FlaskConical,
  Cpu,
  BookOpen,
  Upload,
  ClipboardCheck,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/labs/sea", label: "SEA Lab", icon: FlaskConical },
  { href: "/labs/evconn", label: "EVCONN Lab", icon: Cpu },
  { href: "/modules", label: "Modules", icon: BookOpen },
  { href: "/submissions", label: "Submissions", icon: Upload },
  { href: "/grading", label: "Grading", icon: ClipboardCheck },
];

export function NavSidebar() {
  const pathname = usePathname();
  const { labLabel } = useLab();

  return (
    <aside className="flex h-screen w-60 flex-col border-r bg-card px-3 py-4">
      {/* Brand */}
      <div className="mb-4 px-2">
        <span className="text-xl font-bold tracking-tight text-lab-accent">
          SEAVCONN
        </span>
        <p className="text-xs text-muted-foreground mt-0.5">{labLabel}</p>
      </div>

      <Separator className="mb-4" />

      <nav className="flex flex-col gap-1">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
              pathname === href
                ? "bg-lab-accent-muted text-lab-accent"
                : "text-muted-foreground",
            )}
          >
            <Icon className="h-4 w-4" />
            {label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
