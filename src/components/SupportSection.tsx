import { Mail, MessageCircle, Clock } from "lucide-react";

const SupportSection = () => {
  return (
    <section className="py-20 bg-gradient-section">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Need Help?</h2>
          <p className="text-muted-foreground mb-10">
            Our support team is ready to assist you
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-card shadow-soft">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-semibold mb-2">Email Support</h4>
              <p className="text-sm text-muted-foreground">support@canvapro.store</p>
            </div>
            
            <div className="p-6 rounded-2xl bg-card shadow-soft">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-semibold mb-2">WhatsApp</h4>
              <p className="text-sm text-muted-foreground">Available on request</p>
            </div>
            
            <div className="p-6 rounded-2xl bg-card shadow-soft">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-semibold mb-2">Response Time</h4>
              <p className="text-sm text-muted-foreground">Within 24 hours</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SupportSection;
