import type { Lab } from "@/context/lab-context";

export interface Module {
  id: string;
  title: string;
  description: string;
  lab: Lab;
  status: "active" | "draft" | "archived";
  week: number;
}

export const MODULES: Module[] = [
  // SEA modules
  {
    id: "sea-01",
    title: "Introduction to Software Architecture",
    description:
      "Overview of architectural styles: monolith, microservices, serverless.",
    lab: "sea",
    status: "active",
    week: 1,
  },
  {
    id: "sea-02",
    title: "Domain-Driven Design Fundamentals",
    description: "Bounded contexts, aggregates, and domain events.",
    lab: "sea",
    status: "active",
    week: 2,
  },
  {
    id: "sea-03",
    title: "API Design & REST Contracts",
    description: "OpenAPI specification, versioning, and contract testing.",
    lab: "sea",
    status: "active",
    week: 3,
  },
  {
    id: "sea-04",
    title: "CI/CD Pipelines",
    description:
      "Automated build, test, and deploy workflows using GitHub Actions.",
    lab: "sea",
    status: "draft",
    week: 4,
  },
  {
    id: "sea-05",
    title: "Observability & Monitoring",
    description:
      "Structured logging, distributed tracing, and metrics dashboards.",
    lab: "sea",
    status: "draft",
    week: 5,
  },

  // EVCONN modules
  {
    id: "ev-01",
    title: "Embedded Systems Fundamentals",
    description: "GPIO, interrupts, timers, and real-time scheduling.",
    lab: "evconn",
    status: "active",
    week: 1,
  },
  {
    id: "ev-02",
    title: "MQTT & IoT Protocols",
    description:
      "Publish/subscribe patterns, QoS levels, and broker configuration.",
    lab: "evconn",
    status: "active",
    week: 2,
  },
  {
    id: "ev-03",
    title: "CAN Bus & Vehicle Networks",
    description: "CAN frames, arbitration, OBD-II, and UDS protocol.",
    lab: "evconn",
    status: "active",
    week: 3,
  },
  {
    id: "ev-04",
    title: "Automotive Ethernet & DoIP",
    description: "100BASE-T1, SOME/IP, and Diagnostics over IP.",
    lab: "evconn",
    status: "draft",
    week: 4,
  },
  {
    id: "ev-05",
    title: "OTA Update Systems",
    description:
      "Secure over-the-air firmware delivery and rollback strategies.",
    lab: "evconn",
    status: "draft",
    week: 5,
  },
];

export function getModulesByLab(lab: Lab): Module[] {
  return MODULES.filter((m) => m.lab === lab);
}
