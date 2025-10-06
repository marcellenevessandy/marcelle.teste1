import { Button } from "@/components/ui/button";
import { ArrowDown, Github, Linkedin, Mail, Download } from "lucide-react";
import avatarIllustration from "@/assets/avatar-photo.png";

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen bg-secondary/30 pt-16 sm:pt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[80vh]">
            {/* Left side - Text content */}
            <div className="space-y-6 sm:space-y-8 animate-fade-in order-2 lg:order-1">
              <div>
                <p className="text-base sm:text-lg text-muted-foreground mb-2">Olá, me chamo</p>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-foreground mb-4 sm:mb-6">
                  Marcelle Sandy
                </h1>
              </div>

              <Button 
                variant="default" 
                size="lg"
                className="bg-foreground text-background hover:bg-foreground/90 rounded-full px-6 sm:px-8"
              >
                <Download className="w-4 h-4 mr-2" />
                Download CV
              </Button>

              <div className="flex space-x-4">
                <a 
                  href="https://github.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-foreground/70 hover:text-foreground transition-smooth transform hover:scale-110"
                  aria-label="GitHub"
                >
                  <Github size={24} />
                </a>
                <a 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-foreground/70 hover:text-foreground transition-smooth transform hover:scale-110"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={24} />
                </a>
                <a 
                  href="mailto:contato@marcellesandy.com"
                  className="text-foreground/70 hover:text-foreground transition-smooth transform hover:scale-110"
                  aria-label="Email"
                >
                  <Mail size={24} />
                </a>
              </div>

              <div className="w-full h-px bg-border my-6 sm:my-8"></div>

              <div className="space-y-4 sm:space-y-6">
                <h2 className="text-xl sm:text-2xl font-heading font-semibold text-foreground">
                  Seja bem-vindo(a) ao meu Portfólio
                </h2>
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed italic">
                  Cada linha de código é um capítulo. Desenvolvo experiências digitais 
                  que <strong>contam histórias</strong> e <strong>conectam pessoas</strong>.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4 sm:pt-6">
                <Button 
                  variant="default" 
                  size="lg"
                  onClick={() => scrollToSection('projects')}
                  className="text-base sm:text-lg px-6 sm:px-8"
                >
                  Ver Projetos
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={() => scrollToSection('contact')}
                  className="text-base sm:text-lg px-6 sm:px-8"
                >
                  Entre em Contato
                </Button>
              </div>
            </div>

            {/* Right side - Avatar illustration */}
            <div className="flex justify-center lg:justify-end animate-slide-up order-1 lg:order-2">
              <div className="relative">
                <div className="w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 bg-accent/20 rounded-full flex items-center justify-center">
                  <img 
                    src={avatarIllustration} 
                    alt="Marcelle Sandy - Ilustração" 
                    className="w-56 h-56 sm:w-64 sm:h-64 lg:w-80 lg:h-80 object-contain animate-float"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="text-center pb-6 sm:pb-8">
            <button
              onClick={() => scrollToSection('about')}
              className="text-muted-foreground hover:text-foreground transition-smooth animate-bounce"
              aria-label="Rolar para baixo"
            >
              <ArrowDown size={28} className="sm:w-8 sm:h-8" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;