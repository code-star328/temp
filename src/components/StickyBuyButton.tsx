import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Zap } from "lucide-react";

export const StickyBuyButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show button after scrolling past hero section
      setIsVisible(window.scrollY > 800);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleBuyNow = () => {
    document.getElementById("purchase-section")?.scrollIntoView({ 
      behavior: "smooth" 
    });
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-fade-in">
      <Button
        onClick={handleBuyNow}
        size="xl"
        variant="premium"
        className="rounded-full shadow-premium pulse-glow"
      >
        <ShoppingCart className="h-5 w-5" />
        Buy Sipsta Now
        <Zap className="h-4 w-4" />
      </Button>
    </div>
  );
};