import { Star, Shield, Rocket, Mail, CheckCircle } from "lucide-react";

const trustItems = [
  { icon: Star, title: "Thousands Served", description: "Happy customers worldwide" },
  { icon: Shield, title: "Secure Payment", description: "Stripe encrypted processing" },
  { icon: Rocket, title: "Instant Delivery", description: "Access within minutes" },
  { icon: Mail, title: "Email Support", description: "Quick response time" },
  { icon: CheckCircle, title: "Verified Access", description: "Legitimate access link" },
];

const TrustSection = () => {
  return (
    <section className="py-20 bg-gradient-section">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Us</h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Trusted by thousands of creators and students
          </p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-6 md:gap-10">
          {trustItems.map((item) => (
            <div key={item.title} className="flex flex-col items-center text-center max-w-[140px]">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-semibold text-sm mb-1">{item.title}</h4>
              <p className="text-xs text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
        
        {/* Testimonial */}
        <div className="max-w-2xl mx-auto mt-16 p-6 md:p-8 rounded-2xl bg-card shadow-soft text-center">
          <div className="flex justify-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-accent text-accent" />
            ))}
          </div>
          <p className="text-lg italic text-muted-foreground mb-4">
            "Got my access instantly! All the Pro features work perfectly. Best investment for my design needs."
          </p>
          <p className="font-semibold">— Priya S., Student</p>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
