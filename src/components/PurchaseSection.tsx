import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/contexts/CartContext";
import { CartSidePanel } from "@/components/CartSidePanel";
import { 
  ShoppingCart, 
  Check, 
  Truck, 
  Shield, 
  CreditCard,
  Star,
  Timer,
  Gift
} from "lucide-react";

export const PurchaseSection = () => {
  const [quantity, setQuantity] = useState(1);
  const [selectedPackage, setSelectedPackage] = useState("single");
  const [isCartPanelOpen, setIsCartPanelOpen] = useState(false);
  const [lastAddedItem, setLastAddedItem] = useState<string>("");
  const { addItem } = useCart();

  const packages = [
    {
      id: "single",
      name: "Single Sipsta",
      price: 34.99,
      originalPrice: 49.99,
      savings: 15,
      popular: false,
      description: "Perfect for personal use",
      features: [
        "1x Sipsta Smart Bottle",
        "USB-C Charging Cable",
        "Protective Carrying Case",
        "1-Year Warranty"
      ]
    },
    {
      id: "family",
      name: "Sipsta x2",
      price: 59.99,
      originalPrice: 99.98,
      savings: 39.99,
      popular: true,
      description: "Save 40% - Perfect for couples",
      features: [
        "2x Sipsta Smart Bottles",
        "2x USB-C Charging Cables",
        "2x Protective Cases",
        "Couple App License",
        "1-Year Warranty",
        "Free Next Day Delivery"
      ]
    },
    {
      id: "business",
      name: "Sipsta x3",
      price: 89.99,
      originalPrice: 149.97,
      savings: 59.98,
      popular: false,
      description: "Save 40% - Perfect for families",
      features: [
        "3x Sipsta Smart Bottles",
        "3x USB-C Charging Cables",
        "3x Protective Cases",
        "Family App License",
        "Priority Support",
        "1-Year Warranty",
        "Free Next Day Delivery"
      ]
    }
  ];

  const guarantees = [
    {
      icon: Truck,
      title: "Free Next Day Delivery",
      description: "Ships within 24 hours"
    },
    {
      icon: Shield,
      title: "30-Day Money Back",
      description: "100% satisfaction guarantee"
    },
    {
      icon: CreditCard,
      title: "Secure Payment",
      description: "SSL encrypted checkout"
    }
  ];

  const selectedPkg = packages.find(pkg => pkg.id === selectedPackage);

  return (
    <section id="purchase-section" className="py-20 bg-muted">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <Badge className="bg-blue-50 text-black mb-4">
            <Gift className="h-3 w-3 mr-1" />
            Limited Launch Offer
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Get Your Sipsta
            <span className="bg-gradient-primary bg-clip-text text-transparent"> Today</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Join the hydration revolution with exclusive launch pricing. 
            Free worldwide shipping for a limited time only.
          </p>
        </div>

        {/* Urgency Banner */}
        <div className="text-center mb-12">
          <div className="glass-card inline-block p-4 rounded-2xl border-2 border-primary/20">
            <div className="flex items-center gap-2 text-primary">
              <Timer className="h-5 w-5" />
              <span className="font-semibold">Limited Time: 25% OFF Launch Special</span>
            </div>
          </div>
        </div>

        {/* Package Selection */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {packages.map((pkg) => (
            <Card 
              key={pkg.id} 
              className={`cursor-pointer transition-all duration-300 hover:shadow-premium ${
                selectedPackage === pkg.id 
                  ? 'ring-2 ring-primary shadow-premium' 
                  : 'hover:shadow-card'
              } ${pkg.popular ? 'relative' : ''}`}
              onClick={() => setSelectedPackage(pkg.id)}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground">
                    <Star className="h-3 w-3 mr-1" />
                    Most Popular
                  </Badge>
                </div>
              )}
              
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold mb-2">{pkg.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{pkg.description}</p>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-3xl font-bold text-primary">£{pkg.price}</span>
                      <span className="text-lg text-muted-foreground line-through">£{pkg.originalPrice}</span>
                    </div>
                    <div className="text-sm text-wellness-green font-medium">
                      Save £{pkg.savings}
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  {pkg.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-wellness-green" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Purchase Summary */}
        <div className="max-w-2xl mx-auto">
          <Card className="shadow-premium">
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2">Order Summary</h3>
                <p className="text-muted-foreground">
                  {selectedPkg?.name} - {selectedPkg?.description}
                </p>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center">
                  <span>Subtotal</span>
                  <span className="font-semibold">£{selectedPkg?.originalPrice}</span>
                </div>
                <div className="flex justify-between items-center text-wellness-green">
                  <span>Launch Discount</span>
                  <span className="font-semibold">-£{selectedPkg?.savings}</span>
                </div>
                <div className="flex justify-between items-center text-wellness-green">
                  <span>Free Next Day Delivery</span>
                  <span className="font-semibold">£0</span>
                </div>
                <div className="border-t pt-4">
                  <div className="flex justify-between items-center text-xl font-bold">
                    <span>Total</span>
                    <span className="text-primary">£{selectedPkg?.price}</span>
                  </div>
                </div>
              </div>

              <Button 
                size="xl" 
                variant="premium" 
                className="w-full mb-6 group"
                onClick={() => {
                  if (selectedPkg) {
                    addItem({
                      id: selectedPkg.id,
                      name: selectedPkg.name,
                      price: selectedPkg.price,
                      originalPrice: selectedPkg.originalPrice,
                      features: selectedPkg.features
                    });
                    setLastAddedItem(selectedPkg.id);
                    setIsCartPanelOpen(true);
                  }
                }}
              >
                <ShoppingCart className="h-5 w-5" />
                Add to Cart
                <span className="ml-2 group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </Button>

              {/* Guarantees */}
              <div className="grid grid-cols-3 gap-4 text-center">
                {guarantees.map((guarantee, index) => (
                  <div key={index} className="space-y-2">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto">
                      <guarantee.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm">{guarantee.title}</div>
                      <div className="text-xs text-muted-foreground">{guarantee.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Trust Signals */}
        <div className="text-center mt-12">
          <div className="flex items-center justify-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              <span>SSL Secured</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4" />
              <span>4.9/5 Rating</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="h-4 w-4" />
              <span>Free Next Day Delivery</span>
            </div>
          </div>
        </div>
      </div>

      {/* Cart Side Panel */}
      <CartSidePanel 
        isOpen={isCartPanelOpen} 
        onClose={() => setIsCartPanelOpen(false)}
        lastAddedItem={lastAddedItem}
      />
    </section>
  );
};