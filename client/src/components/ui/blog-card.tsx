import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

interface Article {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  alt: string;
}

interface BlogCardProps {
  article: Article;
}

export default function BlogCard({ article }: BlogCardProps) {
  const handleReadMore = () => {
    // In a real application, this would navigate to the full article
    console.log(`Reading article: ${article.title}`);
  };

  return (
    <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <img 
        src={article.image} 
        alt={article.alt} 
        className="w-full h-48 object-cover"
        data-testid={`img-article-${article.id}`}
      />
      <CardContent className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <Badge 
            variant="secondary" 
            className={article.category === "R&D" ? "bg-accent text-accent-foreground" : ""}
          >
            {article.category}
          </Badge>
          <span className="text-xs text-foreground/60">
            {article.date} • {article.readTime} de lecture
          </span>
        </div>
        <h3 className="font-heading font-semibold text-lg mb-3 text-primary line-clamp-2">
          {article.title}
        </h3>
        <p className="text-foreground/70 text-sm mb-4 line-clamp-3">
          {article.excerpt}
        </p>
        <Button 
          variant="ghost" 
          className="p-0 h-auto text-accent hover:text-comatra-highlight font-medium text-sm"
          onClick={handleReadMore}
          data-testid={`button-read-article-${article.id}`}
        >
          Lire l'article →
        </Button>
      </CardContent>
    </Card>
  );
}
