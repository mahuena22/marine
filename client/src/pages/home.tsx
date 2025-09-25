import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/ui/product-card";
import AgencyCard from "@/components/ui/agency-card";
import CounterAnimation from "@/components/ui/counter-animation";

export default function Home() {
  const products = [
    {
      id: 1,
      name: "Poissons Nobles",
      description: "Tilapia, silures, maigre, daurade, carangue élevés dans nos stations aquacoles.",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      alt: "Poissons nobles tilapia et silures d'élevage aquacole"
    },
    {
      id: 2,
      name: "Coquillages",
      description: "Palourdes, moules et autres mollusques frais avec traçabilité complète.",
      image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      alt: "Coquillages frais palourdes et moules de qualité supérieure"
    },
    {
      id: 3,
      name: "Crustacés",
      description: "Gambas, langouste et autres crustacés issus de pêche responsable.",
      image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      alt: "Crustacés frais gambas et langoustes de pêche durable"
    }
  ];

  const agencies = [
    {
      id: 1,
      name: "Cotonou",
      address: "Port Autonome de Cotonou, Bénin",
      phone: "+229 9X XX XX XX",
      email: "cotonou@comatra.example",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
      alt: "Bureau COMATRA FISH MARINE à Cotonou port autonome Bénin"
    },
    {
      id: 2,
      name: "Abidjan",
      address: "Zone Industrielle, Abidjan, CI",
      phone: "+225 XX XX XX XX",
      email: "abidjan@comatra.example",
      image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
      alt: "Bureau COMATRA FISH MARINE à Abidjan quartier des affaires Côte d'Ivoire"
    },
    {
      id: 3,
      name: "Lomé",
      address: "Port Autonome de Lomé, Togo",
      phone: "+228 XX XX XX XX",
      email: "lome@comatra.example",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
      alt: "Bureau COMATRA FISH MARINE au port de Lomé Togo"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-gradient text-primary-foreground py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <h1 className="font-heading font-bold text-4xl lg:text-6xl mb-6 leading-tight">
                Qualité, durabilité et innovation pour une alimentation halieutique saine.
              </h1>
              <p className="text-xl lg:text-2xl mb-8 text-primary-foreground/90">
                COMATRA FISH MARINE — pêche durable, aquaculture innovante et distribution en Côte d'Ivoire, Bénin, Togo.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <Button 
                    size="lg" 
                    className="bg-accent text-accent-foreground hover:bg-comatra-highlight transition-all duration-300 transform hover:scale-105 font-medium text-lg"
                    data-testid="button-hero-quote"
                  >
                    Demander un devis
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button 
                    size="lg" 
                    variant="secondary" 
                    className="bg-secondary text-secondary-foreground hover:bg-secondary/90 transition-all duration-300 font-medium text-lg"
                    data-testid="button-hero-contact"
                  >
                    Nous contacter
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Aquaculture marine avec cages d'élevage de poissons en mer et produits frais" 
                className="rounded-xl shadow-2xl w-full h-auto transform hover:scale-105 transition-transform duration-300"
                data-testid="img-hero"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-xl"></div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Company Overview */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-heading font-bold text-3xl lg:text-4xl mb-8 text-primary">
              Notre Mission
            </h2>
            <p className="text-lg lg:text-xl text-foreground/80 leading-relaxed">
              COMATRA FISH MARINE est un acteur clé de la pêche durable, de l'aquaculture innovante et de la distribution de produits aquatiques en Côte d'Ivoire, Bénin et Togo. Nous fournissons des poissons nobles, coquillages et crustacés, avec des procédés respectueux de l'environnement et une chaîne du froid maîtrisée.
            </p>
          </div>
        </div>
      </section>
      
      {/* Key Metrics */}
      <section className="py-16 lg:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="animate-fade-in-up">
              <CounterAnimation target={10} suffix="+" className="text-4xl lg:text-5xl font-heading font-bold mb-2" />
              <p className="text-lg text-primary-foreground/90">Années d'expérience</p>
            </div>
            <div className="animate-fade-in-up">
              <CounterAnimation target={3} className="text-4xl lg:text-5xl font-heading font-bold mb-2" />
              <p className="text-lg text-primary-foreground/90">Pays de présence</p>
            </div>
            <div className="animate-fade-in-up">
              <CounterAnimation target={50} suffix="+" className="text-4xl lg:text-5xl font-heading font-bold mb-2" />
              <p className="text-lg text-primary-foreground/90">Projets aquacoles</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Featured Products */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl lg:text-4xl mb-4 text-primary">
              Nos Produits Phares
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Découvrez notre gamme complète de produits aquatiques de qualité supérieure
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
      
      {/* Agency Locations Preview */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl lg:text-4xl mb-4 text-primary">
              Nos Agences
            </h2>
            <p className="text-lg text-foreground/70">
              Cotonou, Abidjan, Lomé
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {agencies.map((agency) => (
              <AgencyCard key={agency.id} agency={agency} />
            ))}
          </div>
          
          <div className="text-center">
            <Link href="/agencies">
              <Button 
                size="lg" 
                className="bg-accent text-accent-foreground hover:bg-comatra-highlight transition-colors"
                data-testid="button-view-all-agencies"
              >
                Voir toutes nos agences
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
