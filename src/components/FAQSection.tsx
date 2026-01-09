import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How long does access last?",
    answer: "Your access is lifetime under the workspace. As long as the workspace exists, you'll have full Canva Pro access.",
  },
  {
    question: "When will I get the access link?",
    answer: "Instantly! After successful payment, you'll receive the access link in your email within minutes.",
  },
  {
    question: "Do I need a specific email?",
    answer: "Yes, please use the same email for payment and joining the workspace. This ensures smooth activation of your access.",
  },
  {
    question: "Is the payment secure?",
    answer: "Absolutely! We use Stripe for payment processing, which is bank-level secure and trusted by millions of businesses worldwide.",
  },
  {
    question: "Will it work on mobile & laptop?",
    answer: "Yes! Canva Pro works seamlessly on all devices — desktop, laptop, tablet, and mobile. Just login with your account.",
  },
  {
    question: "What if I face any issues?",
    answer: "Our support team is here to help! Reach out via email and we'll resolve any issues promptly.",
  },
];

const FAQSection = () => {
  return (
    <section id="faq" className="py-20">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Got questions? We've got answers.
          </p>
        </div>
        
        <div className="max-w-2xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-card rounded-xl px-6 border border-border shadow-soft"
              >
                <AccordionTrigger className="text-left hover:no-underline py-5">
                  <span className="font-semibold">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
