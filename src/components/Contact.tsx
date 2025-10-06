import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Mail, MapPin, Phone, Send } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simular envio do formulário
    setTimeout(() => {
      toast({
        title: "Mensagem enviada!",
        description: "Obrigada pelo contato. Responderei em breve!",
      });
      setFormData({ name: "", email: "", message: "" });
      setIsSubmitting(false);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6 text-primary" />,
      title: "Email",
      value: "contato@marcellesandy.com",
      link: "mailto:contato@marcellesandy.com"
    },
    {
      icon: <Phone className="w-6 h-6 text-primary" />,
      title: "Telefone",
      value: "+55 (11) 99999-9999",
      link: "tel:+5511999999999"
    },
    {
      icon: <MapPin className="w-6 h-6 text-primary" />,
      title: "Localização",
      value: "São Paulo, SP",
      link: null
    }
  ];

  return (
    <section id="contact" className="py-16 sm:py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
              Vamos Conversar?
            </h2>
            <div className="w-24 h-1 gradient-primary mx-auto mb-8"></div>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
              Estou sempre aberta a novos projetos e oportunidades interessantes. 
              Entre em contato e vamos criar algo incrível juntos!
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Informações de contato */}
            <div className="space-y-6 sm:space-y-8 order-2 lg:order-1">
              <div>
                <h3 className="text-xl sm:text-2xl font-heading font-semibold text-foreground mb-4 sm:mb-6">
                  Informações de Contato
                </h3>
                <div className="space-y-4 sm:space-y-6">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        {info.icon}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">
                          {info.title}
                        </p>
                        {info.link ? (
                          <a 
                            href={info.link}
                            className="text-foreground hover:text-primary transition-smooth text-sm sm:text-base"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-foreground text-sm sm:text-base">{info.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-card p-6 sm:p-8 rounded-lg shadow-card">
                <h4 className="text-lg font-semibold text-card-foreground mb-4">
                  Vamos trabalhar juntos!
                </h4>
                <p className="text-muted-foreground mb-6 text-sm sm:text-base">
                  Tenho experiência em diversos tipos de projetos, desde landing pages 
                  até aplicações web complexas. Vamos conversar sobre como posso ajudar 
                  a transformar sua ideia em realidade.
                </p>
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">✨ Desenvolvimento Frontend</p>
                  <p className="text-sm text-muted-foreground">✨ UI/UX Design</p>
                  <p className="text-sm text-muted-foreground">✨ Consultoria Técnica</p>
                  <p className="text-sm text-muted-foreground">✨ Otimização de Performance</p>
                </div>
              </div>
            </div>

            {/* Formulário de contato */}
            <div className="bg-card p-6 sm:p-8 rounded-lg shadow-card order-1 lg:order-2">
              <h3 className="text-xl sm:text-2xl font-heading font-semibold text-card-foreground mb-4 sm:mb-6">
                Envie uma Mensagem
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                <div>
                  <Label htmlFor="name" className="text-card-foreground">
                    Nome
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="mt-2"
                    placeholder="Seu nome completo"
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="text-card-foreground">
                    Email
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="mt-2"
                    placeholder="seu@email.com"
                  />
                </div>

                <div>
                  <Label htmlFor="message" className="text-card-foreground">
                    Mensagem
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    className="mt-2 min-h-[120px]"
                    placeholder="Conte-me sobre seu projeto ou como posso ajudar..."
                  />
                </div>

                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full"
                  size="lg"
                >
                  {isSubmitting ? (
                    "Enviando..."
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Enviar Mensagem
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;