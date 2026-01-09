import { MousePointer, CreditCard, Mail, Rocket } from "lucide-react";

const steps = [
  {
    icon: MousePointer,
    step: "01",
    title: "Click Buy Now",
    description: "You'll be asked for your name & email address.",
  },
  {
    icon: CreditCard,
    step: "02",
    title: "Pay Securely",
    description: "Pay ₹99/₹129 securely via our payment gateway.",
  },
  {
    icon: Mail,
    step: "03",
    title: "Check Your Email",
    description: "You'll instantly receive the Canva Pro Access Link.",
  },
  {
    icon: Rocket,
    step: "04",
    title: "Join & Create",
    description: "Join the workspace and enjoy Canva Pro for lifetime!",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-20 bg-gradient-section">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Get started in just 4 simple steps
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={step.step} className="relative">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-border" />
              )}
              
              <div className="text-center">
                <div className="relative inline-flex">
                  <div className="w-24 h-24 rounded-2xl bg-card shadow-card flex items-center justify-center mb-6">
                    <step.icon className="w-10 h-10 text-primary" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gradient-cta text-accent-foreground text-sm font-bold flex items-center justify-center">
                    {step.step}
                  </span>
                </div>
                
                <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
