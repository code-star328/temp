import { useState } from "react";
import { Menu, X, Search, User, ShoppingBag } from "lucide-react";
import { Button } from "./ui/button";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import { useShopifyCustomer } from "@/contexts/ShopifyCustomerContext";
import { Badge } from "./ui/badge";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const { totalItems } = useCart();
  const { isAuthenticated, customer } = useShopifyCustomer();

  const navItems = [
    { name: "Home", href: "/", isRoute: true },
    { name: "Features", href: "/features", isRoute: true },
    
    { name: "Product", href: "/product", isRoute: true },
    { name: "About", href: "/about", isRoute: true },
    { name: "Contact", href: "#faq-section", isRoute: false },
  ];

  const handleNavigation = (item: { href: string; isRoute: boolean }) => {
    setIsOpen(false);
    if (item.isRoute) {
      navigate(item.href);
    } else {
      if (item.href.startsWith('#')) {
        const element = document.getElementById(item.href.substring(1));
        element?.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Left Navigation - Desktop */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavigation(item)}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative group py-2"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-foreground transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </div>

          {/* Center Logo */}
          <div className="flex items-center bg-transparent">
            <img 
              src="/lovable-uploads/a4d0565b-e23b-4321-a77f-3b8c6e654f4c.png" 
              alt="Sipsta Logo" 
              className="h-7 lg:h-10 bg-transparent"
              style={{ backgroundColor: 'transparent' }}
            />
          </div>

          {/* Right Icons - Desktop */}
          <div className="hidden lg:flex items-center space-x-4">
            <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full hover:bg-gray-100">
              <Search className="h-5 w-5" />
            </Button>
            {isAuthenticated ? (
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-10 w-10 rounded-full hover:bg-gray-100"
                onClick={() => navigate('/customer-account')}
                title={`Account - ${customer?.firstName || 'Customer'}`}
              >
                <User className="h-5 w-5" />
              </Button>
            ) : (
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-10 w-10 rounded-full hover:bg-gray-100"
                onClick={() => navigate('/customer-auth')}
                title="Login"
              >
                <User className="h-5 w-5" />
              </Button>
            )}
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-10 w-10 rounded-full hover:bg-gray-100 relative"
              onClick={() => navigate('/cart')}
            >
              <ShoppingBag className="h-5 w-5" />
              {totalItems > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 text-xs rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                  {totalItems}
                </Badge>
              )}
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              className="h-10 w-10 rounded-full hover:bg-gray-100"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden border-t border-gray-100 bg-white/95 backdrop-blur-md">
            <div className="flex flex-col py-4 space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleNavigation(item)}
                  className="text-base font-medium text-muted-foreground hover:text-foreground px-4 py-3 rounded-lg hover:bg-gray-50 text-left transition-colors"
                >
                  {item.name}
                </button>
              ))}
              
              {/* Mobile Icons Row */}
              <div className="flex items-center justify-center space-x-6 pt-4 border-t border-gray-100 mt-4">
                <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full hover:bg-gray-100">
                  <Search className="h-5 w-5" />
                </Button>
                {isAuthenticated ? (
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-12 w-12 rounded-full hover:bg-gray-100"
                    onClick={() => navigate('/customer-account')}
                  >
                    <User className="h-5 w-5" />
                  </Button>
                ) : (
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-12 w-12 rounded-full hover:bg-gray-100"
                    onClick={() => navigate('/customer-auth')}
                  >
                    <User className="h-5 w-5" />
                  </Button>
                )}
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-12 w-12 rounded-full hover:bg-gray-100 relative"
                  onClick={() => navigate('/cart')}
                >
                  <ShoppingBag className="h-5 w-5" />
                  {totalItems > 0 && (
                    <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 text-xs rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                      {totalItems}
                    </Badge>
                  )}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
