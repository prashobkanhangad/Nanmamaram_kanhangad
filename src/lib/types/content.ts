export type PublishStatus = "draft" | "published";
export type DonationStatus = "pending" | "received" | "failed";
export type DonationType = "one-time" | "monthly" | "meal-sponsor" | "bank-transfer";

export type InitiativeRecord = {
  id: string;
  title: string;
  highlight: string;
  description: string;
  stat: string;
  status: PublishStatus;
  updatedAt: string;
  image: string;
};

export type StoryRecord = {
  id: string;
  title: string;
  excerpt: string;
  program: string;
  place: string;
  date: string;
  status: PublishStatus;
  featured: boolean;
  image: string;
};

export type GalleryRecord = {
  id: string;
  alt: string;
  category: string;
  status: PublishStatus;
  image: string;
  uploadedAt: string;
};

export type DonationRecord = {
  id: string;
  donorName: string;
  email: string;
  phone: string;
  amount: number;
  type: DonationType;
  purpose: string;
  status: DonationStatus;
  date: string;
  note?: string;
};

export type InitiativeRow = {
  id: string;
  title: string;
  highlight: string;
  description: string;
  stat: string;
  status: PublishStatus;
  image_url: string;
  updated_at: string;
  created_at: string;
};

export type StoryRow = {
  id: string;
  title: string;
  excerpt: string;
  program: string;
  place: string;
  date_label: string;
  status: PublishStatus;
  featured: boolean;
  image_url: string;
  updated_at: string;
  created_at: string;
};

export type GalleryRow = {
  id: string;
  alt: string;
  category: string;
  status: PublishStatus;
  image_url: string;
  uploaded_at: string;
  created_at: string;
};

export type DonationRow = {
  id: string;
  donor_name: string;
  email: string;
  phone: string;
  amount: number | string;
  type: DonationType;
  purpose: string;
  status: DonationStatus;
  note: string;
  donated_at: string;
  created_at: string;
};

export function mapInitiative(row: InitiativeRow): InitiativeRecord {
  return {
    id: row.id,
    title: row.title,
    highlight: row.highlight,
    description: row.description,
    stat: row.stat,
    status: row.status,
    updatedAt: row.updated_at.slice(0, 10),
    image: row.image_url,
  };
}

export function mapStory(row: StoryRow): StoryRecord {
  return {
    id: row.id,
    title: row.title,
    excerpt: row.excerpt,
    program: row.program,
    place: row.place,
    date: row.date_label,
    status: row.status,
    featured: row.featured,
    image: row.image_url,
  };
}

export function mapGallery(row: GalleryRow): GalleryRecord {
  return {
    id: row.id,
    alt: row.alt,
    category: row.category,
    status: row.status,
    image: row.image_url,
    uploadedAt: row.uploaded_at,
  };
}

export function mapDonation(row: DonationRow): DonationRecord {
  return {
    id: row.id,
    donorName: row.donor_name,
    email: row.email,
    phone: row.phone,
    amount: Number(row.amount),
    type: row.type,
    purpose: row.purpose,
    status: row.status,
    date: row.donated_at,
    note: row.note || undefined,
  };
}
