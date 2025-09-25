import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import BlogCard from "@/components/ui/blog-card";
import { Input } from "@/components/ui/input";

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const [email, setEmail] = useState("");

  const categories = ["Tous", "R&D", "Marché", "Logistique", "Événements"];

  const featuredArticle = {
    id: 1,
    title: "Projet RAS avec l'université de Montpellier : premiers résultats",
    excerpt: "Notre collaboration avec l'Université de Montpellier sur les systèmes de recirculation aquacole bio-sécurisée (RAS) montre des résultats prometteurs pour l'optimisation des rendements...",
    content: "Notre collaboration avec l'Université de Montpellier sur les systèmes de recirculation aquacole bio-sécurisée (RAS) montre des résultats prometteurs pour l'optimisation des rendements. Après 18 mois de recherche intensive, nous avons développé des protocoles innovants qui permettent d'améliorer de 30% les taux de survie en élevage tout en réduisant la consommation d'eau de 40%.",
    category: "R&D",
    date: "Il y a 2 jours",
    readTime: "5 min",
    image: "https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
    alt: "Installation aquacole moderne avec système RAS recirculation bio-sécurisée",
    featured: true
  };

  const articles = [
    {
      id: 2,
      title: "L'aquaculture durable en Afrique de l'Ouest : défis et opportunités",
      excerpt: "Analyse des tendances du marché aquacole ouest-africain et des perspectives de développement durable...",
      category: "Marché",
      date: "Il y a 1 semaine",
      readTime: "7 min",
      image: "https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
      alt: "Développement aquaculture durable Afrique de l'Ouest opportunités défis"
    },
    {
      id: 3,
      title: "Comment garantir la cold chain pour l'exportation",
      excerpt: "Les bonnes pratiques pour maintenir la chaîne du froid lors de l'exportation de produits halieutiques...",
      category: "Logistique",
      date: "Il y a 2 semaines",
      readTime: "4 min",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
      alt: "Chaîne du froid logistique export produits halieutiques température contrôlée"
    },
    {
      id: 4,
      title: "Forum de l'Aquaculture Durable 2024",
      excerpt: "Retour sur notre participation au Forum de l'Aquaculture Durable à Dakar et les innovations présentées...",
      category: "Événements",
      date: "Il y a 3 semaines",
      readTime: "6 min",
      image: "https://images.unsplash.com/photo-1559223607-b4d0555ae227?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
      alt: "Conférence aquaculture forum pêche durable événement professionnel"
    },
    {
      id: 5,
      title: "Optimisation des aliments aquacoles : nouvelles formulations",
      excerpt: "Développement de nouvelles formulations d'aliments pour poissons avec des partenaires nutritionnistes...",
      category: "R&D",
      date: "Il y a 1 mois",
      readTime: "5 min",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
      alt: "Aliments aquacoles formulations nutrition poissons élevage"
    },
    {
      id: 6,
      title: "Certification Bio pour nos fermes aquacoles",
      excerpt: "Process de certification biologique de nos installations d'élevage selon les standards européens...",
      category: "R&D",
      date: "Il y a 1 mois",
      readTime: "3 min",
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
      alt: "Certification bio aquaculture élevage poissons standards qualité"
    },
    {
      id: 7,
      title: "Nouveaux débouchés à l'export vers l'Europe",
      excerpt: "Ouverture de nouveaux marchés européens pour nos produits aquacoles avec certification qualité...",
      category: "Marché",
      date: "Il y a 6 semaines",
      readTime: "4 min",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
      alt: "Export Europe marché produits aquacoles poissons certification"
    }
  ];

  const filteredArticles = selectedCategory === "Tous" 
    ? articles 
    : articles.filter(article => article.category === selectedCategory);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically call an API to subscribe the user
    console.log("Newsletter subscription:", email);
    alert("Merci pour votre abonnement à notre newsletter !");
    setEmail("");
  };

  return (
    <div className="py-16 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-heading font-bold text-3xl lg:text-4xl mb-4 text-primary">
            Actualités & Blog
          </h1>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Suivez nos dernières innovations, projets et actualités du secteur aquacole
          </p>
        </div>
        
        {/* Featured Article */}
        <Card className="mb-12 overflow-hidden hover:shadow-lg transition-shadow duration-300">
          <div className="grid lg:grid-cols-2">
            <img 
              src={featuredArticle.image} 
              alt={featuredArticle.alt} 
              className="w-full h-64 lg:h-auto object-cover"
              data-testid="img-featured-article"
            />
            <CardContent className="p-8 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-3">
                <Badge className="bg-accent text-accent-foreground">
                  {featuredArticle.category}
                </Badge>
                <span className="text-sm text-foreground/60">
                  {featuredArticle.date} • {featuredArticle.readTime} de lecture
                </span>
              </div>
              <h2 className="font-heading font-bold text-2xl mb-4 text-primary">
                {featuredArticle.title}
              </h2>
              <p className="text-foreground/70 mb-6 leading-relaxed">
                {featuredArticle.excerpt}
              </p>
              <Button 
                className="self-start bg-accent text-accent-foreground hover:bg-comatra-highlight transition-colors"
                data-testid="button-read-featured"
              >
                Lire la suite
              </Button>
            </CardContent>
          </div>
        </Card>
        
        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className={selectedCategory === category ? 
                "bg-accent text-accent-foreground hover:bg-comatra-highlight" : ""
              }
              data-testid={`filter-${category.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {category}
            </Button>
          ))}
        </div>
        
        {/* Blog Articles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredArticles.map((article) => (
            <BlogCard key={article.id} article={article} />
          ))}
        </div>
        
        {/* Newsletter Signup */}
        <div className="bg-muted/30 rounded-xl p-8 text-center">
          <h3 className="font-heading font-bold text-2xl mb-4 text-primary">Restez Informé</h3>
          <p className="text-foreground/70 mb-6 max-w-md mx-auto">
            Abonnez-vous à notre newsletter pour recevoir nos dernières actualités et innovations.
          </p>
          <form 
            onSubmit={handleNewsletterSubmit}
            className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
          >
            <Input 
              type="email" 
              placeholder="Votre adresse email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1"
              required
              data-testid="input-newsletter-email"
            />
            <Button 
              type="submit" 
              className="bg-accent text-accent-foreground hover:bg-comatra-highlight transition-colors"
              data-testid="button-newsletter-subscribe"
            >
              S'abonner
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
