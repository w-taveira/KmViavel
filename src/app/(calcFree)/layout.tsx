import Footer from "@/components/footer";
import Header from "@/components/header";
import { ReactNode } from "react";

export default function FreeLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 pt-[80px] min-h-screen bg-background text-foreground">
        {children}
      </main>
      <Footer />
    </div>
  );
}
