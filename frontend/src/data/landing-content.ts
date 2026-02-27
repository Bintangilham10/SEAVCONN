import type { Lab } from "@/context/lab-context";

export interface LandingLink {
  label: string;
  href: string;
}

export interface LandingItem {
  title: string;
  description: string;
  tag?: string;
}

export interface LandingSection {
  title: string;
  description: string;
  items: LandingItem[];
}

export interface LandingContent {
  label: string;
  shortLabel: string;
  menu: string[];
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
  };
  primarySection: LandingSection;
  secondarySection: LandingSection;
  socialLinks: LandingLink[];
  address: string;
  sourceUrl: string;
}

export const LANDING_CONTENT: Record<Lab, LandingContent> = {
  sea: {
    label: "SEA Lab",
    shortLabel: "SEA",
    menu: ["Home", "Learning", "Assistants", "Contact"],
    hero: {
      eyebrow: "Telkom University - Teknik Komputer",
      title: "Laboratorium SEA",
      description:
        "Inovasi, riset, dan pembelajaran Software Engineering and Application untuk praktikum Algoritma & Pemrograman serta Struktur Data.",
      ctaLabel: "Kunjungi SEA Website",
      ctaHref: "https://sealab-telu.com",
    },
    primarySection: {
      title: "Sumber Belajar",
      description:
        "Berbagai sumber materi belajar dari website SEA Lab untuk membantu penguasaan konsep pemrograman.",
      items: [
        {
          title: "Video Tutorial",
          description: "Belajar melalui tutorial video YouTube.",
        },
        {
          title: "Modul",
          description: "Materi terstruktur untuk praktik dan pendalaman konsep.",
        },
        {
          title: "Grup Komunitas",
          description: "Berbagi informasi dan diskusi lewat komunitas WhatsApp.",
        },
      ],
    },
    secondarySection: {
      title: "Assistants",
      description: "Tim asisten SEA Lab (Generation 10) dari website resmi.",
      items: [
        {
          title: "Faris Aryaputra",
          tag: "Kordas",
          description: "Koordinator asisten laboratorium.",
        },
        {
          title: "Alvin Virajaya",
          tag: "Wakordas",
          description: "Wakil koordinator asisten.",
        },
        {
          title: "Muhammad Faiz Rohadi",
          tag: "Sekretaris",
          description: "Penanggung jawab administrasi asisten.",
        },
        {
          title: "Raditya Satria Pratama",
          tag: "Bendahara",
          description: "Penanggung jawab pengelolaan keuangan tim.",
        },
      ],
    },
    socialLinks: [
      {
        label: "Instagram",
        href: "https://www.instagram.com/sea.laboratory",
      },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/company/sea-laboratory",
      },
      {
        label: "LINE",
        href: "https://line.me/R/ti/p/%40748waapd",
      },
    ],
    address:
      "Telkom University Landmark Tower TULT-14.05 CL SEA, Bandung, West Java 40257.",
    sourceUrl: "https://sealab-telu.com",
  },
  evconn: {
    label: "EVCONN Lab",
    shortLabel: "EVCONN",
    menu: ["Home", "Profil Prodi", "Akademik", "Laboratorium", "Riset"],
    hero: {
      eyebrow: "BCE Telkom University - Lab Riset",
      title: "Everything Connected (EvConn)",
      description:
        "Lab riset bidang jaringan di ruang N201 dengan fokus utama pada VANET dan ekosistem perangkat terhubung.",
      ctaLabel: "Kunjungi Halaman EVCONN",
      ctaHref: "https://bce.telkomuniversity.ac.id/laboratorium/lab-riset/",
    },
    primarySection: {
      title: "Fokus Riset EVCONN",
      description:
        "Ringkasan konten EVCONN pada halaman Lab Riset BCE Telkom University.",
      items: [
        {
          title: "Vanet",
          description:
            "Fokus riset utama untuk komunikasi antarkendaraan dan infrastruktur jaringan cerdas.",
        },
        {
          title: "Jaringan Terhubung",
          description:
            "Pengembangan sistem komunikasi untuk kebutuhan connected systems.",
        },
        {
          title: "Eksperimen Infrastruktur",
          description:
            "Validasi performa dan keandalan sistem jaringan pada lingkungan riset.",
        },
      ],
    },
    secondarySection: {
      title: "Fasilitas Lab",
      description:
        "Inventaris utama EVCONN untuk mendukung kegiatan pembelajaran dan riset.",
      items: [
        {
          title: "Komputer & Laptop",
          description: "Perangkat komputasi untuk eksperimen dan simulasi.",
        },
        {
          title: "Perangkat Jaringan",
          description:
            "Switch, router, dan perangkat jaringan lainnya untuk pengujian.",
        },
        {
          title: "Ruang Lab N201",
          description:
            "Ruang riset khusus EVCONN untuk aktivitas praktikum dan project.",
        },
      ],
    },
    socialLinks: [
      {
        label: "Website BCE",
        href: "https://bce.telkomuniversity.ac.id",
      },
      {
        label: "Lab Riset",
        href: "https://bce.telkomuniversity.ac.id/laboratorium/lab-riset/",
      },
      {
        label: "Email",
        href: "mailto:info@telkomuniversity.ac.id",
      },
    ],
    address:
      "Gedung Panambulai Lt. 2, Jl. Telekomunikasi Terusan Buah Batu, Bandung 40257, Indonesia.",
    sourceUrl: "https://bce.telkomuniversity.ac.id/laboratorium/lab-riset/",
  },
};
