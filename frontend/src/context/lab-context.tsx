"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";

export type Lab = "sea" | "evconn";

const LAB_STORAGE_KEY = "seavconn:activeLab";

interface LabContextValue {
  activeLab: Lab;
  setActiveLab: (lab: Lab) => void;
  isSeaLab: boolean;
  isEvconnLab: boolean;
  labLabel: string;
}

const LabContext = createContext<LabContextValue | null>(null);

export function LabProvider({ children }: { children: React.ReactNode }) {
  const [activeLab, setActiveLabState] = useState<Lab>("sea");

  // Restore persisted lab on mount (client only)
  useEffect(() => {
    const stored = localStorage.getItem(LAB_STORAGE_KEY) as Lab | null;
    if (stored === "sea" || stored === "evconn") {
      setActiveLabState(stored);
    }
  }, []);

  // Sync to <html data-lab="..."> and localStorage whenever lab changes
  useEffect(() => {
    document.documentElement.setAttribute("data-lab", activeLab);
    localStorage.setItem(LAB_STORAGE_KEY, activeLab);
  }, [activeLab]);

  const setActiveLab = useCallback((lab: Lab) => {
    setActiveLabState(lab);
  }, []);

  const value: LabContextValue = {
    activeLab,
    setActiveLab,
    isSeaLab: activeLab === "sea",
    isEvconnLab: activeLab === "evconn",
    labLabel: activeLab === "sea" ? "SEA Lab" : "EVCONN Lab",
  };

  return <LabContext.Provider value={value}>{children}</LabContext.Provider>;
}

export function useLab(): LabContextValue {
  const ctx = useContext(LabContext);
  if (!ctx) {
    throw new Error("useLab must be used inside <LabProvider>");
  }
  return ctx;
}
