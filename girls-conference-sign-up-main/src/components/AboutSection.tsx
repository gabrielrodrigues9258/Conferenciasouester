import { Heart, Users, BookOpen, Music } from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "Palavra de Deus",
    description: "Estudos bíblicos profundos e inspiradores sobre a vida da mulher cristã.",
  },
  {
    icon: Heart,
    title: "Adoração",
    description: "Momentos de louvor e adoração que tocam o coração e renovam a alma.",
  },
  {
    icon: Users,
    title: "Comunhão",
    description: "Fortaleça amizades e crie laços com outras jovens que amam a Deus.",
  },
  {
    icon: Music,
    title: "Louvor & Workshop",
    description: "Oficinas criativas e momentos de louvor com bandas convidadas.",
  },
];

const AboutSection = () => {
  return (
    <section id="sobre" className="py-24 px-6 bg-secondary/50">
      <div className="max-w-5xl mx-auto text-center">
        <p className="text-sm uppercase tracking-[0.25em] text-accent mb-3 font-body">
          Sobre o Evento
        </p>
        <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-6">
          O que te espera
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto mb-16 text-lg leading-relaxed">
          Um dia inteiro dedicado a fortalecer a fé, celebrar a identidade feminina em Cristo
          e viver momentos inesquecíveis na presença de Deus.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-card rounded-2xl p-8 text-center transition-all duration-300 hover:-translate-y-1"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
