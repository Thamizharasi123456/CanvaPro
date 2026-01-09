import { 
  Crown, 
  Layout, 
  Download, 
  Palette, 
  Sparkles, 
  Users, 
  GraduationCap, 
  Infinity, 
  Mail 
} from "lucide-react";

const benefits = [
  { icon: Crown, title: "Full Canva Pro Access", description: "Complete access to all Pro features" },
  { icon: Layout, title: "Premium Templates", description: "Thousands of professional templates" },
  { icon: Download, title: "Unlimited Exports", description: "Export in any format, any size" },
  { icon: Palette, title: "Brand Kit Options", description: "Create your brand identity" },
  { icon: Sparkles, title: "AI Tools Included", description: "Magic Write, Magic Edit & more" },
  { icon: Users, title: "Collaboration Tools", description: "Work with your team seamlessly" },
  { icon: GraduationCap, title: "Classroom Access", description: "Teacher plan features included" },
  { icon: Infinity, title: "Lifetime Validity", description: "Under the workspace forever" },
  { icon: Mail, title: "Instant Delivery", description: "Get access link via email" },
];

const BenefitsSection = () => {
  return (
    <section id="benefits" className="py-20 bg-gradient-section">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What You Get</h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Everything you need to create stunning designs
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div 
              key={benefit.title}
              className="group p-6 rounded-2xl bg-card shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <benefit.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{benefit.title}</h3>
              <p className="text-muted-foreground text-sm">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
