import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function About() {
  const advantages = [
    {
      icon: "🎣",
      title: "Expertise Pêche",
      description: "Pêche industrielle durable et gestion de flotte"
    },
    {
      icon: "🏭",
      title: "Stations RAS",
      description: "Aquaculture à recirculation bio-sécurisée"
    },
    {
      icon: "🚚",
      title: "Cold Chain",
      description: "Réseau logistique fiable et température contrôlée"
    },
    {
      icon: "🔬",
      title: "Partenariats",
      description: "Collaborations scientifiques et certifications qualité"
    }
  ];

  const timeline = [
    {
      year: "2013",
      title: "Création",
      description: "Fondation par Roméo David, premier projet aquacole"
    },
    {
      year: "2018",
      title: "Expansion",
      description: "Ouverture des agences Abidjan et Lomé"
    },
    {
      year: "2024",
      title: "Innovation",
      description: "Partenariats universitaires et systèmes RAS avancés"
    }
  ];

  return (
    <div className="py-16 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Hero Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h1 className="font-heading font-bold text-3xl lg:text-4xl mb-6 text-primary">
              Notre Histoire
            </h1>
            <p className="text-lg mb-6 text-foreground/80 leading-relaxed">
              Créée en 2013 par M. Roméo David, expert en pêche durable et aquaculture, COMATRA FISH MARINE s'engage à garantir la qualité nutritionnelle et la traçabilité des produits halieutiques. Notre expertise combine pêche industrielle responsable, systèmes aquacoles avancés et partenariats scientifiques.
            </p>
            <div className="bg-accent/10 p-6 rounded-lg">
              <h3 className="font-heading font-semibold text-xl mb-3 text-primary">Notre Vision</h3>
              <p className="text-foreground/80 italic">
                "Assurer une alimentation de qualité via des produits halieutiques issus d'une pêche responsable et d'une aquaculture durable."
              </p>
            </div>
          </div>
          <div>
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600" 
              alt="Roméo David fondateur COMATRA FISH MARINE expert aquaculture durable" 
              className="rounded-xl shadow-lg w-full h-auto"
              data-testid="img-founder"
            />
          </div>
        </div>
        
        {/* Why Choose Us */}
        <div className="mb-16">
          <h2 className="font-heading font-bold text-2xl lg:text-3xl mb-8 text-center text-primary">
            Pourquoi Choisir COMATRA FISH MARINE
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {advantages.map((advantage, index) => (
              <div key={index} className="text-center" data-testid={`advantage-${index}`}>
                <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">{advantage.icon}</span>
                </div>
                <h4 className="font-heading font-semibold text-lg mb-2 text-primary">{advantage.title}</h4>
                <p className="text-sm text-foreground/70">{advantage.description}</p>
              </div>
            ))}
          </div>
        </div>
        
        {/* Timeline */}
        <div className="bg-muted/30 rounded-xl p-8">
          <h3 className="font-heading font-bold text-2xl lg:text-3xl mb-8 text-center text-primary">
            Notre Évolution
          </h3>
          <div className="space-y-8">
            {timeline.map((item, index) => (
              <div key={index} className="flex items-center space-x-4" data-testid={`timeline-item-${index}`}>
                <div className="w-4 h-4 bg-accent rounded-full flex-shrink-0"></div>
                <div>
                  <h4 className="font-heading font-semibold text-lg text-primary">
                    {item.year} - {item.title}
                  </h4>
                  <p className="text-foreground/70">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <h3 className="font-heading font-bold text-2xl mb-4 text-primary">
            Rejoignez Nos Partenaires
          </h3>
          <p className="text-foreground/70 mb-8 max-w-2xl mx-auto">
            Découvrez comment nous pouvons collaborer pour développer des solutions aquacoles durables et innovantes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button 
                size="lg" 
                className="bg-accent text-accent-foreground hover:bg-comatra-highlight transition-colors"
                data-testid="button-partner-request"
              >
                Demander un rendez-vous
              </Button>
            </Link>
            <Link href="/partners">
              <Button 
                size="lg" 
                variant="outline"
                data-testid="button-view-partners"
              >
                Voir nos partenaires
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
