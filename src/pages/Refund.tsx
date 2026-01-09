import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Refund = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-16">
        <div className="container max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-bold mb-8">Refund Policy</h1>
          
          <div className="prose prose-gray max-w-none space-y-6 text-muted-foreground">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Overview</h2>
              <p>
                We strive to ensure customer satisfaction with every purchase. Please read our 
                refund policy carefully before making a purchase.
              </p>
            </section>
            
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Digital Product Nature</h2>
              <p>
                Due to the digital nature of our product (Canva Pro workspace access), refunds are 
                generally not provided once access has been delivered.
              </p>
            </section>
            
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Eligible Refund Cases</h2>
              <p>Refunds may be considered in the following situations:</p>
              <ul className="list-disc pl-6 mt-2 space-y-2">
                <li>Access link was not delivered within 24 hours</li>
                <li>Technical issues preventing access that cannot be resolved by support</li>
                <li>Duplicate payment was made</li>
              </ul>
            </section>
            
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Refund Process</h2>
              <p>
                To request a refund, please contact us at support@canvapro.store with your order 
                details. Refund requests are processed within 5-7 business days.
              </p>
            </section>
            
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Non-Refundable Cases</h2>
              <p>Refunds will not be provided in the following cases:</p>
              <ul className="list-disc pl-6 mt-2 space-y-2">
                <li>Change of mind after access has been granted</li>
                <li>Failure to use the provided email for workspace joining</li>
                <li>Violation of terms of service</li>
              </ul>
            </section>
            
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Contact Us</h2>
              <p>
                For any refund-related queries, please reach out to our support team at 
                support@canvapro.store. We typically respond within 24 hours.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Refund;
