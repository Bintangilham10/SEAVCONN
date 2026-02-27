"use client";

import { useState } from "react";
import { useLab } from "@/context/lab-context";
import { LabSwitcher } from "@/components/lab-switcher";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { CheckCircle } from "lucide-react";

interface GradableSubmission {
  id: string;
  student: string;
  module: string;
  submittedAt: string;
  score: number | null;
}

const PENDING_SEA: GradableSubmission[] = [
  {
    id: "g1",
    student: "Bob Chen",
    module: "Week 2 — Domain-Driven Design",
    submittedAt: "2026-02-26 09:15",
    score: null,
  },
  {
    id: "g2",
    student: "David Park",
    module: "Week 3 — API Design & REST Contracts",
    submittedAt: "2026-02-27 08:44",
    score: null,
  },
  {
    id: "g3",
    student: "Clara Diaz",
    module: "Week 1 — Intro to Software Architecture",
    submittedAt: "2026-02-27 11:00",
    score: null,
  },
];

const PENDING_EV: GradableSubmission[] = [
  {
    id: "g4",
    student: "Finn Johansson",
    module: "Week 2 — MQTT & IoT Protocols",
    submittedAt: "2026-02-26 10:30",
    score: null,
  },
  {
    id: "g5",
    student: "Grace Kim",
    module: "Week 1 — Embedded Systems Fundamentals",
    submittedAt: "2026-02-27 07:55",
    score: null,
  },
];

export default function GradingPage() {
  const { labLabel, isSeaLab } = useLab();
  const initial = isSeaLab ? PENDING_SEA : PENDING_EV;
  const [items, setItems] = useState<GradableSubmission[]>(initial);
  const [scores, setScores] = useState<Record<string, string>>({});

  // Reset when lab changes (simple demo)
  const pending = items.filter((i) => i.score === null);

  function handleGrade(id: string) {
    const raw = scores[id];
    const score = raw ? parseInt(raw, 10) : 0;
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, score } : i)));
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Grading</h1>
          <p className="text-sm text-muted-foreground">
            {pending.length} pending review{pending.length !== 1 ? "s" : ""} for{" "}
            <span className="font-medium text-lab-accent">{labLabel}</span>
          </p>
        </div>
        <LabSwitcher />
      </div>

      {/* Pending */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Pending Reviews</CardTitle>
          <CardDescription>Enter a score (0–100) and submit.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {pending.length === 0 && (
            <p className="text-sm text-muted-foreground flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              All submissions reviewed!
            </p>
          )}
          {pending.map((sub) => (
            <div
              key={sub.id}
              className="flex items-start justify-between gap-4 border rounded-md p-3"
            >
              <div className="space-y-0.5">
                <p className="text-sm font-medium">{sub.student}</p>
                <p className="text-xs text-muted-foreground">{sub.module}</p>
                <p className="text-xs text-muted-foreground">
                  Submitted: {sub.submittedAt}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <input
                  type="number"
                  min={0}
                  max={100}
                  placeholder="0-100"
                  value={scores[sub.id] ?? ""}
                  onChange={(e) =>
                    setScores((prev) => ({ ...prev, [sub.id]: e.target.value }))
                  }
                  className="w-20 h-9 rounded-md border border-input bg-background px-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
                <Button size="sm" onClick={() => handleGrade(sub.id)}>
                  Grade
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Separator />

      {/* Graded */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Graded</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {items
            .filter((i) => i.score !== null)
            .map((sub) => (
              <div
                key={sub.id}
                className="flex items-center justify-between border rounded-md p-3"
              >
                <div>
                  <p className="text-sm font-medium">{sub.student}</p>
                  <p className="text-xs text-muted-foreground">{sub.module}</p>
                </div>
                <Badge variant="default">{sub.score}/100</Badge>
              </div>
            ))}
          {items.every((i) => i.score === null) && (
            <p className="text-sm text-muted-foreground">
              No graded submissions yet.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
