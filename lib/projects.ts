export type Project = {
  title: string;
  slug: string;
  location: string;
  excerpt: string;
  description: string;
  images: string[];
  beforeImage: string;
  afterImage: string;
  status?: "ongoing";
  highlightLine?: string;
  facts?: {
    estimateAmount?: string;
    agreementValue?: string;
    valueOfWorkDone?: string;
    completionDate?: string;
  };
};

export const projects: Project[] = [
  {
    title: "VOC Port Authority",
    slug: "voc-port-authority-stadium",
    location: "Tuticorin, Tamil Nadu",
    excerpt: "Development of Outdoor Stadium and ancillary sports facilities.",
    description:
      "Development of Outdoor Stadium and ancillary sports facilities for VOC Port Authority at Tuticorin, Tamil Nadu.",
    status: "ongoing",
    highlightLine: "₹60 Cr Project",
    images: [
      "/Assets/VOC/IMG_8483.PNG",
      "/Assets/VOC/IMG_8481.PNG",
      "/Assets/VOC/IMG_8482.PNG",
    ],
    beforeImage:
      "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?w=1200&q=80",
    afterImage:
      "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=1200&q=80",
    facts: {
      estimateAmount: "₹60 Cr",
      completionDate: "Ongoing",
    },
  },
  {
    title: "TNUHDB, Tiruttani",
    slug: "tnuhdb-tiruttani",
    location: "Tiruttani, Tamil Nadu",
    excerpt:
      "Construction of 768 tenements (G+5) with full site development and services.",
    description:
      "Construction of 768 tenements (G+5) including water supply, sanitation, electrification, and development works at Arungulam Village under HFA.",
    facts: {
      valueOfWorkDone: "Rs. 68 Cr",
      completionDate: "23 April 2024",
    },
    images: [
      "/Assets/Tiruttani/WhatsApp Image 2026-03-31 at 9.32.28 PM (1).jpeg",
      "/Assets/Tiruttani/WhatsApp Image 2026-03-31 at 9.32.28 PM.jpeg",
      "/Assets/Tiruttani/card-image-tiruttani.png",
      "/Assets/Tiruttani/63673ae9-d86c-44ac-8f9f-2e9851abc58f.pdf_20260331_160647472_2633658503987125132.png",
      "/Assets/Tiruttani/63673ae9-d86c-44ac-8f9f-2e9851abc58f.pdf_20260331_160649295_5386396312899111091.png",
      "/Assets/Tiruttani/63673ae9-d86c-44ac-8f9f-2e9851abc58f.pdf_20260331_160650952_4995926841131604872.png",
    ],
    beforeImage:
      "https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?w=1200&q=80",
    afterImage:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1200&q=80",
  },
  {
    title: "TNUHDB, Sulur (Phase III)",
    slug: "tnuhdb-sulur-phase-iii",
    location: "Sulur, Coimbatore, Tamil Nadu",
    excerpt:
      "Construction of 528 tenements (G+3) with full services and development works under HFA.",
    description:
      "Construction of 528 tenements (G+3 Storied) including internal and external water supply, sanitary and electrification arrangements with necessary development works at Sulur Phase - III in Sulur TP of Coimbatore AHP in HFA.",
    facts: {
      valueOfWorkDone: "Rs. 36.47 Cr",
      completionDate: "01 Sept 2020",
    },
    images: [
      "/Assets/Sulur/card.jpeg?v=1",
      "/Assets/Sulur/IMG_8478.JPG.jpeg?v=1",
      "/Assets/Sulur/IMG_8480.JPG.jpeg?v=1",
      "/Assets/Sulur/IMG_8477.JPG.jpeg?v=1",
    ],
    beforeImage:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80",
    afterImage:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1200&q=80",
  },
  {
    title: "Rajapalayam",
    slug: "rajapalayam-864-units",
    location: "Rajapalayam, Tamil Nadu",
    excerpt: "Construction of 864 tenements (G+5) with essential services and infrastructure.",
    description:
      "TNUHDB, Rajapalayam — South, North & PH II. Construction of 864 tenements (G+5) including internal/external water supply, sanitation, electrification, and allied development works under HFA.",
    facts: {
      valueOfWorkDone: "Rs. 63 Cr",
      completionDate: "28 Feb 2023",
    },
    images: [
      "/Assets/Rajapalayam/WhatsApp Image 2026-03-31 at 8.29.48 PM.jpeg",
      "/Assets/Rajapalayam/WhatsApp Image 2026-03-31 at 8.29.49 PM (1).jpeg",
      "/Assets/Rajapalayam/WhatsApp Image 2026-03-31 at 8.29.49 PM.jpeg",
      "/Assets/Rajapalayam/WhatsApp Image 2026-03-31 at 8.29.45 PM.jpeg",
      "/Assets/Rajapalayam/WhatsApp Image 2026-03-31 at 8.29.46 PM.jpeg",
      "/Assets/Rajapalayam/WhatsApp Image 2026-03-31 at 8.29.48 PM (1).jpeg",
    ],
    beforeImage:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&q=80",
    afterImage:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80",
  },
  {
    title: "Trade Centre, Tirunelveli",
    slug: "trade-centre-tirunelveli",
    location: "Tirunelveli, Tamil Nadu",
    excerpt: "Institutional-grade commercial facility with robust services and public circulation.",
    description:
      "Development of Trade Center at S.N. High Road in Tirunelveli Corporation. Civil works, services integration, and coordinated site development for public and institutional use.",
    facts: {
      valueOfWorkDone: "Rs. 56 Cr",
      completionDate: "31 March 2023",
    },
    images: [
      "/Assets/Tirunelveli/IMG_8462.JPG.jpeg",
      "/Assets/Tirunelveli/IMG_8458.JPG.jpeg",
      "/Assets/Tirunelveli/image1.jpeg",
      "/Assets/Tirunelveli/image2.jpeg",
    ],
    beforeImage:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80",
    afterImage:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80",
  },
  {
    title: "Palayamkottai Mall & MLCP",
    slug: "palayamkottai-mall-mlcp",
    location: "Palayamkottai, Tamil Nadu",
    excerpt: "Retail + multi-level car parking (MLCP) with coordinated structural and service works.",
    description:
      "Palayamkottai Mall and MLCP, Tirunelveli — Mall I, Mall II & MLCP. Construction of retail facilities with integrated multi-level car parking, including structural execution, services coordination, and site works for safe, efficient circulation.",
    facts: {
      valueOfWorkDone: "Rs. 39 Cr",
      completionDate: "12 Feb 2024",
    },
    images: [
      "/Assets/Palayamkottai/Card-image.jpeg",
      "/Assets/Palayamkottai/IMG_8408.JPG.jpeg",
      "/Assets/Palayamkottai/IMG_8407.JPG.jpeg",
    ],
    beforeImage:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&q=80",
    afterImage:
      "https://images.unsplash.com/photo-1600210492493-094691b3bcc7?w=1200&q=80",
  },
  {
    title: "Palladam Hi-Tech Park",
    slug: "palladam-hi-tech-park-432-units",
    location: "Palladam, Tamil Nadu",
    excerpt: "Construction of 432 tenements (G+5) with complete infrastructure and services.",
    description:
      "Construction of 432 tenements (G+8) including internal and external water supply, sanitary and electrification arrangements with necessary development works at HI-TECH PARK NAGAR in Palladam Taluk of Tiruppur district under HFA.",
    facts: {
      valueOfWorkDone: "Rs. 29 Cr",
      completionDate: "06 June 2024",
    },
    images: [
      "/Assets/Palladam/card-image.jpeg",
      "/Assets/Palladam/IMG_20240523_123323.jpg.jpeg",
      "/Assets/Palladam/IMG_20240523_123725.jpg.jpeg",
      "/Assets/Palladam/IMG_20240523_123737.jpg.jpeg",
      "/Assets/Palladam/IMG_20240523_123819.jpg.jpeg",
    ],
    beforeImage:
      "https://images.unsplash.com/photo-1582266250115-1b8da619850d?w=1200&q=80",
    afterImage:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1200&q=80",
  },
  {
    title: "HR&CE, Tiruchendur",
    slug: "hrce-tiruchendur-infrastructure",
    location: "Thiruchendur, Thoothukudi District, Tamil Nadu",
    excerpt:
      "Redevelopment of infrastructure facilities around Arulmigu Subramania Swamy Temple, Thiruchendur.",
    description:
      "Name of work: Redevelopment of Infra Structure Facilities around Arulmigu Subramania Swamy Temple, Thiruchendur, Thoothukudi District.",
    status: "ongoing",
    facts: {
      estimateAmount: "Rs. 118 Cr",
      valueOfWorkDone: "Rs. 80 Cr",
      completionDate: "Ongoing",
    },
    images: [
      "/Assets/Tiruchendur/WhatsApp Image 2026-03-31 at 4.45.15 PM.jpeg",
      "/Assets/Tiruchendur/card-image.png",
      "/Assets/Tiruchendur/WhatsApp Image 2026-03-31 at 4.45.12 PM.jpeg",
      "/Assets/Tiruchendur/WhatsApp Image 2026-03-31 at 4.45.18 PM.jpeg",
      "/Assets/Tiruchendur/WhatsApp Image 2026-03-31 at 4.45.20 PM.jpeg",
      "/Assets/Tiruchendur/WhatsApp Image 2026-03-31 at 4.45.22 PM.jpeg",
    ],
    beforeImage:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80",
    afterImage:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
