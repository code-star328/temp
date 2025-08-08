import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";

export const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Is UV-C light safe for drinking water?",
      answer: "Absolutely! UV-C purification is FDA-approved and used worldwide in hospitals, restaurants, and water treatment facilities. It kills harmful microorganisms without adding chemicals or changing water taste. The UV-C light is contained within the bottle and poses no risk to users."
    },
    {
      question: "How long does the battery last?",
      answer: "Sipsta's high-efficiency battery lasts up to 30 days with normal use (3-4 purification cycles daily). The USB-C fast charging takes just 2 hours for a full charge. The smart display shows remaining battery life at all times."
    },
    {
      question: "What materials is Sipsta made from?",
      answer: "Sipsta features premium borosilicate glass (the same used in laboratory equipment) with food-grade stainless steel accents. All materials are BPA-free, phthalate-free, and completely non-toxic. The glass is shatter-resistant and thermal shock resistant."
    },
    {
      question: "Does it work with all types of water?",
      answer: "Yes! Sipsta purifies tap water, bottled water, well water, and even natural sources like streams and lakes. However, we recommend pre-filtering extremely murky water for optimal UV-C penetration and effectiveness."
    },
    {
      question: "How do I know the purification is working?",
      answer: "The smart display shows real-time purification status with LED indicators. Blue light indicates active purification, green confirms completion. The app also provides detailed purification logs and water quality reports."
    },
    {
      question: "Can I use it while traveling internationally?",
      answer: "Absolutely! Sipsta is designed for global travel. The USB-C charger works worldwide (100-240V), and the purification technology is effective against international water contaminants. Many travel bloggers recommend it for worry-free hydration abroad."
    },
    {
      question: "How often do I need to clean it?",
      answer: "Sipsta self-cleans automatically every 2 hours when in use. For manual cleaning, simply rinse with warm water. The UV-C technology prevents biofilm and bacterial growth, so deep cleaning is needed only monthly."
    },
    {
      question: "What's included with my purchase?",
      answer: "Your Sipsta package includes the smart water bottle, USB-C charging cable, protective carrying case, quick start guide, and 1-year manufacturer warranty. The Sipsta app is free to download on iOS and Android."
    },
    {
      question: "Can I return it if I'm not satisfied?",
      answer: "Yes! We offer a 30-day money-back guarantee. If you're not completely satisfied with your Sipsta, return it in original condition for a full refund. We also provide a 1-year warranty covering all manufacturing defects."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <Badge className="bg-blue-50 text-black mb-4">
            <HelpCircle className="h-3 w-3 mr-1" />
            Common Questions
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Frequently Asked
            <span className="bg-gradient-primary bg-clip-text text-transparent"> Questions</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Everything you need to know about Sipsta's technology, safety, and features. 
            Can't find your answer? Contact our support team anytime.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {faqs.map((faq, index) => (
            <Card key={index} className="mb-4 overflow-hidden">
              <CardContent className="p-0">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-muted/50 transition-colors"
                >
                  <h3 className="text-lg font-semibold pr-4">{faq.question}</h3>
                  {openIndex === index ? (
                    <ChevronUp className="h-5 w-5 text-primary flex-shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                  )}
                </button>
                
                {openIndex === index && (
                  <div className="px-6 pb-6 animate-fade-in">
                    <p className="text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Contact Support CTA */}
        <div className="text-center mt-16">
          <div className="glass-card inline-block p-6 rounded-2xl">
            <h3 className="text-xl font-semibold mb-2">Still have questions?</h3>
            <p className="text-muted-foreground mb-4">
              Our support team is here to help you 24/7
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a 
                href="mailto:support@sipsta.com"
                className="text-primary hover:text-primary-glow transition-colors"
              >
                support@sipsta.com
              </a>
              <span className="hidden sm:inline text-muted-foreground">•</span>
              <a 
                href="tel:+1-800-SIPSTA"
                className="text-primary hover:text-primary-glow transition-colors"
              >
                1-800-SIPSTA
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};