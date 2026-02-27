"use client";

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

type SubmissionStatus = "submitted" | "graded" | "late";

interface Submission {
  id: string;
  student: string;
  module: string;
  submittedAt: string;
  status: SubmissionStatus;
}

const DUMMY_SUBMISSIONS_SEA: Submission[] = [
  {
    id: "s1",
    student: "Alice Martin",
    module: "Week 1 — Introduction to Software Architecture",
    submittedAt: "2026-02-25 14:32",
    status: "graded",
  },
  {
    id: "s2",
    student: "Bob Chen",
    module: "Week 2 — Domain-Driven Design",
    submittedAt: "2026-02-26 09:15",
    status: "submitted",
  },
  {
    id: "s3",
    student: "Clara Diaz",
    module: "Week 1 — Introduction to Software Architecture",
    submittedAt: "2026-02-27 11:00",
    status: "late",
  },
  {
    id: "s4",
    student: "David Park",
    module: "Week 3 — API Design & REST Contracts",
    submittedAt: "2026-02-27 08:44",
    status: "submitted",
  },
];

const DUMMY_SUBMISSIONS_EV: Submission[] = [
  {
    id: "e1",
    student: "Emma Torres",
    module: "Week 1 — Embedded Systems Fundamentals",
    submittedAt: "2026-02-24 16:00",
    status: "graded",
  },
  {
    id: "e2",
    student: "Finn Johansson",
    module: "Week 2 — MQTT & IoT Protocols",
    submittedAt: "2026-02-26 10:30",
    status: "submitted",
  },
  {
    id: "e3",
    student: "Grace Kim",
    module: "Week 1 — Embedded Systems Fundamentals",
    submittedAt: "2026-02-27 07:55",
    status: "late",
  },
];

const STATUS_VARIANT: Record<
  SubmissionStatus,
  "default" | "secondary" | "destructive"
> = {
  submitted: "default",
  graded: "secondary",
  late: "destructive",
};

export default function SubmissionsPage() {
  const { labLabel, isSeaLab } = useLab();
  const submissions = isSeaLab ? DUMMY_SUBMISSIONS_SEA : DUMMY_SUBMISSIONS_EV;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Submissions</h1>
          <p className="text-sm text-muted-foreground">
            Viewing submissions for{" "}
            <span className="font-medium text-lab-accent">{labLabel}</span>
          </p>
        </div>
        <LabSwitcher />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">All Submissions</CardTitle>
          <CardDescription>
            {submissions.length} submission{submissions.length !== 1 ? "s" : ""}{" "}
            found
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {submissions.map((sub) => (
              <div
                key={sub.id}
                className="flex items-start justify-between rounded-md border p-3 hover:bg-muted/40 transition-colors"
              >
                <div className="space-y-0.5">
                  <p className="text-sm font-medium">{sub.student}</p>
                  <p className="text-xs text-muted-foreground">{sub.module}</p>
                  <p className="text-xs text-muted-foreground">
                    Submitted: {sub.submittedAt}
                  </p>
                </div>
                <Badge
                  variant={STATUS_VARIANT[sub.status]}
                  className="capitalize"
                >
                  {sub.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
