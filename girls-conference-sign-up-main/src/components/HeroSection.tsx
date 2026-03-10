import { Button } from "@/components/ui/button";

const HeroSection = () => {
  const scrollToRegistration = () => {
    document.getElementById("inscricao")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
      {/* Decorative pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23654321' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <p className="text-sm md:text-base uppercase tracking-[0.3em] text-muted-foreground mb-4 font-body">
          Conferência de Meninas 2026
        </p>
        <h1 className="font-display text-5xl md:text-7xl font-bold text-foreground leading-tight mb-6">
          Sou <span className="text-gradient-brown">Ester</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto mb-10 font-light leading-relaxed">
          Um encontro especial para jovens que desejam crescer na fé,
          fortalecer amizades e descobrir o propósito de Deus para sua vida.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button
            size="lg"
            onClick={scrollToRegistration}
            className="px-10 py-6 text-base rounded-full shadow-lg hover:shadow-xl transition-all duration-300 bg-primary text-primary-foreground hover:opacity-90"
          >
            Inscreva-se — R$ 30,00
          </Button>
        </div>

        <div className="flex flex-wrap justify-center gap-8 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <span className="font-semibold">📅</span>
            <span>20 de Junho, 2026</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold">📍</span>
            <span>ADEB 307</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold">💰</span>
            <span>R$ 30,00</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
