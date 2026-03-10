import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-10 px-6 bg-secondary/50 border-t border-border">
      <div className="max-w-5xl mx-auto text-center">
        <p className="font-display text-lg font-semibold text-foreground mb-2">
          Sou Ester — Conferência de Meninas 2026
        </p>
        <p className="text-sm text-muted-foreground mb-1">
          ADEB 307 • 20 de Junho de 2026
        </p>
        <p className="text-sm text-muted-foreground flex items-center justify-center gap-1">
          Feito com <Heart className="w-3.5 h-3.5 text-primary fill-primary" /> para a glória de Deus
        </p>
      </div>
    </footer>
  );
};

export default Footer;
