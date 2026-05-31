import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Visit our Kanhangad office, send a message, or call the 24/7 emergency helpline.",
  openGraph: {
    title: "Contact Nanmamaram",
    description: "Get in touch with our Kanhangad team.",
    url: "/contact",
  },
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
