"use client";

import { useLab, type Lab } from "@/context/lab-context";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronDown, FlaskConical, Cpu } from "lucide-react";

const LAB_OPTIONS: {
  value: Lab;
  label: string;
  icon: React.ReactNode;
  description: string;
}[] = [
  {
    value: "sea",
    label: "SEA Lab",
    icon: <FlaskConical className="h-4 w-4" />,
    description: "Software Engineering & Architecture",
  },
  {
    value: "evconn",
    label: "EVCONN Lab",
    icon: <Cpu className="h-4 w-4" />,
    description: "Embedded & Connected Systems",
  },
];

export function LabSwitcher() {
  const { activeLab, setActiveLab, labLabel } = useLab();

  const active = LAB_OPTIONS.find((o) => o.value === activeLab)!;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="flex items-center gap-2 border-lab-accent text-lab-accent hover:bg-lab-accent-muted"
        >
          {active.icon}
          <span className="font-medium">{labLabel}</span>
          <ChevronDown className="h-3.5 w-3.5 opacity-60" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>Switch Lab Context</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {LAB_OPTIONS.map((opt) => (
          <DropdownMenuItem
            key={opt.value}
            onClick={() => setActiveLab(opt.value)}
            className="flex items-start gap-3 py-2 cursor-pointer"
          >
            <span className="mt-0.5 text-muted-foreground">{opt.icon}</span>
            <div className="flex flex-col gap-0.5">
              <span className="font-medium flex items-center gap-1.5">
                {opt.label}
                {activeLab === opt.value && (
                  <Badge variant="secondary" className="h-4 text-[10px] px-1">
                    active
                  </Badge>
                )}
              </span>
              <span className="text-xs text-muted-foreground">
                {opt.description}
              </span>
            </div>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
