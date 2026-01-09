import { useState } from "react";
import { ArrowLeft, Shield, Zap, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { supabase } from "@/lib/supabase";

const Checkout = () => {
  const { toast } = useToast();
  const [selectedPlan, setSelectedPlan] = useState("starter");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  const plans = {
    starter: { name: "Starter Access", price: 9 },
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    if (!window.Razorpay) {
      toast({
        title: "Error",
        description: "Payment gateway failed to load. Please check your internet connection.",
        variant: "destructive",
      });
      return;
    }

    // Initialize Razorpay payment
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID || "YOUR_RAZORPAY_KEY_ID", 
      amount: plans[selectedPlan as keyof typeof plans].price * 100, // Amount in paise
      currency: "INR",
      name: "Canva Pro Lifetime",
      description: plans[selectedPlan as keyof typeof plans].name,
      // image: "/logo.png", // Commented out to prevent CORS errors on localhost
      handler: async function (response: any) {
        toast({
          title: "Payment Successful!",
          description: `Payment ID: ${response.razorpay_payment_id}. Saving order...`,
        });
        
        
        try {
          const { error } = await supabase
            .from('orders')
            .insert([
              {
                payment_id: response.razorpay_payment_id,
                name: formData.name,
                email: formData.email,
                plan: selectedPlan,
                amount: plans[selectedPlan as keyof typeof plans].price,
                status: 'success'
              }
            ]);

          if (error) {
            console.error('Error saving order:', error);
            
            // Handle specific Supabase error for missing table
            if (error.code === 'PGRST205') {
               toast({
                title: "Database Error",
                description: "The 'orders' table does not exist in Supabase. Please run the setup SQL.",
                variant: "destructive",
              });
            } else {
               toast({
                title: "Order Saved Error",
                description: "Payment successful but failed to save order details. Please contact support.",
                variant: "destructive",
              });
            }
          } else {
             toast({
              title: "Order Completed",
              description: "Your order has been saved successfully.",
            });
          }
        } catch (err) {
           console.error('Error:', err);
        }
      },
      prefill: {
        name: formData.name,
        email: formData.email,
      },
      theme: {
        color: "#F37254",
      },
      modal: {
        ondismiss: function() {
          toast({
            title: "Payment Cancelled",
            description: "You cancelled the payment process.",
            variant: "default",
          });
        }
      }
    };

    const rzp = new window.Razorpay(options);
    rzp.on('payment.failed', function (response: any){
        console.error("Payment failed:", response.error);
        toast({
            title: "Payment Failed",
            description: response.error.description || "Something went wrong",
            variant: "destructive",
        });
    });
    rzp.open();
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 py-12">
        <div className="container max-w-4xl">
          {/* Back Link */}
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Order Summary */}
            <div className="order-2 lg:order-1">
              <div className="p-6 md:p-8 rounded-2xl bg-card shadow-card border border-border">
                <h2 className="text-xl font-bold mb-6">Order Summary</h2>
                
                {/* Plan Selection */}
                <RadioGroup
                  value={selectedPlan}
                  onValueChange={setSelectedPlan}
                  className="space-y-4 mb-8"
                >
                  {Object.entries(plans).map(([key, plan]) => (
                    <label
                      key={key}
                      className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        selectedPlan === key 
                          ? "border-primary bg-primary/5" 
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <RadioGroupItem value={key} id={key} />
                        <div>
                          <p className="font-semibold">{plan.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {key === "premium" ? "Includes priority support" : "Basic access"}
                          </p>
                        </div>
                      </div>
                      <span className="text-xl font-bold">₹{plan.price}</span>
                    </label>
                  ))}
                </RadioGroup>
                
                {/* Features */}
                <div className="space-y-3 mb-8">
                  <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                    What's Included
                  </h3>
                  {[
                    "Full Canva Pro Access",
                    "Premium Templates & Elements",
                    "AI Tools (Magic Write, Edit)",
                    "Lifetime under workspace",
                    "Instant Email Delivery",
                  ].map((feature) => (
                    <div key={feature} className="flex items-center gap-3 text-sm">
                      <Check className="w-4 h-4 text-primary" />
                      {feature}
                    </div>
                  ))}
                </div>
                
                {/* Total */}
                <div className="flex items-center justify-between pt-6 border-t border-border">
                  <span className="font-semibold">Total</span>
                  <span className="text-2xl font-bold">
                    ₹{plans[selectedPlan as keyof typeof plans].price}
                  </span>
                </div>
              </div>
            </div>
            
            {/* Checkout Form */}
            <div className="order-1 lg:order-2">
              <h1 className="text-3xl font-bold mb-2">Checkout</h1>
              <p className="text-muted-foreground mb-8">
                Complete your purchase to get instant access
              </p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="h-12"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="h-12"
                  />
                  <p className="text-xs text-muted-foreground">
                    Access link will be sent to this email
                  </p>
                </div>
                
                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full bg-gradient-cta shadow-cta hover:shadow-lg hover:scale-[1.02] transition-all duration-300 text-lg py-6 rounded-xl"
                >
                  Pay ₹{plans[selectedPlan as keyof typeof plans].price}
                </Button>
                
                {/* Trust Badges */}
                <div className="flex items-center justify-center gap-6 pt-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <Shield className="w-4 h-4" />
                    Secure Payment
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Zap className="w-4 h-4" />
                    Instant Access
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Checkout;

