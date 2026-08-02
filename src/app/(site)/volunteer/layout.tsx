import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Volunteer",
  description:
    "Join Nanmamaram’s volunteer-led network — daily meals, healthcare support, livelihoods, education and environmental action in Kanhangad.",
  openGraph: {
    title: "Volunteer with Nanmamaram",
    description: "Give time, skills or resources to the Tree of Goodness.",
    url: "/volunteer",
  },
  alternates: { canonical: "/volunteer" },
};

export default function VolunteerLayout({ children }: { children: React.ReactNode }) {
  return children;
}
