import { Car } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";

export default function Header() {
  return (
    <header className="fixed top-0 h-[80px] z-50 w-full border-b border-border/50 bg-background/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <Car className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="font-mono text-lg font-bold tracking-tight text-foreground">
            KmViavel
          </span>
        </Link>

        <nav className="flex items-center gap-8">
          <Link
            href="#problema"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <span>O Problema</span>
          </Link>
          <Link
            href="#planos"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <span>Planos</span>
          </Link>
          <Button
            size="sm"
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            asChild
          >
            <Link href="/basic/calculate">Calcular agora</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
