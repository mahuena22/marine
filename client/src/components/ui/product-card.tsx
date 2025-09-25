import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";

interface Product {
  id: number;
  name: string;
  description: string;
  image: string;
  alt: string;
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <img 
        src={product.image} 
        alt={product.alt} 
        className="w-full h-48 object-cover"
        data-testid={`img-product-${product.id}`}
      />
      <CardContent className="p-6">
        <h3 className="font-heading font-semibold text-xl mb-3 text-primary">
          {product.name}
        </h3>
        <p className="text-foreground/70 mb-4">
          {product.description}
        </p>
        <Link href="/products">
          <Button 
            className="w-full bg-accent text-accent-foreground hover:bg-comatra-highlight transition-colors font-medium"
            data-testid={`button-learn-more-${product.id}`}
          >
            En savoir plus
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
