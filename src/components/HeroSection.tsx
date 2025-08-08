
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const HeroSection = () => {
  const navigate = useNavigate();
  
  const handleShopClick = () => {
    navigate("/product");
  };

  return (
    <>
      {/* Top Banner */}
      <div className="w-full py-2 text-center" style={{ backgroundColor: 'hsl(200, 80%, 85%)' }}>
        <p className="text-sm text-white">
          Launch Day Deal: 25% Off + Free Next Day Shipping!
        </p>
      </div>

      {/* Main Hero Section - Full Width */}
      <section className="relative min-h-[50vh] flex items-center overflow-hidden">
        {/* Hero Image Background */}
        <div className="absolute inset-0">
          <img
            src="/lovable-uploads/bb0633ae-6a08-4773-8d59-85fcb52f6369.png"
            alt="Woman holding Sipsta water bottle in gym"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20"></div>
        </div>
        
        {/* Centered Text Content */}
        <div className="relative z-10 w-full h-full flex items-center justify-center px-6">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6">
              Elevate Your
              <br />
              <span className="font-heading font-extrabold" style={{ color: 'hsl(200, 100%, 75%)' }}>Hydration</span>
            </h1>
            
            <p className="text-lg md:text-xl text-white mb-8 max-w-2xl mx-auto">
              Experience pure, UV-purified water with our innovative smart bottle technology.
            </p>
            
            <Button
              size="xl"
              onClick={handleShopClick}
              className="bg-white text-foreground border-2 border-foreground hover:bg-foreground hover:text-white transition-all duration-300 font-semibold tracking-wide px-12 py-4 rounded-full text-lg shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              SHOP NEW ARRIVALS
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Follow-up Section with Additional Imagery */}
      <section className="py-16 bg-gradient-to-b from-stone-50 to-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Feature Card 1 */}
            <div className="group cursor-pointer">
              <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100">
                <div className="aspect-square rounded-xl mb-4 overflow-hidden">
                  <img
                    src="/lovable-uploads/b27f0191-1c64-46ce-b0bb-06f8191700c1.png"
                    alt="Premium water bottle with digital display"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-heading text-lg font-semibold text-foreground mb-2">Premium Materials</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Crafted from BPA-free stainless steel with a sleek, modern finish.
                </p>
              </div>
            </div>

            {/* Feature Card 2 */}
            <div className="group cursor-pointer">
              <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100">
                <div className="aspect-square rounded-xl mb-4 overflow-hidden">
                  <img
                    src="/lovable-uploads/51cd88db-ebb2-41ee-847f-64beaf1454d4.png"
                    alt="Eco-friendly water bottle with water splash effect"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-heading text-lg font-semibold text-foreground mb-2">Eco-Friendly</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Sustainable design that reduces plastic waste and supports the environment.
                </p>
              </div>
            </div>

            {/* Feature Card 3 */}
            <div className="group cursor-pointer md:col-span-2 lg:col-span-1">
              <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100">
                <div className="aspect-square rounded-xl mb-4 overflow-hidden">
                  <img
                    src="/lovable-uploads/95ce4349-1b07-443e-880a-5bad7ac874b7.png"
                    alt="Woman working out with water bottle in gym"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-heading text-lg font-semibold text-foreground mb-2">Lifestyle Ready</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Perfect for work, gym, travel, or daily adventures. Stay hydrated in style.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
