import { Check } from "lucide-react";

const OfferSection = () => {
  return (
    <section className="py-20">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Offer Details</h2>
            <p className="text-muted-foreground">Clear and transparent pricing</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Starter Plan */}
            <div className="relative p-8 rounded-2xl bg-card shadow-card border border-border overflow-hidden">
              <div className="mb-6">
                <h3 className="text-xl font-bold mb-2">Starter Access</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold">₹9</span>
                  <span className="text-muted-foreground">one-time</span>
                </div>
              </div>
              
              <ul className="space-y-3 mb-8">
                {["Full Canva Pro Access", "Premium Templates", "AI Tools Access", "Instant Email Delivery", "Lifetime under workspace"].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                      <Check className="w-3 h-3 text-primary" />
                    </div>
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Premium Plan */}
            <div className="relative p-8 rounded-2xl bg-gradient-hero text-primary-foreground shadow-glow overflow-hidden">
              <div className="absolute top-4 right-4 px-3 py-1 bg-accent rounded-full text-xs font-semibold">
                Popular
              </div>
              
              <div className="mb-6">
                <h3 className="text-xl font-bold mb-2">Premium Access</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold">₹129</span>
                  <span className="opacity-80">one-time</span>
                </div>
              </div>
              
              <ul className="space-y-3 mb-8">
                {[
                  "Everything in Starter",
                  "Priority Support",
                  "Extended Brand Kit",
                  "Team Collaboration",
                  "Lifetime under workspace",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                      <Check className="w-3 h-3" />
                    </div>
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <p className="text-center text-sm text-muted-foreground mt-8">
            <strong>Note:</strong> Join using the same email used during payment to activate access.
          </p>
        </div>
      </div>
    </section>
  );
};

export default OfferSection;
