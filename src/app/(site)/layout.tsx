import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { FloatingDonate } from "@/components/site/FloatingDonate";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <FloatingDonate />
    </div>
  );
}
