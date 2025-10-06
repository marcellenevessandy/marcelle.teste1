import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "E-commerce Moderno",
      description: "Plataforma completa de e-commerce desenvolvida com React e TypeScript, incluindo carrinho de compras, sistema de pagamento e painel administrativo.",
      tags: ["React", "TypeScript", "Tailwind CSS", "Redux", "Stripe"],
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
      githubUrl: "https://github.com",
      liveUrl: "https://projeto.com"
    },
    {
      title: "Dashboard Analytics",
      description: "Dashboard interativo para visualização de dados e analytics, com gráficos dinâmicos e interface responsiva para análise de métricas de negócio.",
      tags: ["Next.js", "Chart.js", "Prisma", "PostgreSQL", "Vercel"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
      githubUrl: "https://github.com",
      liveUrl: "https://projeto.com"
    },
    {
      title: "App de Produtividade",
      description: "Aplicação web para gerenciamento de tarefas e produtividade, com funcionalidades de timer Pomodoro, listas de tarefas e acompanhamento de metas.",
      tags: ["React", "Firebase", "Material-UI", "PWA", "Context API"],
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop",
      githubUrl: "https://github.com",
      liveUrl: "https://projeto.com"
    },
    {
      title: "Portfolio Criativo",
      description: "Site portfolio para artista visual com galeria interativa, animações personalizadas e sistema de contato integrado.",
      tags: ["Vue.js", "GSAP", "SCSS", "Netlify", "Headless CMS"],
      image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=600&h=400&fit=crop",
      githubUrl: "https://github.com",
      liveUrl: "https://projeto.com"
    },
    {
      title: "Sistema de Agendamento",
      description: "Plataforma para agendamento de consultas médicas com calendário interativo, notificações e sistema de gerenciamento de pacientes.",
      tags: ["React", "Node.js", "MongoDB", "Socket.io", "JWT"],
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&h=400&fit=crop",
      githubUrl: "https://github.com",
      liveUrl: "https://projeto.com"
    },
    {
      title: "Landing Page SaaS",
      description: "Landing page moderna para startup de SaaS com animações avançadas, otimizada para conversão e totalmente responsiva.",
      tags: ["Gatsby", "Framer Motion", "GraphQL", "Contentful", "Netlify"],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
      githubUrl: "https://github.com",
      liveUrl: "https://projeto.com"
    }
  ];

  return (
    <section id="projects" className="py-16 sm:py-20 bg-secondary/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
              Projetos
            </h2>
            <div className="w-24 h-1 gradient-primary mx-auto mb-8"></div>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
              Uma seleção dos meus trabalhos mais recentes e impactantes
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {projects.map((project, index) => (
              <div 
                key={index}
                className="bg-card rounded-lg overflow-hidden shadow-card hover:shadow-elegant transition-smooth transform hover:translate-y-[-8px] animate-slide-up group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-48 object-cover transition-smooth group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-smooth"></div>
                </div>
                
                <div className="p-4 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-heading font-semibold text-card-foreground mb-3">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, tagIndex) => (
                      <span 
                        key={tagIndex}
                        className="px-3 py-1 bg-accent/20 text-accent-foreground text-xs font-medium rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button 
                      variant="outline" 
                      size="sm"
                      asChild
                      className="flex-1 justify-center"
                    >
                      <a 
                        href={project.githubUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-2"
                      >
                        <Github size={16} />
                        Código
                      </a>
                    </Button>
                    <Button 
                      variant="default" 
                      size="sm"
                      asChild
                      className="flex-1 justify-center"
                    >
                      <a 
                        href={project.liveUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-2"
                      >
                        <ExternalLink size={16} />
                        Demo
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;