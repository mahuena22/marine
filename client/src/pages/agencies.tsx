import AgencyCard from "@/components/ui/agency-card";
import GoogleMaps from "@/components/maps/google-maps";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

export default function Agencies() {
  const [selectedCountry, setSelectedCountry] = useState("Tous");

  const agencies = [
    {
      id: 1,
      name: "Cotonou",
      country: "Bénin",
      address: "Port Autonome de Cotonou, Bénin",
      fullAddress: "Zone Portuaire, Boulevard de la Marina, Cotonou, Bénin",
      phone: "+229 9X XX XX XX",
      whatsapp: "+229 9X XX XX XX",
      email: "cotonou@comatra.example",
      hours: {
        weekdays: "8h00 - 18h00",
        saturday: "8h00 - 14h00",
        sunday: "Fermé"
      },
      coordinates: { lat: 6.3703, lng: 2.3912 },
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
      alt: "Bureau COMATRA FISH MARINE à Cotonou port autonome Bénin"
    },
    {
      id: 2,
      name: "Abidjan",
      country: "Côte d'Ivoire",
      address: "Zone Industrielle, Abidjan, CI",
      fullAddress: "Zone Industrielle de Vridi, Rue des Pêcheurs, Abidjan, Côte d'Ivoire",
      phone: "+225 XX XX XX XX",
      whatsapp: "+225 XX XX XX XX",
      email: "abidjan@comatra.example",
      hours: {
        weekdays: "8h00 - 18h00",
        saturday: "8h00 - 14h00",
        sunday: "Fermé"
      },
      coordinates: { lat: 5.3364, lng: -4.0267 },
      image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
      alt: "Bureau COMATRA FISH MARINE à Abidjan quartier des affaires Côte d'Ivoire"
    },
    {
      id: 3,
      name: "Lomé",
      country: "Togo",
      address: "Port Autonome de Lomé, Togo",
      fullAddress: "Zone Portuaire, Avenue du 24 Janvier, Lomé, Togo",
      phone: "+228 XX XX XX XX",
      whatsapp: "+228 XX XX XX XX",
      email: "lome@comatra.example",
      hours: {
        weekdays: "8h00 - 18h00",
        saturday: "8h00 - 14h00",
        sunday: "Fermé"
      },
      coordinates: { lat: 6.1319, lng: 1.2228 },
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
      alt: "Bureau COMATRA FISH MARINE au port de Lomé Togo"
    }
  ];

  const countries = ["Tous", "Bénin", "Côte d'Ivoire", "Togo"];
  
  const filteredAgencies = selectedCountry === "Tous" 
    ? agencies 
    : agencies.filter(agency => agency.country === selectedCountry);

  return (
    <div className="py-16 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-heading font-bold text-3xl lg:text-4xl mb-4 text-primary">
            Nos Agences
          </h1>
          <p className="text-lg text-foreground/70">
            Retrouvez-nous dans nos trois agences en Afrique de l'Ouest : Cotonou, Abidjan, Lomé
          </p>
        </div>

        {/* Country Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {countries.map((country) => (
            <Button
              key={country}
              variant={selectedCountry === country ? "default" : "outline"}
              onClick={() => setSelectedCountry(country)}
              className={selectedCountry === country ? 
                "bg-accent text-accent-foreground hover:bg-comatra-highlight" : ""
              }
              data-testid={`filter-${country.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {country}
            </Button>
          ))}
        </div>

        {/* Agencies Grid */}
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-12">
          {filteredAgencies.map((agency) => (
            <div key={agency.id} className="bg-card rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <img 
                src={agency.image} 
                alt={agency.alt} 
                className="w-full h-48 object-cover"
                data-testid={`img-agency-${agency.id}`}
              />
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-heading font-semibold text-xl text-primary">
                    {agency.name}
                  </h3>
                  <Badge variant="secondary">{agency.country}</Badge>
                </div>
                
                <div className="space-y-3 text-sm mb-6">
                  <div className="flex items-start space-x-2">
                    <span className="text-accent mt-0.5">📍</span>
                    <div>
                      <p className="font-medium text-foreground">Adresse</p>
                      <p className="text-foreground/70">{agency.fullAddress}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <span className="text-accent">📞</span>
                    <div>
                      <p className="font-medium text-foreground">Téléphone</p>
                      <p className="text-foreground/70">{agency.phone}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <span className="text-accent">💬</span>
                    <div>
                      <p className="font-medium text-foreground">WhatsApp</p>
                      <p className="text-foreground/70">{agency.whatsapp}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <span className="text-accent">📧</span>
                    <div>
                      <p className="font-medium text-foreground">Email</p>
                      <p className="text-foreground/70">{agency.email}</p>
                    </div>
                  </div>
                  
                  <div className="bg-muted/50 p-3 rounded-lg">
                    <p className="font-medium text-foreground mb-1">Horaires d'ouverture</p>
                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between">
                        <span className="text-foreground/70">Lundi - Vendredi</span>
                        <span className="text-foreground">{agency.hours.weekdays}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-foreground/70">Samedi</span>
                        <span className="text-foreground">{agency.hours.saturday}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-foreground/70">Dimanche</span>
                        <span className="text-foreground">{agency.hours.sunday}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Button 
                    size="sm" 
                    className="flex-1 bg-accent text-accent-foreground hover:bg-comatra-highlight text-xs"
                    onClick={() => window.open(`https://maps.google.com?q=${agency.coordinates.lat},${agency.coordinates.lng}`, '_blank')}
                    data-testid={`button-directions-${agency.id}`}
                  >
                    Itinéraire
                  </Button>
                  <Button 
                    size="sm" 
                    variant="secondary" 
                    className="flex-1 text-xs"
                    onClick={() => window.open(`tel:${agency.phone}`, '_blank')}
                    data-testid={`button-call-${agency.id}`}
                  >
                    Appeler
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="flex-1 text-xs"
                    onClick={() => window.open(`mailto:${agency.email}`, '_blank')}
                    data-testid={`button-email-${agency.id}`}
                  >
                    Email
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Map */}
        <div className="bg-card rounded-lg shadow-lg p-6">
          <h2 className="font-heading font-semibold text-xl mb-4 text-primary">
            Localisation Interactive
          </h2>
          <p className="text-foreground/70 mb-6">
            Cliquez sur les marqueurs pour obtenir plus d'informations sur chaque agence
          </p>
          <GoogleMaps agencies={agencies} />
        </div>

        {/* Contact CTA */}
        <div className="mt-16 text-center">
          <h3 className="font-heading font-bold text-2xl mb-4 text-primary">
            Besoin d'aide pour choisir ?
          </h3>
          <p className="text-foreground/70 mb-8 max-w-2xl mx-auto">
            Nos équipes sont à votre disposition pour vous orienter vers l'agence la plus proche et répondre à vos besoins spécifiques.
          </p>
          <Button 
            size="lg" 
            className="bg-accent text-accent-foreground hover:bg-comatra-highlight transition-colors"
            data-testid="button-contact-agencies"
          >
            Nous contacter
          </Button>
        </div>
      </div>
    </div>
  );
}
