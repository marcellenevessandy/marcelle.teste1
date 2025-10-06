import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border shadow-sm">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <h1 className="text-xl font-heading font-bold text-foreground cursor-pointer"
                onClick={() => scrollToSection('home')}>
              Marcelle Sandy
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <button
                onClick={() => scrollToSection('home')}
                className="text-foreground/80 hover:text-foreground transition-smooth font-medium capitalize"
              >
                início
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="text-foreground/80 hover:text-foreground transition-smooth font-medium capitalize"
              >
                sobre
              </button>
              <button
                onClick={() => scrollToSection('skills')}
                className="text-foreground/80 hover:text-foreground transition-smooth font-medium capitalize"
              >
                habilidades
              </button>
              <button
                onClick={() => scrollToSection('projects')}
                className="text-foreground/80 hover:text-foreground transition-smooth font-medium capitalize"
              >
                projetos
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-foreground/80 hover:text-foreground transition-smooth font-medium capitalize"
              >
                contato
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Menu"
              className="hover:bg-accent/10"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden animate-fade-in">
            <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3 bg-background/95 backdrop-blur-md border-t border-border">
              <button
                onClick={() => scrollToSection('home')}
                className="block w-full text-left px-3 py-3 text-foreground/80 hover:text-foreground hover:bg-accent/10 transition-smooth font-medium capitalize rounded-md"
              >
                início
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="block w-full text-left px-3 py-3 text-foreground/80 hover:text-foreground hover:bg-accent/10 transition-smooth font-medium capitalize rounded-md"
              >
                sobre
              </button>
              <button
                onClick={() => scrollToSection('skills')}
                className="block w-full text-left px-3 py-3 text-foreground/80 hover:text-foreground hover:bg-accent/10 transition-smooth font-medium capitalize rounded-md"
              >
                habilidades
              </button>
              <button
                onClick={() => scrollToSection('projects')}
                className="block w-full text-left px-3 py-3 text-foreground/80 hover:text-foreground hover:bg-accent/10 transition-smooth font-medium capitalize rounded-md"
              >
                projetos
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="block w-full text-left px-3 py-3 text-foreground/80 hover:text-foreground hover:bg-accent/10 transition-smooth font-medium capitalize rounded-md"
              >
                contato
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;