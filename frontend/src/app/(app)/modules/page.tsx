"use client";

import { useLab } from "@/context/lab-context";
import { getModulesByLab } from "@/data/modules";
import { LabSwitcher } from "@/components/lab-switcher";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export default function ModulesPage() {
  const { labLabel, activeLab } = useLab();
  const modules = getModulesByLab(activeLab);
  const active = modules.filter((m) => m.status === "active");
  const draft = modules.filter((m) => m.status === "draft");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Modules</h1>
          <p className="text-sm text-muted-foreground">
            Showing modules for{" "}
            <span className="font-medium text-lab-accent">{labLabel}</span>
          </p>
        </div>
        <LabSwitcher />
      </div>

      {/* Active modules */}
      <section>
        <div className="flex items-center gap-2 mb-3">
          <h2 className="text-base font-semibold">Active</h2>
          <Badge variant="default">{active.length}</Badge>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {active.map((mod) => (
            <Card
              key={mod.id}
              className="border-lab-accent/30 hover:shadow-md transition-shadow"
            >
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Week {mod.week}
                  </span>
                  <Badge variant="default" className="text-[10px]">
                    active
                  </Badge>
                </div>
                <CardTitle className="text-sm mt-1">{mod.title}</CardTitle>
                <CardDescription className="text-xs">
                  {mod.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <Separator />

      {/* Draft modules */}
      <section>
        <div className="flex items-center gap-2 mb-3">
          <h2 className="text-base font-semibold">Draft</h2>
          <Badge variant="secondary">{draft.length}</Badge>
        </div>
        {draft.length > 0 ? (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {draft.map((mod) => (
              <Card key={mod.id} className="opacity-70">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Week {mod.week}
                    </span>
                    <Badge variant="secondary" className="text-[10px]">
                      draft
                    </Badge>
                  </div>
                  <CardTitle className="text-sm mt-1">{mod.title}</CardTitle>
                  <CardDescription className="text-xs">
                    {mod.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No draft modules.</p>
        )}
      </section>
    </div>
  );
}
