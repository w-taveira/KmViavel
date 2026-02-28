import { Car } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary">
            <Car className="h-3.5 w-3.5 text-primary-foreground" />
          </div>
          <span className="font-mono text-sm font-bold tracking-tight text-foreground">
            KmViavel
          </span>
        </div>

        <nav className="flex flex-wrap justify-center gap-6">
          <Link
            href="#problema"
            className="text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            O Problema
          </Link>
          <Link
            href="#planos"
            className="text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            Planos
          </Link>
          <Link
            href="#"
            className="text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            Termos de Uso
          </Link>
          <Link
            href="#"
            className="text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            Privacidade
          </Link>
        </nav>

        <p className="text-xs text-muted-foreground">
          {"KmViavel \u00A9 2026. Todos os direitos reservados."}
        </p>
      </div>
    </footer>
  );
}
