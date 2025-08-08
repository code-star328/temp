import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Quote } from "lucide-react";

export const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Dr. Emily Chen",
      role: "Wellness Consultant",
      rating: 5,
      text: "As a health professional, I'm impressed with Sipsta's UV-C technology. It's scientifically sound and gives my patients confidence in their water quality.",
      avatar: "EC"
    },
    {
      name: "Marcus Johnson",
      role: "Travel Blogger",
      rating: 5,
      text: "I've taken Sipsta to 15 countries. Never had a water-related illness since. The peace of mind is invaluable when exploring remote places.",
      avatar: "MJ"
    },
    {
      name: "Lisa Park",
      role: "Fitness Coach",
      rating: 5,
      text: "The hydration tracking keeps my clients accountable. The display showing their progress is a game-changer for forming healthy habits.",
      avatar: "LP"
    },
    {
      name: "David Rodriguez",
      role: "Tech Executive",
      rating: 5,
      text: "Finally, a water bottle that matches my lifestyle. The app integration and smart features make staying hydrated effortless.",
      avatar: "DR"
    },
    {
      name: "Anna Thompson",
      role: "Yoga Instructor",
      rating: 5,
      text: "Sipsta aligns perfectly with my wellness philosophy. Clean technology for a clean body and mind. My students love it too!",
      avatar: "AT"
    },
    {
      name: "James Wilson",
      role: "Outdoor Enthusiast",
      rating: 5,
      text: "Hiking with Sipsta means I can refill from streams without worry. The UV purification works flawlessly, even at high altitudes.",
      avatar: "JW"
    }
  ];

  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <Badge className="wellness-badge mb-4">
            <Star className="h-3 w-3 mr-1" />
            Customer Love
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            What People Say About
            <span className="bg-gradient-primary bg-clip-text text-transparent"> Sipsta</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Join thousands of satisfied customers who've transformed their hydration 
            habits and health with Sipsta's revolutionary technology.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="group hover:shadow-card transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-6">
                {/* Quote Icon */}
                <Quote className="h-8 w-8 text-primary/20 mb-4" />
                
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <blockquote className="text-foreground mb-6 text-sm leading-relaxed">
                  "{testimonial.text}"
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-sm font-semibold text-primary">
                      {testimonial.avatar}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{testimonial.name}</div>
                    <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Overall Rating */}
        <div className="text-center">
          <div className="glass-card inline-block p-6 rounded-2xl">
            <div className="flex items-center gap-4">
              <div className="text-4xl font-bold text-primary">4.9</div>
              <div>
                <div className="flex gap-1 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <div className="text-sm text-muted-foreground">Based on 10,000+ reviews</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};