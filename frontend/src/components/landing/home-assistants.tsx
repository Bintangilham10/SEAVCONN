"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  animate,
  AnimatePresence,
} from "framer-motion";
import Image from "next/image";
import { Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AssistantMember {
  id: number;
  name: string;
  role: string;

  category: "core" | "practicum" | "research" | "inventory";
  desc: string;
  avatar: string;
  socials: { instagram?: string };
}

interface CharacterPopup {
  id: number;
  image: string;
  name: string;
  position: number;
}

const assistants: AssistantMember[] = [
  {
    id: 1,
    name: "Faris Aryaputra",
    role: "Kordas",
    category: "core",
    desc: "Koordinator asisten.",
    avatar: "/SEA/asisten/generation10/faris.png",
    socials: { instagram: "https://instagram.com/miraieeu/" },
  },
  {
    id: 2,
    name: "Alvin Virajaya",
    role: "Wakordas",
    category: "core",
    desc: "Wakil koordinator.",
    avatar: "/SEA/asisten/generation10/alvin.png",
    socials: { instagram: "https://instagram.com/vin.4_/" },
  },
  {
    id: 3,
    name: "Muhammad Faiz Rohadi",
    role: "Sekretaris",
    category: "core",
    desc: "Sekretaris administrasi.",
    avatar: "/SEA/asisten/generation10/faiz.png",
    socials: { instagram: "https://instagram.com/faiz.rohadi/" },
  },
  {
    id: 4,
    name: "Raditya Satria Pratama",
    role: "Bendahara",
    category: "core",
    desc: "Bendahara.",
    avatar: "/SEA/asisten/generation10/radit.png",
    socials: { instagram: "https://www.instagram.com/adittttsp/" },
  },
  {
    id: 5,
    name: "Alif Akbar Arraiyan",
    role: "Koordinator Praktikum",
    category: "practicum",
    desc: "Koordinator praktikum.",
    avatar: "/SEA/asisten/generation10/alif.png",
    socials: { instagram: "https://instagram.com/relyf_/" },
  },
  {
    id: 6,
    name: "Putra Banindya Kinanta Erlangga",
    role: "Asisten Praktikum",
    category: "practicum",
    desc: "Asisten praktikum.",
    avatar: "/SEA/asisten/generation10/putra.png",
    socials: { instagram: "https://www.instagram.com/pbanindya/" },
  },
  {
    id: 7,
    name: "Rafie Syahreza Ramadhan",
    role: "Asisten Praktikum",
    category: "practicum",
    desc: "Asisten praktikum.",
    avatar: "/SEA/asisten/generation10/rafie.png",
    socials: { instagram: "https://instagram.com/ascendxd_" },
  },
  {
    id: 8,
    name: "Muhammad Al Qarnie",
    role: "Asisten Praktikum",
    category: "practicum",
    desc: "Asisten praktikum.",
    avatar: "/SEA/asisten/generation10/qarnie.png",
    socials: { instagram: "https://instagram.com/" },
  },
  {
    id: 9,
    name: "Rahmad Hamdi Siregar",
    role: "Asisten Praktikum",
    category: "practicum",
    desc: "Asisten praktikum (teknis).",
    avatar: "/SEA/asisten/generation10/rahmad.png",
    socials: { instagram: "https://www.instagram.com/rhamdi_sir/" },
  },
  {
    id: 10,
    name: "Fahmi Husaini Umbara",
    role: "Koordinator PR",
    category: "inventory",
    desc: "Koordinator PR.",
    avatar: "/SEA/asisten/generation10/fahmi.png",
    socials: { instagram: "https://instagram.com/fahmiii.u/" },
  },
  {
    id: 11,
    name: "Tarannia Raisha Putri",
    role: "Asisten PR",
    category: "inventory",
    desc: "Asisten PR.",
    avatar: "/SEA/asisten/generation10/tarania.png",
    socials: { instagram: "https://www.instagram.com/taraanrp/" },
  },
  {
    id: 12,
    name: "Danurkholis",
    role: "Koordinator Inventaris",
    category: "inventory",
    desc: "Koordinator inventaris.",
    avatar: "/SEA/asisten/generation10/danu.png",
    socials: { instagram: "https://www.instagram.com/danu.aml/" },
  },
  {
    id: 13,
    name: "Daffa Hermansyah",
    role: "Asisten Inventaris",
    category: "inventory",
    desc: "Asisten inventaris.",
    avatar: "/SEA/asisten/generation10/daffa.png",
    socials: { instagram: "https://www.instagram.com/daffa_herman/" },
  },
  {
    id: 14,
    name: "Inigo Fajar Muhammad B.S",
    role: "Koordinator Riset",
    category: "research",
    desc: "Koordinator riset.",
    avatar: "/SEA/asisten/generation10/inigo.png",
    socials: { instagram: "https://instagram.com/oginistuff/" },
  },
  {
    id: 15,
    name: "Farid Yusron Syabani",
    role: "Asisten Riset",
    category: "research",
    desc: "Asisten riset.",
    avatar: "/SEA/asisten/generation10/farid.png",
    socials: { instagram: "https://instagram.com/faridyss_/" },
  },
  {
    id: 16,
    name: "Bintang Ilham Pratama",
    role: "Asisten Riset",
    category: "research",
    desc: "Asisten riset.",
    avatar: "/SEA/asisten/generation10/bintang.png",
    socials: { instagram: "https://instagram.com/bintang.llham/" },
  },
];

const AVAILABLE_GENERATIONS = [8, 9, 10];

const assistantsGen8: AssistantMember[] = [
  {
    id: 307,
    name: "Faraday Barr Fatahillah",
    role: "Leader of Laboratory Assistant",
    category: "core",
    desc: "Pemimpin asisten laboratorium.",
    avatar: "/SEA/asisten/generation8/faraday.png",
    socials: { instagram: "https://www.instagram.com/faraday.bf/" },
  },
  {
    id: 305,
    name: "Cetta Maulana",
    role: "Vice Leader of Laboratory",
    category: "core",
    desc: "Wakil pemimpin asisten laboratorium.",
    avatar: "/SEA/asisten/generation8/cetta.png",
    socials: { instagram: "https://www.instagram.com/cettamaulana_/" },
  },
  {
    id: 316,
    name: "Yohanes Yogas Herlambang",
    role: "Workshop Coordinator",
    category: "practicum",
    desc: "Koordinator workshop.",
    avatar: "/SEA/asisten/generation8/yohanes.png",
    socials: { instagram: "https://instagram.com/" },
  },
  {
    id: 301,
    name: "Aldo Nitehe Lase",
    role: "Research Coordinator",
    category: "research",
    desc: "Koordinator riset untuk generasi 8.",
    avatar: "/SEA/asisten/generation8/aldo.png",
    socials: { instagram: "https://www.instagram.com/lase_aldo/" },
  },
  {
    id: 302,
    name: "Andreas Wahyu Prayogo",
    role: "Inventory Coordinator",
    category: "inventory",
    desc: "Koordinator inventaris.",
    avatar: "/SEA/asisten/generation8/andreas.jpg",
    socials: { instagram: "https://www.instagram.com/andreewp__/" },
  },
  {
    id: 303,
    name: "Axel David",
    role: "Public Relation Coordinator",
    category: "inventory",
    desc: "Koordinator hubungan publik.",
    avatar: "/SEA/asisten/generation8/axel.jpg",
    socials: { instagram: "https://www.instagram.com/axelldvid/" },
  },
  {
    id: 304,
    name: "Azmi Taqiuddin Syah",
    role: "Treasurer",
    category: "core",
    desc: "Bendahara tim.",
    avatar: "/SEA/asisten/generation8/azmi.jpg",
    socials: { instagram: "https://instagram.com/" },
  },

  {
    id: 306,
    name: "Fadhil Dzikri Aqila",
    role: "Inventory Staff",
    category: "inventory",
    desc: "Staf inventaris dan pendataan.",
    avatar: "/SEA/asisten/generation8/fadhil.png",
    socials: { instagram: "https://instagram.com/" },
  },
  {
    id: 308,
    name: "Kinanti Aria Widaswara",
    role: "Public Relation Staff",
    category: "inventory",
    desc: "Staf humas dan komunikasi.",
    avatar: "/SEA/asisten/generation8/kinanti-aria.jpg",
    socials: { instagram: "https://instagram.com/" },
  },
  {
    id: 309,
    name: "Kinanti Rahayu Az-Zahra",
    role: "Secretary",
    category: "core",
    desc: "Sekretaris dan administrasi.",
    avatar: "/SEA/asisten/generation8/kinanti-rahayu.jpg",
    socials: { instagram: "https://instagram.com/" },
  },
  {
    id: 310,
    name: "Muhammad Abyan Ridhan Siregar",
    role: "Workshop Staff",
    category: "practicum",
    desc: "Staf workshop dan pendukung praktikum.",
    avatar: "/SEA/asisten/generation8/abyan.png",
    socials: { instagram: "https://instagram.com/" },
  },
  {
    id: 311,
    name: "Muhammad Farrel Ahadi Tama",
    role: "Inventory Staff",
    category: "inventory",
    desc: "Staf inventaris dan logistik.",
    avatar: "/SEA/asisten/generation8/farrel.jpg",
    socials: { instagram: "https://instagram.com/" },
  },
  {
    id: 312,
    name: "Panji Christoper Silalahi",
    role: "Workshop Staff",
    category: "practicum",
    desc: "Staf workshop.",
    avatar: "/SEA/asisten/generation8/panji.png",
    socials: { instagram: "https://instagram.com/" },
  },
  {
    id: 313,
    name: "Sam Alim Ramadhan",
    role: "Secretary",
    category: "core",
    desc: "Sekretaris tambahan.",
    avatar: "/SEA/asisten/generation8/sam.jpg",
    socials: { instagram: "https://instagram.com/" },
  },
  {
    id: 314,
    name: "Sef Sofa Maulanaja",
    role: "Workshop Staff",
    category: "practicum",
    desc: "Staf workshop dan teknisi.",
    avatar: "/SEA/asisten/generation8/sef.png",
    socials: { instagram: "https://instagram.com/" },
  },
  {
    id: 315,
    name: "Sulthan Nauval Abdillah",
    role: "Public Relation Staff",
    category: "inventory",
    desc: "Staf humas dan publikasi.",
    avatar: "/SEA/asisten/generation8/sulthan.jpg",
    socials: { instagram: "https://instagram.com/" },
  },
];

const assistantsGen9: AssistantMember[] = [
  {
    id: 203,
    name: "Haikal Ali",
    role: "Leader of Laboratory Assistant",
    category: "core",
    desc: "Pemimpin asisten laboratorium.",
    avatar: "/SEA/asisten/generation9/haikal.jpg",
    socials: { instagram: "https://www.instagram.com/haikal.ali_/" },
  },
  {
    id: 213,
    name: "Rahmanda Afebrio",
    role: "Vice Leader of Laboratory Assistant",
    category: "core",
    desc: "Wakil pemimpin asisten laboratorium.",
    avatar: "/SEA/asisten/generation9/afebrio.jpg",
    socials: { instagram: "https://instagram.com/" },
  },
  {
    id: 211,
    name: "Nabil De Nozyra",
    role: "Workshop Coordinator",
    category: "practicum",
    desc: "Koordinator workshop.",
    avatar: "/SEA/asisten/generation9/nabil.jpg",
    socials: { instagram: "https://instagram.com/" },
  },
  {
    id: 201,
    name: "Chandra Aulia",
    role: "Inventory Coordinator",
    category: "inventory",
    desc: "Bertanggung jawab atas inventaris.",
    avatar: "/SEA/asisten/generation9/chandra.jpg",
    socials: { instagram: "https://www.instagram.com/aulia.bach/" },
  },
  {
    id: 202,
    name: "Diedrick Darrell",
    role: "Workshop Staff",
    category: "practicum",
    desc: "Staf workshop dan pendukung teknis.",
    avatar: "/SEA/asisten/generation9/diedrick.jpg",
    socials: { instagram: "https://instagram.com/" },
  },

  {
    id: 204,
    name: "Kenneth Matthew",
    role: "Research Coordinator",
    category: "research",
    desc: "Koordinator kegiatan riset.",
    avatar: "/SEA/asisten/generation9/kenneth.jpg",
    socials: { instagram: "https://www.instagram.com/mattheewyn/" },
  },
  {
    id: 205,
    name: "Khalif Aziz Prawira",
    role: "Public Relation Coordinator",
    category: "inventory",
    desc: "Koordinator hubungan publik.",
    avatar: "/SEA/asisten/generation9/khalif.jpg",
    socials: { instagram: "https://www.instagram.com/khalprawira/" },
  },

  {
    id: 207,
    name: "M. Fajri Nur Arifin",
    role: "Public Relation Staff",
    category: "inventory",
    desc: "Staf humas dan publikasi.",
    avatar: "/SEA/asisten/generation9/arifin.jpg",
    socials: { instagram: "https://www.instagram.com/alpinpajri/" },
  },
  {
    id: 208,
    name: "M. Rafi A Syifaa N.",
    role: "Workshop Staff",
    category: "practicum",
    desc: "Staf workshop dan pendamping praktikum.",
    avatar: "/SEA/asisten/generation9/syifa.jpg",
    socials: { instagram: "https://instagram.com/" },
  },

  {
    id: 201,
    name: "Chandra Aulia",
    role: "Inventory Coordinator",
    category: "inventory",
    desc: "Bertanggung jawab atas inventaris.",
    avatar: "/SEA/asisten/generation9/chandra.jpg",
    socials: { instagram: "https://instagram.com/" },
  },
  {
    id: 202,
    name: "Diedrick Darrell",
    role: "Workshop Staff",
    category: "practicum",
    desc: "Staf workshop dan pendukung teknis.",
    avatar: "/SEA/asisten/generation9/diedrick.jpg",
    socials: { instagram: "https://instagram.com/" },
  },
  {
    id: 204,
    name: "Kenneth Matthew",
    role: "Research Coordinator",
    category: "research",
    desc: "Koordinator kegiatan riset.",
    avatar: "/SEA/asisten/generation9/kenneth.jpg",
    socials: { instagram: "https://instagram.com/" },
  },
  {
    id: 205,
    name: "Khalif Aziz Prawira",
    role: "Public Relation Coordinator",
    category: "inventory",
    desc: "Koordinator hubungan publik.",
    avatar: "/SEA/asisten/generation9/khalif.jpg",
    socials: { instagram: "https://instagram.com/" },
  },
  {
    id: 206,
    name: "Lu'luah Buhairah",
    role: "Treasurer",
    category: "core",
    desc: "Bertanggung jawab atas keuangan.",
    avatar: "/SEA/asisten/generation9/lulu.jpg",
    socials: { instagram: "https://instagram.com/" },
  },
  {
    id: 207,
    name: "M. Fajri Nur Arifin",
    role: "Public Relation Staff",
    category: "inventory",
    desc: "Staf humas dan publikasi.",
    avatar: "/SEA/asisten/generation9/arifin.jpg",
    socials: { instagram: "https://instagram.com/" },
  },
  {
    id: 208,
    name: "M. Rafi A Syifaa N.",
    role: "Workshop Staff",
    category: "practicum",
    desc: "Staf workshop dan pendamping praktikum.",
    avatar: "/SEA/asisten/generation9/syifa.jpg",
    socials: { instagram: "https://instagram.com/" },
  },

  {
    id: 212,
    name: "Nur Ihsan Hidayat",
    role: "Workshop Staff",
    category: "practicum",
    desc: "Staf workshop dan teknisi.",
    avatar: "/SEA/asisten/generation9/ihsan.jpg",
    socials: { instagram: "https://instagram.com/" },
  },

  {
    id: 214,
    name: "Rizky",
    role: "Research Coordinator",
    category: "research",
    desc: "Koordinator riset tambahan.",
    avatar: "/SEA/asisten/generation9/rizky.jpg",
    socials: { instagram: "https://instagram.com/" },
  },
  {
    id: 215,
    name: "Sahrul Ridho Firdaus",
    role: "Inventory Staff",
    category: "inventory",
    desc: "Staf inventaris dan pendataan.",
    avatar: "/SEA/asisten/generation9/sahrul.jpg",
    socials: { instagram: "https://instagram.com/" },
  },
  {
    id: 216,
    name: "Salma Zanuba",
    role: "Secretary",
    category: "core",
    desc: "Sekretaris tambahan.",
    avatar: "/SEA/asisten/generation9/salma.jpg",
    socials: { instagram: "https://instagram.com/" },
  },
];

const categories = [
  { key: "core", label: "CORE" },
  { key: "practicum", label: "PRAKTIKUM" },
  { key: "research", label: "RISET" },

  { key: "inventory", label: "PUBLIC RELATION & INVENTARIS" },
];

const characterPopups: CharacterPopup[] = [
  {
    id: 1,
    image: "/SEA/hero.png",
    name: "SEA Hero",
    position: 0,
  },
  {
    id: 2,
    image: "/SEA/2.png",
    name: "SEA Chan",
    position: 0,
  },
  {
    id: 3,
    image: "/SEA/hero.png",
    name: "SEA Mascot",
    position: 0,
  },
  {
    id: 4,
    image: "/SEA/2.png",
    name: "SEA Helper",
    position: 0,
  },
];

export default function HomeAssistants() {
  const [selected, setSelected] = useState<string>("core");
  const [currentPopup, setCurrentPopup] = useState<CharacterPopup | null>(null);
  const [isPopupVisible, setIsPopupVisible] = useState(false);
  const x = useMotionValue(0);
  const [isDragging, setIsDragging] = useState(false);
  const [currentGeneration, setCurrentGeneration] = useState<number>(10);

  const baseAssistants =
    currentGeneration === 10
      ? assistants
      : currentGeneration === 9
        ? assistantsGen9
        : assistantsGen8;
  const filtered = baseAssistants.filter((a) => a.category === selected);
  const list = filtered.length > 0 ? filtered : baseAssistants;
  const CARD_STEP = 300;
  const enableAutoSlide = list.length > 2;
  const dragEnabled = list.length >= 2;
  const displayed = enableAutoSlide ? [...list, ...list] : list;
  const containerJustify =
    list.length === 2
      ? "justify-center"
      : enableAutoSlide
        ? "justify-start"
        : "justify-center";

  const dragConstraints = enableAutoSlide
    ? { left: -list.length * CARD_STEP, right: 0 }
    : { left: -(list.length - 1) * CARD_STEP, right: CARD_STEP };

  function handleDragEnd() {
    setTimeout(() => setIsDragging(false), 300);

    if (!enableAutoSlide && list.length === 2) {
      const cur = x.get();
      let target = 0;
      if (cur < -CARD_STEP / 2) target = -CARD_STEP;
      else if (cur > CARD_STEP / 2) target = CARD_STEP;

      animate(x, target, { type: "spring", stiffness: 200, damping: 30 });
    }
  }

  useEffect(() => {
    if (!enableAutoSlide) {
      x.set(0);
      return;
    }
    const interval = setInterval(() => {
      if (!isDragging) {
        const currentX = x.get();
        x.set(currentX - 1);
        const totalWidth = list.length * 300;
        if (currentX < -totalWidth) {
          x.set(0);
        }
      }
    }, 20);
    return () => clearInterval(interval);
  }, [x, isDragging, list.length, enableAutoSlide]);

  useEffect(() => {
    const showRandomPopup = () => {
      const randomCharacter =
        characterPopups[Math.floor(Math.random() * characterPopups.length)];

      const randomPosition = Math.floor(Math.random() * 80) + 10;

      const characterWithRandomPosition = {
        ...randomCharacter,
        position: randomPosition,
      };

      setCurrentPopup(characterWithRandomPosition);
      setIsPopupVisible(true);

      setTimeout(() => {
        setIsPopupVisible(false);
        setCurrentPopup(null);
      }, 5000);
    };

    const initialTimeout = setTimeout(showRandomPopup, 3000);

    const interval = setInterval(showRandomPopup, 20000);

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
    };
  }, []);

  return (
    <section
      id="asisten"
      className="relative w-full overflow-hidden py-20 md:py-32"
    >
      <div className="absolute inset-0 -z-10">
        <svg
          className="absolute left-0 right-0 top-0 h-20 w-full"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path
            d="M0,80 C240,40 360,120 720,100 C1080,80 1200,20 1440,60 L1440,0 L0,0 Z"
            fill={`hsl(var(--primary) / 0.05)`}
            opacity="0.9"
          />
        </svg>
        <div className="absolute inset-0 bg-gradient-to-b from-background to-primary/20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.15),transparent_70%)]" />

        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
          aria-hidden
        >
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(to bottom, rgba(255,255,255,0) 0%, hsl(var(--primary) / 0.04) 60%, hsl(var(--primary) / 0.08) 100%)`,
            }}
          />
          <svg
            className="absolute bottom-0 left-0 right-0 h-20 w-full"
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path
              d="M0,40 C240,80 360,0 720,20 C1080,40 1200,100 1440,60 L1440,120 L0,120 Z"
              fill={`hsl(var(--primary) / 0.06)`}
              opacity="0.75"
            />
          </svg>
        </div>
      </div>

      <div className="container px-4 md:px-6">
        <motion.div
          className="mb-4 lg:text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="text-base font-semibold uppercase tracking-wide text-primary">
            Assistants
          </h2>

          <p className="mt-2 text-3xl font-extrabold leading-8 tracking-tight text-foreground sm:text-4xl">
            Meet Our Brilliant People
          </p>

          <div className="mt-4 flex items-center justify-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                const idx = AVAILABLE_GENERATIONS.indexOf(currentGeneration);
                if (idx > 0)
                  setCurrentGeneration(AVAILABLE_GENERATIONS[idx - 1]);
              }}
              disabled={AVAILABLE_GENERATIONS.indexOf(currentGeneration) <= 0}
            >
              Previous
            </Button>

            <div className="min-w-[120px] text-center text-sm text-muted-foreground">
              {`Generation ${currentGeneration}`}
            </div>

            <Button
              size="sm"
              onClick={() => {
                const idx = AVAILABLE_GENERATIONS.indexOf(currentGeneration);
                if (idx >= 0 && idx < AVAILABLE_GENERATIONS.length - 1)
                  setCurrentGeneration(AVAILABLE_GENERATIONS[idx + 1]);
              }}
              disabled={
                AVAILABLE_GENERATIONS.indexOf(currentGeneration) >=
                AVAILABLE_GENERATIONS.length - 1
              }
            >
              Next
            </Button>
          </div>
        </motion.div>

        <div className="mb-6 flex justify-center">
          <div className="scrollbar-hide flex gap-3 overflow-x-auto px-2 pb-2 md:flex-wrap md:overflow-visible">
            {categories.map((cat) => {
              const active = selected === cat.key;
              return (
                <button
                  key={cat.key}
                  onClick={() => {
                    setSelected(cat.key);
                    x.set(0);
                  }}
                  className={`relative whitespace-nowrap rounded-full border px-5 py-2 text-sm font-medium transition ${
                    active
                      ? "bg-primary text-primary-foreground shadow"
                      : "bg-background/60 text-foreground hover:bg-accent"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative overflow-hidden">
          <motion.div
            className={`flex gap-8 ${dragEnabled ? "cursor-grab active:cursor-grabbing" : ""} ${containerJustify}`}
            style={{ x }}
            {...(dragEnabled
              ? {
                  drag: "x" as const,
                  dragConstraints,
                  onDragStart: () => setIsDragging(true),
                  onDragEnd: handleDragEnd,
                }
              : {})}
          >
            {displayed.map((item, index) => (
              <div
                key={`${item.id}-${index}`}
                className="relative flex w-72 flex-shrink-0 flex-col items-center overflow-hidden rounded-xl border bg-background px-6 pb-1 pt-6 text-center transition-all hover:shadow-lg"
              >
                <div className="pointer-events-none absolute inset-0 z-0">
                  <div
                    className="absolute left-[5%] top-3 h-2 w-1/2 rounded-sm bg-gradient-to-r from-blue-400/80 to-blue-600/75 opacity-95 shadow-inner"
                    style={{
                      transformOrigin: "right center",
                      transform: "rotate(18deg)",
                    }}
                  />

                  <div
                    className="absolute right-[5%] top-3 h-2 w-1/2 rounded-sm bg-gradient-to-r from-blue-400/80 to-blue-600/75 opacity-95 shadow-inner"
                    style={{
                      transformOrigin: "left center",
                      transform: "rotate(-18deg)",
                    }}
                  />
                </div>

                <div className="relative z-10 flex flex-col items-center">
                  <div className="mb-4 mt-2 flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-4 border-background bg-muted shadow-md">
                    <Image
                      src={item.avatar}
                      alt={item.name}
                      width={96}
                      height={96}
                      className="object-contain"
                      draggable={false}
                      onDragStart={(e) => e.preventDefault()}
                    />
                  </div>
                  <h4 className="z-10 -mt-1 text-base font-semibold leading-tight">
                    {item.name}
                  </h4>
                  <p className="z-10 mb-1 text-sm font-medium text-primary">
                    {item.role}
                  </p>
                  <p className="z-10 mb-2 line-clamp-3 text-xs text-muted-foreground">
                    {item.desc}
                  </p>
                  <div className="z-10 mb-2 mt-1 flex justify-center gap-4">
                    {item.socials.instagram && (
                      <a
                        href={item.socials.instagram}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Instagram ${item.name}`}
                      >
                        <Instagram className="h-5 w-5 cursor-pointer text-muted-foreground transition-colors hover:text-primary" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-br from-primary/0 via-transparent to-primary/5 opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 w-full overflow-hidden"
        aria-hidden
      >
        <svg
          className="relative -mb-1 block h-36 w-[140%]"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="assistantsWave" x1="0%" x2="100%">
              <stop offset="0%" stopColor={`hsl(var(--primary) / 0.08)`} />
              <stop offset="100%" stopColor={`hsl(var(--primary) / 0.02)`} />
            </linearGradient>
          </defs>
          <path
            fill="url(#assistantsWave)"
            d="M0,96 C240,160 480,64 720,96 C960,128 1200,192 1440,160 L1440,320 L0,320 Z"
            opacity="0.95"
          />
        </svg>
      </div>

      <AnimatePresence>
        {isPopupVisible && currentPopup && (
          <motion.div
            key={currentPopup.id}
            className="absolute bottom-0 z-30 flex flex-col items-center"
            style={{
              left: `${currentPopup.position}%`,
              transform: "translateX(-50%)",
            }}
            initial={{
              y: 100,
              opacity: 0,
              scale: 0.8,
              rotate: -10,
            }}
            animate={{
              y: -20,
              opacity: 1,
              scale: 1,
              rotate: 0,
            }}
            exit={{
              y: 100,
              opacity: 0,
              scale: 0.8,
              rotate: 10,
            }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 15,
              duration: 0.6,
            }}
          >
            <motion.div
              className="relative mb-2 cursor-pointer select-none"
              animate={{
                y: [0, -8, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              onContextMenu={(e) => {
                e.preventDefault();
                e.stopPropagation();
                return false;
              }}
              onDragStart={(e) => {
                e.preventDefault();
                e.stopPropagation();
                return false;
              }}
            >
              {/* Protected Background Image */}
              <div
                className="w-[120px] h-[120px] bg-contain bg-center bg-no-repeat drop-shadow-lg pointer-events-none select-none"
                style={{
                  backgroundImage: `url(${currentPopup.image})`,
                  userSelect: 'none',
                  WebkitUserSelect: 'none',
                  MozUserSelect: 'none',
                  msUserSelect: 'none',
                  WebkitTouchCallout: 'none',
                  WebkitTapHighlightColor: 'transparent',
                  // @ts-ignore - WebkitUserDrag is a valid CSS property
                  WebkitUserDrag: 'none',
                }}
                onContextMenu={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  return false;
                }}
                onDragStart={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  return false;
                }}
                onMouseDown={(e) => {
                  if (e.button === 2) { // Right click
                    e.preventDefault();
                    e.stopPropagation();
                    return false;
                  }
                }}
                role="img"
                aria-label={currentPopup.name}
              />
              
              {/* First Invisible Protection Layer */}
              <div
                className="absolute inset-0 w-full h-full pointer-events-none select-none"
                style={{
                  background: 'transparent',
                  userSelect: 'none',
                  WebkitUserSelect: 'none',
                  MozUserSelect: 'none',
                  msUserSelect: 'none',
                  WebkitTouchCallout: 'none',
                  WebkitTapHighlightColor: 'transparent',
                  // @ts-ignore - WebkitUserDrag is a valid CSS property
                  WebkitUserDrag: 'none',
                  zIndex: 10,
                }}
                onContextMenu={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  return false;
                }}
                onDragStart={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  return false;
                }}
              />
              
              {/* Second Invisible Protection Layer */}
              <div
                className="absolute inset-0 w-full h-full pointer-events-none select-none"
                style={{
                  background: 'transparent',
                  userSelect: 'none',
                  WebkitUserSelect: 'none',
                  MozUserSelect: 'none',
                  msUserSelect: 'none',
                  WebkitTouchCallout: 'none',
                  WebkitTapHighlightColor: 'transparent',
                  // @ts-ignore - WebkitUserDrag is a valid CSS property
                  WebkitUserDrag: 'none',
                  zIndex: 20,
                }}
                onContextMenu={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  return false;
                }}
                onDragStart={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  return false;
                }}
              />
            </motion.div>

            <motion.div
              className="relative rounded-2xl border border-border bg-white px-4 py-2 shadow-lg dark:bg-neutral-800"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.3 }}
            >
              <p className="whitespace-nowrap text-sm font-medium text-foreground">
                Hello from {currentPopup.name}! 👋
              </p>

              <div className="absolute left-1/2 top-full -translate-x-1/2">
                <div className="border-l-8 border-r-8 border-t-8 border-transparent border-t-white dark:border-t-neutral-800" />
                <div className="absolute left-1/2 top-[-9px] -translate-x-1/2 border-l-8 border-r-8 border-t-8 border-transparent border-t-border" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}


