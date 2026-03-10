import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import RegistrationForm from "@/components/RegistrationForm";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <AboutSection />
      <RegistrationForm />
      <Footer />
    </div>
  );
};

export default Index;
