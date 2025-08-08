import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Droplets, 
  Zap, 
  Thermometer, 
  Bell, 
  Shield, 
  Smartphone,
  BatteryFull,
  Sparkles 
} from "lucide-react";
import sipstaDisplay from "@/assets/sipsta-display.jpg";

export const FeaturesSection = () => {
  const features = [
    {
      icon: Droplets,
      title: "UV-C Purification",
      description: "Eliminates 99.9% of bacteria, viruses, and harmful microorganisms",
      color: "text-blue-500",
      bgColor: "bg-blue-50"
    },
    {
      icon: Zap,
      title: "Self-Cleaning",
      description: "Automatic UV cleaning cycle every 2 hours keeps your bottle fresh",
      color: "text-purple-500",
      bgColor: "bg-purple-50"
    },
    {
      icon: Thermometer,
      title: "Temperature Display",
      description: "Real-time temperature monitoring with optimal drinking alerts",
      color: "text-orange-500",
      bgColor: "bg-orange-50"
    },
    {
      icon: Bell,
      title: "Smart Reminders",
      description: "Personalized hydration reminders based on your activity level",
      color: "text-green-500",
      bgColor: "bg-green-50"
    },
    {
      icon: Shield,
      title: "BPA-Free Materials",
      description: "Premium borosilicate glass with food-grade stainless steel",
      color: "text-gray-500",
      bgColor: "bg-gray-50"
    },
    {
      icon: Smartphone,
      title: "App Integration",
      description: "Connect to the Sipsta app for detailed hydration analytics",
      color: "text-indigo-500",
      bgColor: "bg-indigo-50"
    },
    {
      icon: BatteryFull,
      title: "Long Battery Life",
      description: "30-day battery life with USB-C fast charging",
      color: "text-green-500",
      bgColor: "bg-green-50"
    },
    {
      icon: Sparkles,
      title: "LED Indicators",
      description: "Beautiful LED light patterns show purification status",
      color: "text-cyan-500",
      bgColor: "bg-cyan-50"
    }
  ];

  return (
    <section id="features-section" className="pt-8 pb-20 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <Badge className="wellness-badge mb-4" style={{ color: 'hsl(200, 100%, 75%)' }}>
            <Sparkles className="h-3 w-3 mr-1" />
            Advanced Technology
          </Badge>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold mb-6">
            Revolutionary Features for
            <span className="bg-gradient-primary bg-clip-text text-transparent font-extrabold"> Better Health</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Sipsta combines cutting-edge UV-C technology with smart sensors to deliver 
            the cleanest, safest drinking experience while keeping you perfectly hydrated.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          {/* Product Display Image */}
          <div className="relative">
            <img
              src="/lovable-uploads/1274350a-2ba0-45e6-8465-7c296f032d49.png"
              alt="Sipsta Smart Display with Temperature Reading"
              className="w-full max-w-md mx-auto rounded-2xl shadow-premium floating"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-2xl" />
          </div>

          {/* Smart Display Info */}
          <div className="space-y-6">
            <h3 className="font-heading text-3xl font-bold">Intelligent Digital Display</h3>
            <p className="text-lg text-muted-foreground">
              The crystal-clear OLED display shows real-time temperature, 
              hydration progress, purification status, and battery level at a glance.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                  <Thermometer className="h-4 w-4 text-primary" />
                </div>
                <span>Temperature accurate to ±0.1°C</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                  <Droplets className="h-4 w-4 text-primary" />
                </div>
                <span>Hydration tracking with daily goals</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                  <Bell className="h-4 w-4 text-primary" />
                </div>
                <span>Customizable reminder intervals</span>
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="group hover:shadow-card transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-6 text-center">
                <div className={`w-16 h-16 ${feature.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                  <feature.icon className={`h-8 w-8 ${feature.color}`} />
                </div>
                <h3 className="font-heading text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};