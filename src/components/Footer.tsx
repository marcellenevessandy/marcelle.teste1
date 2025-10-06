import { Github, Linkedin, Mail, Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Logo e descrição */}
            <div className="space-y-4">
              <h3 className="text-xl font-heading font-bold gradient-primary bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Marcelle Sandy
              </h3>
              <p className="text-muted-foreground">
                Desenvolvedora Web Frontend especializada em criar experiências 
                digitais modernas e funcionais.
              </p>
            </div>

            {/* Links rápidos */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-card-foreground">
                Links Rápidos
              </h4>
              <nav className="flex flex-col space-y-2">
                <a 
                  href="#home" 
                  className="text-muted-foreground hover:text-primary transition-smooth"
                >
                  Home
                </a>
                <a 
                  href="#about" 
                  className="text-muted-foreground hover:text-primary transition-smooth"
                >
                  Sobre
                </a>
                <a 
                  href="#skills" 
                  className="text-muted-foreground hover:text-primary transition-smooth"
                >
                  Habilidades
                </a>
                <a 
                  href="#projects" 
                  className="text-muted-foreground hover:text-primary transition-smooth"
                >
                  Projetos
                </a>
                <a 
                  href="#contact" 
                  className="text-muted-foreground hover:text-primary transition-smooth"
                >
                  Contato
                </a>
              </nav>
            </div>

            {/* Redes sociais */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-card-foreground">
                Conecte-se
              </h4>
              <div className="flex space-x-4">
                <a 
                  href="https://github.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-smooth transform hover:scale-110"
                  aria-label="GitHub"
                >
                  <Github size={24} />
                </a>
                <a 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-smooth transform hover:scale-110"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={24} />
                </a>
                <a 
                  href="mailto:contato@marcellesandy.com"
                  className="text-muted-foreground hover:text-primary transition-smooth transform hover:scale-110"
                  aria-label="Email"
                >
                  <Mail size={24} />
                </a>
              </div>
              <p className="text-muted-foreground text-sm">
                contato@marcellesandy.com
              </p>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-border pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-muted-foreground text-sm">
                © {currentYear} Marcelle Sandy. Todos os direitos reservados.
              </p>
              <p className="text-muted-foreground text-sm flex items-center">
                Feito com <Heart className="w-4 h-4 mx-1 text-red-500" /> e muito código
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;