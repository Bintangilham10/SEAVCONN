"use client";

import { useLab } from "@/context/lab-context";
import { getModulesByLab } from "@/data/modules";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Cpu } from "lucide-react";

export default function EvconnLabPage() {
  const { setActiveLab } = useLab();
  const modules = getModulesByLab("evconn");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-lab-accent-muted p-2">
            <Cpu className="h-6 w-6 text-lab-accent" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">EVCONN Lab</h1>
            <p className="text-sm text-muted-foreground">
              Embedded &amp; Connected Systems
            </p>
          </div>
        </div>
        <Button
          variant="outline"
          onClick={() => setActiveLab("evconn")}
          className="border-lab-accent text-lab-accent hover:bg-lab-accent-muted"
        >
          Set as Active Lab
        </Button>
      </div>

      {/* Description */}
      <Card>
        <CardContent className="pt-6 text-sm text-muted-foreground leading-relaxed">
          The EVCONN laboratory covers embedded systems programming, IoT
          protocols, automotive networking (CAN / Ethernet), OTA updates, and
          secure communication patterns for connected vehicles and devices.
        </CardContent>
      </Card>

      {/* Module list */}
      <div>
        <h2 className="text-lg font-semibold mb-3">
          Modules ({modules.length})
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {modules.map((mod) => (
            <Card key={mod.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-sm font-semibold">
                    Week {mod.week} — {mod.title}
                  </CardTitle>
                  <Badge
                    variant={mod.status === "active" ? "default" : "secondary"}
                  >
                    {mod.status}
                  </Badge>
                </div>
                <CardDescription className="text-xs">
                  {mod.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
