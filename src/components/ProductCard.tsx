import { ArrowRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const ProductCard = () => {
  return (
    <section className="py-20">
      <div className="container">
        <div className="max-w-xl mx-auto">
          <div className="relative p-8 md:p-10 rounded-3xl bg-card shadow-card border border-border overflow-hidden">
            {/* Badge */}
            <div className="absolute top-6 right-6 flex items-center gap-1.5 px-3 py-1.5 bg-accent/10 text-accent rounded-full text-xs font-semibold">
              <Zap className="w-3 h-3" />
              Instant Access
            </div>
            
            {/* Product Info */}
            <div className="mb-8">
              <h3 className="text-2xl md:text-3xl font-bold mb-3">
                Canva Pro Lifetime Access
              </h3>
              <p className="text-muted-foreground mb-6">
                Get full access to Canva Pro with all premium features, templates, and AI tools. 
                Lifetime validity under workspace.
              </p>
              
              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-4xl md:text-5xl font-extrabold">₹129</span>
                <span className="text-lg text-muted-foreground line-through">₹4,999/yr</span>
                <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-semibold rounded">
                  97% OFF
                </span>
              </div>
            </div>
            
            {/* CTA */}
            <Link to="/checkout" className="block">
              <Button 
                size="lg" 
                className="w-full bg-gradient-cta shadow-cta hover:shadow-lg hover:scale-[1.02] transition-all duration-300 text-lg py-6 rounded-xl"
              >
                Get Access Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            
            <p className="text-center text-xs text-muted-foreground mt-4">
              Secure payment • Instant delivery • Lifetime access
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductCard;
