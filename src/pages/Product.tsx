import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";
import { CartSidePanel } from "@/components/CartSidePanel";
import { Shield, Truck, RotateCcw, Award, Droplets, Zap, Leaf, Timer, ShoppingCart, ZoomIn } from "lucide-react";

// Extend window type for Shopify Buy Button
declare global {
  interface Window {
    ShopifyBuy: any;
  }
}

const Product = () => {
  const [selectedColor, setSelectedColor] = useState("midnight-black");
  const [currentImage, setCurrentImage] = useState("/lovable-uploads/e7c2eeaa-e125-4e4b-abf8-25a9541e3ca8.png");
  const [isZoomed, setIsZoomed] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [isCartPanelOpen, setIsCartPanelOpen] = useState(false);
  const [lastAddedItem, setLastAddedItem] = useState<string>("");
  const { addItem } = useCart();
  const { toast } = useToast();

  const productColors = [
    { 
      id: "midnight-black", 
      name: "Midnight Black", 
      color: "#1a1a1a",
      mainImage: "/lovable-uploads/e7c2eeaa-e125-4e4b-abf8-25a9541e3ca8.png",
      thumbnails: [
        "/lovable-uploads/e7c2eeaa-e125-4e4b-abf8-25a9541e3ca8.png",
        "/lovable-uploads/100cd63c-c342-482e-a4e2-738876e2e31e.png",
        "/lovable-uploads/447deb58-390c-4763-acb5-39aaf4532a0e.png"
      ]
    },
    { 
      id: "arctic-white", 
      name: "Arctic White", 
      color: "#f8f9fa",
      mainImage: "/lovable-uploads/aeafa91a-26a0-48aa-ac51-2fc1f28431df.png",
      thumbnails: [
        "/lovable-uploads/aeafa91a-26a0-48aa-ac51-2fc1f28431df.png",
        "/lovable-uploads/51cd88db-ebb2-41ee-847f-64beaf1454d4.png",
        "/lovable-uploads/95ce4349-1b07-443e-880a-5bad7ac874b7.png"
      ]
    },
  ];

  const originalPrice = 46.99;
  const salePrice = 34.99;

  const features = [
    {
      icon: <Droplets className="h-8 w-8 text-primary" />,
      title: "Self-cleaning",
      description: "UV-C purification"
    },
    {
      icon: <Timer className="h-8 w-8 text-primary" />,
      title: "24 hours cold",
      description: "Double-wall insulation"
    },
    {
      icon: <Zap className="h-8 w-8 text-primary" />,
      title: "Smart technology",
      description: "App connectivity"
    },
    {
      icon: <Leaf className="h-8 w-8 text-primary" />,
      title: "Eco-friendly",
      description: "BPA-free materials"
    }
  ];

  const currentColorData = productColors.find(color => color.id === selectedColor) || productColors[0];

  const handleColorChange = (colorId: string) => {
    setSelectedColor(colorId);
    const colorData = productColors.find(c => c.id === colorId);
    if (colorData) {
      setCurrentImage(colorData.mainImage);
    }
  };

  const handleThumbnailClick = (image: string) => {
    setCurrentImage(image);
  };

  const handleBuyNow = () => {
    const selectedColorData = productColors.find(c => c.id === selectedColor);
    const shopifyVariantId = selectedColor === 'arctic-white' ? '41234567890123' : '41234567890124'; // Replace with actual Shopify variant IDs
    const checkoutUrl = `https://your-shop.myshopify.com/cart/${shopifyVariantId}:${quantity}`;
    window.open(checkoutUrl, '_blank');
  };

  useEffect(() => {
    setCurrentImage(currentColorData.mainImage);
  }, [selectedColor]);

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      <div className="container mx-auto px-4 lg:px-8 py-8 mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 max-w-7xl mx-auto">
          
          {/* Left Side - Product Images */}
          <div className="space-y-6">
            {/* Main Product Image */}
            <div className="relative aspect-square bg-gray-50 rounded-2xl overflow-hidden group cursor-zoom-in"
                 onMouseEnter={() => setIsZoomed(true)}
                 onMouseLeave={() => setIsZoomed(false)}>
              <img 
                src={currentImage} 
                alt="Sipsta Smart Bottle"
                className={`w-full h-full object-contain transition-transform duration-300 ${
                  isZoomed ? 'scale-110' : 'scale-100'
                }`}
              />
              <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="h-5 w-5 text-gray-600" />
              </div>
            </div>
            
            {/* Thumbnail Images */}
            <div className="flex gap-3 overflow-x-auto">
              {currentColorData.thumbnails.map((thumbnail, index) => (
                <button
                  key={index}
                  onClick={() => handleThumbnailClick(thumbnail)}
                  className={`flex-shrink-0 w-20 h-20 bg-gray-50 rounded-lg overflow-hidden border-2 transition-colors ${
                    currentImage === thumbnail ? 'border-primary' : 'border-transparent hover:border-gray-300'
                  }`}
                >
                  <img 
                    src={thumbnail} 
                    alt={`Sipsta view ${index + 1}`}
                    className="w-full h-full object-contain"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right Side - Product Info */}
          <div className="space-y-8">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
                Sipsta Smart Bottle
              </h1>
              <p className="text-lg text-gray-600 mb-4">500ml</p>
              
              {/* Pricing */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl font-bold text-gray-900">£{salePrice}</span>
                <span className="text-xl text-gray-500 line-through">£{originalPrice}</span>
                <Badge variant="destructive" className="text-sm">25% OFF</Badge>
              </div>
            </div>

            {/* Color Selection */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Color</h3>
              <div className="flex gap-3">
                {productColors.map((color) => (
                  <button
                    key={color.id}
                    onClick={() => handleColorChange(color.id)}
                    className={`relative w-12 h-12 rounded-full border-2 transition-all ${
                      selectedColor === color.id 
                        ? 'border-gray-900 ring-2 ring-gray-900 ring-offset-2' 
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                    style={{ backgroundColor: color.color }}
                    title={color.name}
                  >
                    {selectedColor === color.id && (
                      <div className="absolute inset-0 rounded-full border-2 border-white"></div>
                    )}
                  </button>
                ))}
              </div>
              <p className="text-sm text-gray-600">{currentColorData.name}</p>
            </div>

            {/* Quantity Selection */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Quantity</h3>
              <div className="flex items-center border border-gray-300 rounded-lg w-fit">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
                >
                  -
                </button>
                <span className="px-4 py-2 border-x border-gray-300 min-w-[60px] text-center">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Buy Now Button */}
            <Button 
              onClick={handleBuyNow}
              className="w-full h-14 text-lg font-semibold bg-gray-900 hover:bg-gray-800 text-white rounded-xl transition-colors"
            >
              <ShoppingCart className="h-5 w-5 mr-2" />
              Buy Now - £{(salePrice * quantity).toFixed(2)}
            </Button>

            {/* Trust Signals */}
            <div className="space-y-3 text-sm text-gray-600 border-t pt-6">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4" />
                <span>30-day money-back guarantee</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="h-4 w-4" />
                <span>Free shipping on orders over £50</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4" />
                <span>2-year warranty included</span>
              </div>
            </div>

            {/* Features Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-8 border-t">
              {features.map((feature, index) => (
                <div key={index} className="text-center space-y-2">
                  <div className="mx-auto w-fit p-3 bg-primary/10 rounded-full">
                    {feature.icon}
                  </div>
                  <h4 className="font-semibold text-sm text-gray-900">{feature.title}</h4>
                  <p className="text-xs text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>

            {/* Product Description */}
            <div className="space-y-6 border-t pt-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Pure water, anywhere</h2>
                <p className="text-gray-600 leading-relaxed">
                  The Sipsta Smart Bottle uses advanced UV-C technology to purify water in just 60 seconds, 
                  eliminating 99.99% of harmful bacteria, viruses, and other pathogens. With double-wall 
                  insulation keeping drinks cold for 24 hours or hot for 12 hours, it's the perfect companion 
                  for any adventure.
                </p>
              </div>

              {/* Collapsible Sections */}
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="how-to-use">
                  <AccordionTrigger className="text-left font-semibold">How to use</AccordionTrigger>
                  <AccordionContent className="text-gray-600">
                    <ol className="list-decimal list-inside space-y-2">
                      <li>Fill the bottle with any water source</li>
                      <li>Press the UV-C button on the cap</li>
                      <li>Wait 60 seconds for purification cycle to complete</li>
                      <li>Enjoy clean, safe drinking water</li>
                    </ol>
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="specifications">
                  <AccordionTrigger className="text-left font-semibold">Technical specifications</AccordionTrigger>
                  <AccordionContent className="text-gray-600">
                    <ul className="space-y-2">
                      <li><strong>Capacity:</strong> 500ml (17 fl oz)</li>
                      <li><strong>Material:</strong> Double-wall stainless steel, BPA-free</li>
                      <li><strong>UV-C Technology:</strong> 280nm wavelength, 99.99% purification</li>
                      <li><strong>Battery:</strong> USB-C rechargeable, 30+ cycles per charge</li>
                      <li><strong>Temperature:</strong> Keeps cold 24hrs, hot 12hrs</li>
                      <li><strong>Weight:</strong> 680g</li>
                    </ul>
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="care">
                  <AccordionTrigger className="text-left font-semibold">Care instructions</AccordionTrigger>
                  <AccordionContent className="text-gray-600">
                    <ul className="space-y-2">
                      <li>Hand wash the bottle body with warm soapy water</li>
                      <li>Do not submerge the cap/UV unit in water</li>
                      <li>Clean the cap with a damp cloth</li>
                      <li>Allow to air dry completely before storage</li>
                      <li>Charge regularly for optimal UV-C performance</li>
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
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
    </div>
  );
};

export default Product;