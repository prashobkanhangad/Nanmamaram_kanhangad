import { assets } from "@/lib/assets";
import type {
  DonationRecord,
  GalleryRecord,
  InitiativeRecord,
  StoryRecord,
} from "@/lib/types/content";

export type {
  DonationRecord,
  GalleryRecord,
  InitiativeRecord,
  StoryRecord,
} from "@/lib/types/content";

export const mockInitiatives: InitiativeRecord[] = [
  {
    id: "init-1",
    title: "Daily Community Meal Programme",
    highlight: "Fresh, nutritious meals every afternoon.",
    description:
      "A flagship service at Kottachery Circle for homeless people, elderly living alone, migrant workers and anyone facing hunger.",
    stat: "Kottachery Circle",
    status: "published",
    updatedAt: "2026-07-28",
    image: assets.initiativeFood,
  },
  {
    id: "init-2",
    title: "Sustainable Livelihoods",
    highlight: "Small shops and micro-enterprises for lasting independence.",
    description:
      "Helps beneficiaries establish grocery shops, tea stalls and initiatives such as Wake Up, matched to health and local opportunity.",
    stat: "Self-reliance",
    status: "published",
    updatedAt: "2026-07-20",
    image: assets.heroCommunity,
  },
  {
    id: "init-3",
    title: "Healthcare & Palliative Care",
    highlight: "Emergency transport, equipment and home-based care.",
    description:
      "Wheelchairs, beds, oxygen concentrators, palliative support and hospital coordination for families in need.",
    stat: "Medical support",
    status: "published",
    updatedAt: "2026-07-15",
    image: assets.initiativeMedical,
  },
  {
    id: "init-4",
    title: "Dedicated Ambulance Support",
    highlight: "Urgent community asset for emergency transfers.",
    description:
      "Campaign to secure a dedicated ambulance for faster, safer care for accident victims and palliative patients.",
    stat: "Urgent need",
    status: "draft",
    updatedAt: "2026-08-01",
    image: assets.initiativeDisaster,
  },
];

export const mockStories: StoryRecord[] = [
  {
    id: "story-1",
    title: "Daily meals at Kottachery Circle",
    excerpt:
      "Around 50 to 60 people receive nutritious meals each afternoon — supported entirely by voluntary donations.",
    program: "Community Meals",
    place: "Kottachery, Kanhangad",
    date: "Ongoing",
    status: "published",
    featured: true,
    image: assets.initiativeFood,
  },
  {
    id: "story-2",
    title: "Livelihoods that restore independence",
    excerpt:
      "Small shops and the Wake Up initiative help people living with illness or disability earn a steady income.",
    program: "Livelihoods",
    place: "Kanhangad",
    date: "Reported 2022",
    status: "published",
    featured: false,
    image: assets.heroCommunity,
  },
  {
    id: "story-3",
    title: "Beds, oxygen and mobility at home",
    excerpt:
      "Reusable medical equipment reaches families who cannot access hospital-based care alone.",
    program: "Healthcare",
    place: "Kasaragod District",
    date: "Reported 2022",
    status: "draft",
    featured: false,
    image: assets.initiativeMedical,
  },
];

export const mockGallery: GalleryRecord[] = [
  {
    id: "gal-1",
    alt: "Community meal distribution",
    category: "Meals",
    status: "published",
    image: assets.initiativeFood,
    uploadedAt: "2026-06-12",
  },
  {
    id: "gal-2",
    alt: "Healthcare and palliative support",
    category: "Healthcare",
    status: "published",
    image: assets.initiativeMedical,
    uploadedAt: "2026-06-18",
  },
  {
    id: "gal-3",
    alt: "Volunteers and community partners",
    category: "Volunteers",
    status: "published",
    image: assets.heroCommunity,
    uploadedAt: "2026-07-02",
  },
  {
    id: "gal-4",
    alt: "Education support for students",
    category: "Education",
    status: "draft",
    image: assets.initiativeEducation,
    uploadedAt: "2026-07-22",
  },
  {
    id: "gal-5",
    alt: "Emergency and community response",
    category: "Emergency",
    status: "published",
    image: assets.initiativeDisaster,
    uploadedAt: "2026-07-28",
  },
  {
    id: "gal-6",
    alt: "Families rebuilding with community help",
    category: "Impact",
    status: "published",
    image: assets.story3,
    uploadedAt: "2026-08-01",
  },
];

export const mockDonations: DonationRecord[] = [
  {
    id: "don-1",
    donorName: "Priya R.",
    email: "priya.r@email.com",
    phone: "+91 98470 12345",
    amount: 5000,
    type: "one-time",
    purpose: "Daily community meals",
    status: "received",
    date: "2026-08-01",
    note: "Birthday meal sponsorship",
  },
  {
    id: "don-2",
    donorName: "Mohammed A.",
    email: "m.a.dubai@email.com",
    phone: "+971 50 123 4567",
    amount: 2500,
    type: "monthly",
    purpose: "Healthcare & palliative care",
    status: "received",
    date: "2026-07-30",
  },
  {
    id: "don-3",
    donorName: "Local business sponsor",
    email: "sponsor@localbiz.in",
    phone: "+91 98950 67890",
    amount: 10000,
    type: "bank-transfer",
    purpose: "Ambulance fund",
    status: "pending",
    date: "2026-07-29",
    note: "Awaiting bank confirmation",
  },
  {
    id: "don-4",
    donorName: "Anu K.",
    email: "anu.volunteer@email.com",
    phone: "+91 95678 43210",
    amount: 500,
    type: "meal-sponsor",
    purpose: "Daily food calendar",
    status: "received",
    date: "2026-07-28",
  },
  {
    id: "don-5",
    donorName: "Anonymous",
    email: "—",
    phone: "—",
    amount: 1000,
    type: "one-time",
    purpose: "General fund",
    status: "failed",
    date: "2026-07-25",
    note: "UPI timeout",
  },
  {
    id: "don-6",
    donorName: "Fathima S.",
    email: "fathima@email.com",
    phone: "+91 94470 99887",
    amount: 15000,
    type: "bank-transfer",
    purpose: "Livelihood project",
    status: "received",
    date: "2026-07-20",
  },
];
