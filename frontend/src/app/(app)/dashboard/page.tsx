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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, Upload, ClipboardCheck, Users } from "lucide-react";

const STAT_SEA = [
  { label: "Active Modules", value: "3", icon: BookOpen },
  { label: "Submissions", value: "12", icon: Upload },
  { label: "Pending Reviews", value: "4", icon: ClipboardCheck },
  { label: "Students", value: "28", icon: Users },
];

const STAT_EV = [
  { label: "Active Modules", value: "3", icon: BookOpen },
  { label: "Submissions", value: "9", icon: Upload },
  { label: "Pending Reviews", value: "2", icon: ClipboardCheck },
  { label: "Students", value: "22", icon: Users },
];

export default function DashboardPage() {
  const { labLabel, isSeaLab } = useLab();
  const stats = isSeaLab ? STAT_SEA : STAT_EV;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground text-sm">
            Welcome back — viewing{" "}
            <span className="font-medium text-lab-accent">{labLabel}</span>
          </p>
        </div>
        <LabSwitcher />
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map(({ label, value, icon: Icon }) => (
          <Card key={label}>
            <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {label}
              </CardTitle>
              <Icon className="h-4 w-4 text-lab-accent" />
            </CardHeader>
            <CardContent>
              <span className="text-3xl font-bold">{value}</span>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tabs */}
      <Tabs defaultValue="recent">
        <TabsList>
          <TabsTrigger value="recent">Recent Activity</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
        </TabsList>

        <TabsContent value="recent">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Recent Submissions</CardTitle>
              <CardDescription>
                Latest student submissions for {labLabel}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <li
                    key={i}
                    className="flex items-center justify-between border-b pb-2 last:border-0 last:pb-0"
                  >
                    <div>
                      <p className="text-sm font-medium">
                        Module {i} — Assignment {i}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Student #{i * 3 + 10} • 2h ago
                      </p>
                    </div>
                    <Badge variant={i === 1 ? "default" : "secondary"}>
                      {i === 1 ? "New" : "Reviewed"}
                    </Badge>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="upcoming">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Upcoming Deadlines</CardTitle>
              <CardDescription>Modules due in the next 7 days</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                No deadlines in the next 7 days.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
