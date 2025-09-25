import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

export default function Products() {
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  const products = [
    {
      id: 1,
      category: "Poissons Nobles",
      name: "Tilapia",
      description: "Tilapia d'élevage de haute qualité, élevé dans nos systèmes RAS avec alimentation contrôlée.",
      sizes: ["250-300g", "300-400g", "400-500g"],
      conditioning: ["Frais entier", "Filets", "Surgelé"],
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      alt: "Tilapia frais d'élevage aquacole durable"
    },
    {
      id: 2,
      category: "Poissons Nobles",
      name: "Silures",
      description: "Silures africains élevés selon les standards internationaux de qualité.",
      sizes: ["500-800g", "800-1200g", "1200g+"],
      conditioning: ["Frais entier", "Tranches", "Filets"],
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      alt: "Silures africains d'aquaculture durable"
    },
    {
      id: 3,
      category: "Poissons Nobles",
      name: "Maigre",
      description: "Maigre de mer élevé en cage marine avec traçabilité complète.",
      sizes: ["1-2kg", "2-3kg", "3kg+"],
      conditioning: ["Frais entier", "Filets", "Portions"],
      image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      alt: "Maigre de mer d'élevage en cage marine"
    },
    {
      id: 4,
      category: "Crustacés",
      name: "Gambas",
      description: "Gambas fraîches de pêche durable avec certification de traçabilité.",
      sizes: ["20/30", "30/40", "40/60"],
      conditioning: ["Fraîches", "Surgelées", "Cuites"],
      seasonality: "Toute l'année",
      image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      alt: "Gambas fraîches de pêche durable"
    },
    {
      id: 5,
      category: "Crustacés",
      name: "Langouste",
      description: "Langouste locale capturée selon les quotas de pêche responsable.",
      sizes: ["300-500g", "500-800g", "800g+"],
      conditioning: ["Vivante", "Fraîche", "Queue surgelée"],
      seasonality: "Octobre à Mars",
      image: "https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      alt: "Langouste locale de pêche responsable"
    },
    {
      id: 6,
      category: "Coquillages",
      name: "Palourdes",
      description: "Palourdes d'élevage en bassins contrôlés avec purification naturelle.",
      sizes: ["Petites", "Moyennes", "Grosses"],
      conditioning: ["Vivantes", "Décoquillées", "Surgelées"],
      image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      alt: "Palourdes d'élevage en bassins contrôlés"
    },
    {
      id: 7,
      category: "Équipements",
      name: "Aliments pour Poissons",
      description: "Aliments complets pour aquaculture avec formulations adaptées par espèce.",
      types: ["Tilapia", "Silures", "Poissons marins"],
      conditioning: ["Sacs 25kg", "Sacs 50kg", "Big bags 500kg"],
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      alt: "Aliments pour poissons d'aquaculture"
    },
    {
      id: 8,
      category: "Équipements",
      name: "Systèmes RAS",
      description: "Systèmes de recirculation aquacole bio-sécurisée clés en main.",
      types: ["Mini-RAS", "RAS commercial", "RAS industriel"],
      conditioning: ["Installation complète", "Modules", "Maintenance"],
      image: "https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      alt: "Systèmes RAS recirculation aquacole"
    }
  ];

  const services = [
    {
      name: "Logistique & Transport",
      description: "Transport spécialisé avec véhicules réfrigérés pour maintenir la chaîne du froid",
      icon: "🚚"
    },
    {
      name: "Conditionnement",
      description: "Conditionnement adapté selon les besoins : frais, surgelé, portion individuelle",
      icon: "📦"
    },
    {
      name: "Cold Chain",
      description: "Maîtrise complète de la chaîne du froid de la capture à la livraison",
      icon: "❄️"
    },
    {
      name: "Conseil Technique",
      description: "Accompagnement technique pour projets aquacoles et optimisation des rendements",
      icon: "🔧"
    }
  ];

  const categories = ["Tous", "Poissons Nobles", "Crustacés", "Coquillages", "Équipements"];
  const [selectedCategory, setSelectedCategory] = useState("Tous");

  const filteredProducts = selectedCategory === "Tous" 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  return (
    <div className="py-16 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-heading font-bold text-3xl lg:text-4xl mb-4 text-primary">
            Produits & Services
          </h1>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Découvrez notre gamme complète de produits aquatiques et nos services spécialisés
          </p>
        </div>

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

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-card rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <img 
                src={product.image} 
                alt={product.alt} 
                className="w-full h-48 object-cover"
                data-testid={`img-product-${product.id}`}
              />
              <div className="p-6">
                <Badge variant="secondary" className="mb-2">
                  {product.category}
                </Badge>
                <h3 className="font-heading font-semibold text-xl mb-3 text-primary">
                  {product.name}
                </h3>
                <p className="text-foreground/70 text-sm mb-4 line-clamp-3">
                  {product.description}
                </p>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button 
                      className="w-full bg-accent text-accent-foreground hover:bg-comatra-highlight transition-colors"
                      onClick={() => setSelectedProduct(product)}
                      data-testid={`button-view-product-${product.id}`}
                    >
                      Voir détails
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle className="font-heading text-2xl text-primary">
                        {selectedProduct?.name}
                      </DialogTitle>
                    </DialogHeader>
                    {selectedProduct && (
                      <div className="space-y-4">
                        <img 
                          src={selectedProduct.image} 
                          alt={selectedProduct.alt} 
                          className="w-full h-64 object-cover rounded-lg"
                        />
                        <p className="text-foreground/80">{selectedProduct.description}</p>
                        
                        {selectedProduct.sizes && (
                          <div>
                            <h4 className="font-semibold mb-2">Tailles disponibles:</h4>
                            <div className="flex flex-wrap gap-2">
                              {selectedProduct.sizes.map((size: string, index: number) => (
                                <Badge key={index} variant="outline">{size}</Badge>
                              ))}
                            </div>
                          </div>
                        )}
                        
                        {selectedProduct.conditioning && (
                          <div>
                            <h4 className="font-semibold mb-2">Conditionnement:</h4>
                            <div className="flex flex-wrap gap-2">
                              {selectedProduct.conditioning.map((cond: string, index: number) => (
                                <Badge key={index} variant="outline">{cond}</Badge>
                              ))}
                            </div>
                          </div>
                        )}
                        
                        {selectedProduct.seasonality && (
                          <div>
                            <h4 className="font-semibold mb-2">Saisonnalité:</h4>
                            <Badge variant="secondary">{selectedProduct.seasonality}</Badge>
                          </div>
                        )}
                        
                        <Button 
                          className="w-full bg-accent text-accent-foreground hover:bg-comatra-highlight"
                          data-testid="button-quote-product"
                        >
                          Demander un devis pour ce produit
                        </Button>
                      </div>
                    )}
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          ))}
        </div>

        {/* Services Section */}
        <div className="bg-muted/30 rounded-xl p-8">
          <h2 className="font-heading font-bold text-2xl lg:text-3xl mb-8 text-center text-primary">
            Nos Services
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div key={index} className="bg-card p-6 rounded-lg shadow-md text-center" data-testid={`service-${index}`}>
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="font-heading font-semibold text-lg mb-3 text-primary">
                  {service.name}
                </h3>
                <p className="text-foreground/70 text-sm">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
