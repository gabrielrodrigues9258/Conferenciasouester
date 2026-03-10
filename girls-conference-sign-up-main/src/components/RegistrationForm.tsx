import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { CreditCard, QrCode } from "lucide-react";

type PaymentMethod = "pix" | "cartao";

const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    nome: "",
    idade: "",
    email: "",
    telefone: "",
    igreja: "",
  });
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("pix");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.nome.trim() || !formData.email.trim() || !formData.telefone.trim()) {
      toast.error("Por favor, preencha todos os campos obrigatórios.");
      return;
    }

    setIsSubmitting(true);

    // Simulate submission — will be replaced with Stripe integration
    setTimeout(() => {
      toast.success("Inscrição realizada com sucesso! 🎉", {
        description: "Em breve você receberá um e-mail de confirmação.",
      });
      setFormData({ nome: "", idade: "", email: "", telefone: "", igreja: "" });
      setIsSubmitting(false);
    }, 1200);
  };

  return (
    <section id="inscricao" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-lg mx-auto relative z-10">
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-[0.25em] text-accent mb-3 font-body">
            Garanta sua Vaga
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            Inscrição
          </h2>
          <p className="text-muted-foreground">
            Preencha o formulário e realize o pagamento de <strong className="text-foreground">R$ 30,00</strong> para garantir sua vaga.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-card rounded-3xl p-8 md:p-10 space-y-6"
          style={{ boxShadow: "var(--shadow-soft)" }}
        >
          <div className="space-y-2">
            <Label htmlFor="nome" className="text-foreground font-medium">
              Nome Completo *
            </Label>
            <Input
              id="nome"
              name="nome"
              value={formData.nome}
              onChange={handleChange}
              placeholder="Seu nome completo"
              className="rounded-xl border-input bg-background py-5"
              maxLength={100}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="idade" className="text-foreground font-medium">
                Idade
              </Label>
              <Input
                id="idade"
                name="idade"
                value={formData.idade}
                onChange={handleChange}
                placeholder="Ex: 16"
                className="rounded-xl border-input bg-background py-5"
                maxLength={3}
                type="number"
                min={10}
                max={99}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="telefone" className="text-foreground font-medium">
                Telefone *
              </Label>
              <Input
                id="telefone"
                name="telefone"
                value={formData.telefone}
                onChange={handleChange}
                placeholder="(00) 00000-0000"
                className="rounded-xl border-input bg-background py-5"
                maxLength={20}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-foreground font-medium">
              E-mail *
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="seu@email.com"
              className="rounded-xl border-input bg-background py-5"
              maxLength={255}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="igreja" className="text-foreground font-medium">
              Igreja
            </Label>
            <Input
              id="igreja"
              name="igreja"
              value={formData.igreja}
              onChange={handleChange}
              placeholder="Nome da sua igreja"
              className="rounded-xl border-input bg-background py-5"
              maxLength={100}
            />
          </div>

          {/* Payment Method Selection */}
          <div className="space-y-3">
            <Label className="text-foreground font-medium">Forma de Pagamento *</Label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPaymentMethod("pix")}
                className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-200 ${
                  paymentMethod === "pix"
                    ? "border-primary bg-primary/5"
                    : "border-input bg-background hover:border-primary/40"
                }`}
              >
                <QrCode className={`w-5 h-5 ${paymentMethod === "pix" ? "text-primary" : "text-muted-foreground"}`} />
                <span className={`text-sm font-medium ${paymentMethod === "pix" ? "text-foreground" : "text-muted-foreground"}`}>
                  Pix
                </span>
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod("cartao")}
                className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-200 ${
                  paymentMethod === "cartao"
                    ? "border-primary bg-primary/5"
                    : "border-input bg-background hover:border-primary/40"
                }`}
              >
                <CreditCard className={`w-5 h-5 ${paymentMethod === "cartao" ? "text-primary" : "text-muted-foreground"}`} />
                <span className={`text-sm font-medium ${paymentMethod === "cartao" ? "text-foreground" : "text-muted-foreground"}`}>
                  Cartão
                </span>
              </button>
            </div>
          </div>

          {/* Payment info */}
          <div className="bg-secondary/50 rounded-xl p-4 text-center">
            <p className="text-sm text-muted-foreground mb-1">Valor da inscrição</p>
            <p className="text-2xl font-bold text-foreground">R$ 30,00</p>
            <p className="text-xs text-muted-foreground mt-1">
              {paymentMethod === "pix" ? "Pagamento instantâneo via Pix" : "Crédito ou débito"}
            </p>
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-6 text-base rounded-full bg-primary text-primary-foreground hover:opacity-90 transition-all duration-300 shadow-lg"
          >
            {isSubmitting ? "Processando..." : "Pagar e Confirmar Inscrição"}
          </Button>

          <p className="text-xs text-center text-muted-foreground">
            * Campos obrigatórios. Pagamento processado de forma segura.
          </p>
        </form>
      </div>
    </section>
  );
};

export default RegistrationForm;
