import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { FiMenu, FiX } from "react-icons/fi";
import { useIsMobile } from "@/hooks/use-mobile";

export default function Header() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isMobile = useIsMobile();

  const navigation = [
    { name: "Accueil", href: "/" },
    { name: "À propos", href: "/about" },
    { name: "Produits", href: "/products" },
    { name: "Agences", href: "/agencies" },
    { name: "Partenaires", href: "/partners" },
    { name: "Actualités", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ];

  const isActiveLink = (href: string) => {
    if (href === "/" && location === "/") return true;
    if (href !== "/" && location.startsWith(href)) return true;
    return false;
  };

  const NavLinks = ({ mobile = false }) => (
    <>
      {navigation.map((item) => (
        <Link
          key={item.name}
          href={item.href}
          className={`${
            mobile ? "block py-2" : ""
          } text-foreground hover:text-accent transition-colors font-medium ${
            isActiveLink(item.href) ? "text-accent" : ""
          }`}
          onClick={() => mobile && setMobileMenuOpen(false)}
          data-testid={`nav-link-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
        >
          {item.name}
        </Link>
      ))}
    </>
  );

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3" data-testid="logo-link">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">🐟</span>
            </div>
            <div>
              <h1 className="font-heading font-bold text-lg text-primary">COMATRA FISH MARINE</h1>
              <p className="text-xs text-muted-foreground">Pêche Durable</p>
            </div>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <NavLinks />
          </nav>
          
          {/* CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            <Link href="/contact">
              <Button 
                className="bg-accent text-accent-foreground hover:bg-comatra-highlight transition-colors"
                data-testid="button-quote-request"
              >
                Demander un devis
              </Button>
            </Link>
          </div>
          
          {/* Mobile Menu Button */}
          {isMobile && (
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="md:hidden"
                  data-testid="button-mobile-menu"
                >
                  <FiMenu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-64">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                      <span className="text-primary-foreground font-bold">🐟</span>
                    </div>
                    <span className="font-heading font-bold text-primary">CFM</span>
                  </div>
                </div>
                <nav className="space-y-4">
                  <NavLinks mobile />
                  <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                    <Button 
                      className="w-full mt-4 bg-accent text-accent-foreground hover:bg-comatra-highlight transition-colors"
                      data-testid="button-mobile-quote-request"
                    >
                      Demander un devis
                    </Button>
                  </Link>
                </nav>
              </SheetContent>
            </Sheet>
          )}
        </div>
      </div>
    </header>
  );
}
