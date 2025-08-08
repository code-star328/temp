import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import uvcPurification from "@/assets/uvc-purification.jpg";

export const HowItWorksSection = () => {
  const steps = [
    {
      step: "01",
      title: "Fill & Activate",
      description: "Fill your Sipsta with any water source and press the power button to activate UV-C purification."
    },
    {
      step: "02",
      title: "UV-C Purification",
      description: "Advanced UV-C LEDs eliminate 99.9% of harmful bacteria, viruses, and microorganisms in just 60 seconds."
    },
    {
      step: "03",
      title: "Smart Monitoring",
      description: "Intelligent sensors track temperature, hydration levels, and send personalized reminders to your phone."
    },
    {
      step: "04",
      title: "Stay Hydrated",
      description: "Enjoy pure, clean water while Sipsta automatically maintains optimal conditions and cleanliness."
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <Badge className="wellness-badge mb-4">
            <Play className="h-3 w-3 mr-1" />
            How It Works
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Pure Water in 
            <span className="bg-gradient-primary bg-clip-text text-transparent"> 4 Simple Steps</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Sipsta's revolutionary UV-C technology makes getting clean, safe water 
            effortless wherever you are - from tap water to natural sources.
          </p>
        </div>

        {/* UV-C Explanation */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="space-y-6">
            <h3 className="text-3xl font-bold">Why UV-C Purification?</h3>
            <p className="text-lg text-muted-foreground">
              UV-C light at 254nm wavelength is proven to destroy the DNA of harmful 
              microorganisms, making them unable to reproduce or cause illness. 
              It's the same technology used in hospitals and water treatment facilities.
            </p>
            
            <div className="space-y-4">
              <div className="glass-card p-4 rounded-lg">
                <h4 className="font-semibold text-primary mb-2">99.9% Effective</h4>
                <p className="text-sm text-muted-foreground">
                  Eliminates bacteria like E.coli, Salmonella, and viruses including Norovirus
                </p>
              </div>
              <div className="glass-card p-4 rounded-lg">
                <h4 className="font-semibold text-primary mb-2">Chemical-Free</h4>
                <p className="text-sm text-muted-foreground">
                  No harmful chemicals, chlorine, or filters needed - just pure UV light
                </p>
              </div>
              <div className="glass-card p-4 rounded-lg">
                <h4 className="font-semibold text-primary mb-2">Instant Results</h4>
                <p className="text-sm text-muted-foreground">
                  Complete purification in just 60 seconds with visual confirmation
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <img
              src={uvcPurification}
              alt="UV-C Purification Process"
              className="w-full max-w-md mx-auto rounded-2xl shadow-premium"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-2xl" />
          </div>
        </div>

        {/* Steps Process */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <Card key={index} className="relative group hover:shadow-card transition-all duration-300">
              <CardContent className="p-6">
                <div className="text-4xl font-bold text-primary/20 mb-4">{step.step}</div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.description}</p>
              </CardContent>
              
              {/* Arrow connector */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                  <ArrowRight className="h-6 w-6 text-primary/30" />
                </div>
              )}
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <Button size="xl" variant="premium" className="group">
            Experience Sipsta Today
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
};