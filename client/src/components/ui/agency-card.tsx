import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface Agency {
  id: number;
  name: string;
  address: string;
  phone: string;
  email: string;
  image: string;
  alt: string;
}

interface AgencyCardProps {
  agency: Agency;
}

export default function AgencyCard({ agency }: AgencyCardProps) {
  const handleDirections = () => {
    const query = encodeURIComponent(agency.address);
    window.open(`https://maps.google.com?q=${query}`, '_blank');
  };

  const handleCall = () => {
    window.open(`tel:${agency.phone}`, '_blank');
  };

  return (
    <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <img 
        src={agency.image} 
        alt={agency.alt} 
        className="w-full h-32 object-cover"
        data-testid={`img-agency-${agency.id}`}
      />
      <CardContent className="p-6">
        <h3 className="font-heading font-semibold text-xl mb-3 text-primary">
          {agency.name}
        </h3>
        <div className="space-y-2 text-sm text-foreground/70 mb-4">
          <p className="flex items-center">
            <span className="mr-2">📍</span>
            {agency.address}
          </p>
          <p className="flex items-center">
            <span className="mr-2">📞</span>
            {agency.phone}
          </p>
          <p className="flex items-center">
            <span className="mr-2">📧</span>
            {agency.email}
          </p>
        </div>
        <div className="flex gap-2">
          <Button 
            size="sm" 
            className="flex-1 bg-accent text-accent-foreground hover:bg-comatra-highlight transition-colors text-xs"
            onClick={handleDirections}
            data-testid={`button-directions-${agency.id}`}
          >
            Itinéraire
          </Button>
          <Button 
            size="sm" 
            variant="secondary" 
            className="flex-1 text-xs"
            onClick={handleCall}
            data-testid={`button-call-${agency.id}`}
          >
            Appeler
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
