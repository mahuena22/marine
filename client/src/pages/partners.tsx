import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";

export default function Partners() {
  const partners = [
    {
      name: "Université de Côte d'Ivoire",
      logo: "🎓",
      category: "Université",
      description: "Collaboration sur la recherche en aquaculture tropicale"
    },
    {
      name: "Université de Montpellier",
      logo: "🏛️",
      category: "Université",
      description: "Partenariat recherche sur les systèmes RAS"
    },
    {
      name: "IRD Montpellier",
      logo: "🔬",
      category: "Recherche",
      description: "Institut de Recherche pour le Développement"
    },
    {
      name: "INRA",
      logo: "🧪",
      category: "Recherche",
      description: "Institut National de Recherche Agronomique"
    },
    {
      name: "Université du Bénin",
      logo: "🏫",
      category: "Université",
      description: "Formation et recherche aquacole"
    },
    {
      name: "Université de Lomé",
      logo: "🎯",
      category: "Université",
      description: "Développement de techniques d'élevage"
    }
  ];

  const collaborations = [
    {
      title: "Recherche & Développement",
      description: "Collaboration avec l'Université de Montpellier sur les systèmes RAS et l'optimisation des rendements aquacoles.",
      period: "Projet 2022-2024",
      status: "En cours",
      results: "Amélioration de 30% des taux de survie en élevage"
    },
    {
      title: "Certification Qualité",
      description: "Partenariat INRA pour le développement de standards de qualité et la traçabilité des produits.",
      period: "En cours",
      status: "Actif",
      results: "Mise en place de protocoles de traçabilité complète"
    },
    {
      title: "Formation Technique",
      description: "Programmes de formation avec les universités locales pour le développement des compétences aquacoles.",
      period: "Permanent",
      status: "Actif",
      results: "120+ techniciens formés depuis 2018"
    }
  ];

  const testimonials = [
    {
      quote: "COMATRA FISH MARINE est un partenaire de référence pour nos projets de recherche en aquaculture durable. Leur expertise technique et leur engagement environnemental sont exemplaires.",
      author: "Dr. Marie Dubois",
      position: "Université de Montpellier",
      category: "Recherche"
    },
    {
      quote: "La collaboration avec COMATRA nous a permis d'optimiser nos systèmes RAS et d'améliorer significativement la qualité de nos productions aquacoles.",
      author: "Prof. Kofi Asante",
      position: "Université de Lomé",
      category: "Académique"
    },
    {
      quote: "Grâce au partenariat avec COMATRA FISH MARINE, nous avons pu développer des protocoles innovants de traçabilité qui sont maintenant des références dans la région.",
      author: "Dr. Aminata Traoré",
      position: "IRD Montpellier",
      category: "Innovation"
    }
  ];

  return (
    <div className="py-16 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-heading font-bold text-3xl lg:text-4xl mb-4 text-primary">
            Nos Partenaires & Références
          </h1>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Collaborations scientifiques et partenariats industriels pour l'innovation en aquaculture
          </p>
        </div>
        
        {/* Partner Logos Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-16">
          {partners.map((partner, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6 text-center min-h-32 flex flex-col justify-center">
                <div className="text-3xl mb-2">{partner.logo}</div>
                <Badge variant="secondary" className="mb-2 text-xs">
                  {partner.category}
                </Badge>
                <div className="text-xs text-foreground/60 font-medium">
                  {partner.name}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Collaboration Details */}
        <div className="mb-16">
          <h2 className="font-heading font-bold text-2xl lg:text-3xl mb-8 text-center text-primary">
            Nos Collaborations
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {collaborations.map((collab, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-heading font-semibold text-lg text-primary">
                      {collab.title}
                    </h3>
                    <Badge 
                      variant={collab.status === "En cours" ? "default" : "secondary"}
                      className={collab.status === "En cours" ? "bg-accent text-accent-foreground" : ""}
                    >
                      {collab.status}
                    </Badge>
                  </div>
                  <p className="text-foreground/70 mb-4 text-sm">
                    {collab.description}
                  </p>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-foreground/60">Période:</span>
                      <span className="text-accent font-medium">{collab.period}</span>
                    </div>
                    <div className="bg-muted/50 p-2 rounded">
                      <span className="text-foreground/60">Résultats: </span>
                      <span className="text-foreground text-xs">{collab.results}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        
        {/* Testimonials */}
        <div className="bg-primary text-primary-foreground rounded-xl p-8 mb-16">
          <h2 className="font-heading font-bold text-2xl lg:text-3xl mb-8 text-center">
            Témoignages de Nos Partenaires
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-primary-foreground/10 border-primary-foreground/20">
                <CardContent className="p-6">
                  <div className="mb-4">
                    <Badge variant="secondary" className="mb-3">
                      {testimonial.category}
                    </Badge>
                    <blockquote className="text-primary-foreground/90 italic text-sm leading-relaxed">
                      "{testimonial.quote}"
                    </blockquote>
                  </div>
                  <footer className="text-primary-foreground/80 text-xs">
                    <div className="font-medium">{testimonial.author}</div>
                    <div>{testimonial.position}</div>
                  </footer>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Partnership CTA */}
        <div className="bg-muted/30 rounded-xl p-8 text-center">
          <h2 className="font-heading font-bold text-2xl lg:text-3xl mb-4 text-primary">
            Devenir Partenaire
          </h2>
          <p className="text-foreground/70 mb-8 max-w-2xl mx-auto">
            Vous êtes une université, un centre de recherche ou une entreprise ? 
            Explorons ensemble les opportunités de collaboration pour développer l'aquaculture durable.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button 
                size="lg" 
                className="bg-accent text-accent-foreground hover:bg-comatra-highlight transition-colors"
                data-testid="button-partnership-request"
              >
                Demander un partenariat
              </Button>
            </Link>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => window.open('mailto:partenariats@comatra.example?subject=Demande de partenariat', '_blank')}
              data-testid="button-partnership-email"
            >
              Contacter par email
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
