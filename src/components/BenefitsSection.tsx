import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Heart, 
  Shield, 
  Zap, 
  Target, 
  Users, 
  Award,
  TrendingUp,
  Clock
} from "lucide-react";
import sipstaLifestyle from "@/assets/sipsta-lifestyle-1.jpg";

export const BenefitsSection = () => {
  const benefits = [
    {
      icon: Heart,
      title: "Better Health",
      description: "Pure water free from harmful contaminants supports your immune system and overall wellness",
      color: "text-red-500",
      bgColor: "bg-red-50"
    },
    {
      icon: Shield,
      title: "Travel Confidence",
      description: "Drink safely from any water source worldwide - no more worrying about water quality",
      color: "text-primary",
      bgColor: "bg-primary/10"
    },
    {
      icon: Target,
      title: "Hydration Goals",
      description: "Smart tracking helps you meet daily hydration targets with personalized reminders",
      color: "text-green-500",
      bgColor: "bg-green-50"
    },
    {
      icon: Zap,
      title: "Convenience",
      description: "No filters to replace, no maintenance required - just fill, purify, and drink",
      color: "text-purple-500",
      bgColor: "bg-purple-50"
    }
  ];

  const stats = [
    { number: "10,000+", label: "Happy Customers", icon: Users },
    { number: "99.9%", label: "Purification Rate", icon: Shield },
    { number: "30 Days", label: "Battery Life", icon: Clock },
    { number: "4.9/5", label: "User Rating", icon: Award }
  ];

  return (
    <section className="py-20 bg-gradient-wellness">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <Badge className="wellness-badge mb-4">
            <Heart className="h-3 w-3 mr-1" />
            Stay Hydrated Smarter
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Transform Your 
            <span className="bg-gradient-primary bg-clip-text text-transparent"> Health Journey</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Sipsta isn't just a water bottle - it's your personal hydration coach, 
            health guardian, and travel companion all in one revolutionary device.
          </p>
        </div>

        {/* Lifestyle Image & Benefits */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          <div className="relative">
            <img
              src={sipstaLifestyle}
              alt="Active lifestyle with Sipsta"
              className="w-full rounded-2xl shadow-premium"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent rounded-2xl" />
          </div>

          <div className="space-y-8">
            <h3 className="text-3xl font-bold">Wellness Made Simple</h3>
            
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className={`w-12 h-12 ${benefit.bgColor} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <benefit.icon className={`h-6 w-6 ${benefit.color}`} />
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-2">{benefit.title}</h4>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center group hover:shadow-card transition-all duration-300">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <stat.icon className="h-8 w-8 text-primary" />
                </div>
                <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quote/Testimonial */}
        <div className="text-center mt-16">
          <div className="glass-card max-w-4xl mx-auto p-8 rounded-2xl">
            <blockquote className="text-2xl font-medium text-foreground mb-4">
              "Sipsta has completely changed how I think about hydration. 
              I feel safer drinking water anywhere, and the smart reminders 
              have helped me drink 40% more water daily."
            </blockquote>
            <div className="flex items-center justify-center gap-3">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <span className="text-lg font-semibold text-primary">SM</span>
              </div>
              <div>
                <div className="font-semibold">Sarah Martinez</div>
                <div className="text-sm text-muted-foreground">Fitness Enthusiast</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};