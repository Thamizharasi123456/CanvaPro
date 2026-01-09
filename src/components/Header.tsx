import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-lg">
      <div className="container flex h-20 items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
         <img src="/logo.png" alt="Logo" width={100} height={100} className="h-16 w-auto object-contain" />
         <span className="text-xl font-bold text-gradient">CanvaPro.Agnabyte</span>
        </Link>
        
        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm">
          <a href="#benefits" className="text-muted-foreground hover:text-foreground transition-colors">
            Benefits
          </a>
          <a href="#how-it-works" className="text-muted-foreground hover:text-foreground transition-colors">
            How It Works
          </a>
          <a href="#faq" className="text-muted-foreground hover:text-foreground transition-colors">
            FAQ
          </a>
        </nav>
        
        {/* CTA */}
        <Link to="/checkout">
          <Button className="bg-gradient-cta shadow-sm hover:shadow-cta transition-all">
            Buy Now
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </Link>
      </div>
    </header>
  );
};

export default Header;
