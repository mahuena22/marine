import { Link } from "wouter";
import { FiFacebook, FiLinkedin, FiInstagram } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-primary-foreground/20 rounded-lg flex items-center justify-center">
                <span className="text-xl">🐟</span>
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg">COMATRA FISH MARINE</h3>
                <p className="text-sm text-primary-foreground/70">Pêche Durable</p>
              </div>
            </div>
            <p className="text-primary-foreground/80 text-sm">
              Qualité, durabilité et innovation pour une alimentation halieutique saine.
            </p>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">Liens Rapides</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  À propos
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Produits
                </Link>
              </li>
              <li>
                <Link href="/agencies" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Agences
                </Link>
              </li>
              <li>
                <Link href="/partners" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Partenaires
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Services */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li><span className="text-primary-foreground/80">Aquaculture RAS</span></li>
              <li><span className="text-primary-foreground/80">Pêche Durable</span></li>
              <li><span className="text-primary-foreground/80">Cold Chain</span></li>
              <li><span className="text-primary-foreground/80">Conseil Technique</span></li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">Contact</h4>
            <div className="space-y-2 text-sm">
              <p className="text-primary-foreground/80">
                <span className="font-medium">Email:</span> contact@comatra.example
              </p>
              <p className="text-primary-foreground/80">
                <span className="font-medium">Téléphone:</span> +229 9X XX XX XX
              </p>
              <p className="text-primary-foreground/80">
                <span className="font-medium">WhatsApp:</span> +229 9X XX XX XX
              </p>
            </div>
            
            {/* Social Media */}
            <div className="flex space-x-4 mt-4">
              <a 
                href="#" 
                className="w-8 h-8 bg-primary-foreground/20 rounded-full flex items-center justify-center hover:bg-primary-foreground/30 transition-colors"
                data-testid="link-facebook"
                aria-label="Facebook"
              >
                <FiFacebook className="w-4 h-4" />
              </a>
              <a 
                href="#" 
                className="w-8 h-8 bg-primary-foreground/20 rounded-full flex items-center justify-center hover:bg-primary-foreground/30 transition-colors"
                data-testid="link-linkedin"
                aria-label="LinkedIn"
              >
                <FiLinkedin className="w-4 h-4" />
              </a>
              <a 
                href="#" 
                className="w-8 h-8 bg-primary-foreground/20 rounded-full flex items-center justify-center hover:bg-primary-foreground/30 transition-colors"
                data-testid="link-instagram"
                aria-label="Instagram"
              >
                <FiInstagram className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm">
            <p className="text-primary-foreground/80 mb-4 md:mb-0">
              © 2024 COMATRA FISH MARINE. Tous droits réservés.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Politique de confidentialité
              </a>
              <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Mentions légales
              </a>
              <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                RGPD
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
