import { Code, Coffee, Heart, Zap } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: <Code className="w-8 h-8 text-primary" />,
      title: "Código Limpo",
      description: "Desenvolvimento com foco em qualidade, performance e manutenibilidade"
    },
    {
      icon: <Zap className="w-8 h-8 text-primary" />,
      title: "Performance",
      description: "Otimização constante para experiências rápidas e fluidas"
    },
    {
      icon: <Heart className="w-8 h-8 text-primary" />,
      title: "UX/UI",
      description: "Design centrado no usuário com interfaces intuitivas e elegantes"
    },
    {
      icon: <Coffee className="w-8 h-8 text-primary" />,
      title: "Dedicação",
      description: "Comprometimento total com cada projeto e solução desenvolvida"
    }
  ];

  return (
    <section id="about" className="py-16 sm:py-20 bg-secondary/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
              Sobre Mim
            </h2>
            <div className="w-24 h-1 gradient-primary mx-auto mb-8"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="space-y-6 order-2 lg:order-1">
              <h3 className="text-xl sm:text-2xl font-heading font-semibold text-foreground mb-4">
                Desenvolvedora Frontend Apaixonada
              </h3>
              <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
                Com mais de 3 anos de experiência em desenvolvimento web, especializo-me em criar 
                interfaces modernas e responsivas usando as tecnologias mais atuais do mercado.
              </p>
              <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
                Minha jornada começou com curiosidade sobre como as coisas funcionam na web, 
                e hoje transformo essa paixão em soluções digitais que fazem a diferença na 
                vida das pessoas e no sucesso dos negócios.
              </p>
              <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
                Acredito que a tecnologia deve ser acessível, elegante e funcional. Cada linha 
                de código que escrevo é pensada para criar experiências que encantam usuários 
                e impulsionam resultados.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 order-1 lg:order-2">
              {highlights.map((highlight, index) => (
                <div 
                  key={index}
                  className="bg-card p-4 sm:p-6 rounded-lg shadow-card hover:shadow-elegant transition-smooth transform hover:translate-y-[-4px] animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="mb-3 sm:mb-4">
                    {highlight.icon}
                  </div>
                  <h4 className="text-base sm:text-lg font-semibold text-card-foreground mb-2">
                    {highlight.title}
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {highlight.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;