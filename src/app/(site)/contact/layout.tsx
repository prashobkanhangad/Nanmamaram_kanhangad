import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Nanmamaram Kanhangad Charitable Society at Kottachery, Kanhangad. Instagram @nanmamaramkanhangad. Reg. No. KSR/CA/178/2020.",
  openGraph: {
    title: "Contact Nanmamaram",
    description: "Reach the Tree of Goodness in Kottachery, Kanhangad.",
    url: "/contact",
  },
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
