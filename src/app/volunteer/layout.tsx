import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Volunteer",
  description:
    "Join 1,200+ volunteers serving Kerala. Skill-based volunteering, emergency response and college ambassador program.",
  openGraph: {
    title: "Volunteer with Nanmamaram",
    description: "Lend your skills, your time or your voice.",
    url: "/volunteer",
  },
  alternates: { canonical: "/volunteer" },
};

export default function VolunteerLayout({ children }: { children: React.ReactNode }) {
  return children;
}
