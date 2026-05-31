import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Make a one-time or monthly donation. Sponsor meals, medical care or education. 80G tax-eligible. Secure UPI & card payments.",
  openGraph: {
    title: "Donate to Nanmamaram",
    description: "Sponsor meals, medical care and education across Kerala.",
    url: "/donate",
  },
  alternates: { canonical: "/donate" },
};

export default function DonateLayout({ children }: { children: React.ReactNode }) {
  return children;
}
