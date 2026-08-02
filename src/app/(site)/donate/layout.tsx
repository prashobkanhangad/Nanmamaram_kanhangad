import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Support Nanmamaram Kanhangad Charitable Society — donate towards daily meals, ambulance support, medical care, livelihoods and education. UPI: nanmamaram@sib",
  openGraph: {
    title: "Donate to Nanmamaram",
    description: "Support the Tree of Goodness in Kanhangad, Kasaragod.",
    url: "/donate",
  },
  alternates: { canonical: "/donate" },
};

export default function DonateLayout({ children }: { children: React.ReactNode }) {
  return children;
}
