import { useEffect } from "react";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  X, 
  ShoppingCart, 
  Plus, 
  Minus, 
  ArrowRight, 
  Gift,
  Star
} from "lucide-react";
import { useNavigate } from "react-router-dom";

interface CartSidePanelProps {
  isOpen: boolean;
  onClose: () => void;
  lastAddedItem?: string;
}

export const CartSidePanel = ({ isOpen, onClose, lastAddedItem }: CartSidePanelProps) => {
  const { items, totalItems, totalPrice, updateQuantity, removeItem } = useCart();
  const navigate = useNavigate();

  // Bundle discount tiers
  const discountTiers = [
    { threshold: 0, discount: 0, label: "No discount" },
    { threshold: 50, discount: 10, label: "10% off at £50+" },
    { threshold: 100, discount: 20, label: "20% off at £100+" },
    { threshold: 150, discount: 30, label: "30% off at £150+" },
  ];

  const getCurrentTier = () => {
    return discountTiers
      .slice()
      .reverse()
      .find(tier => totalPrice >= tier.threshold) || discountTiers[0];
  };

  const getNextTier = () => {
    return discountTiers.find(tier => tier.threshold > totalPrice);
  };

  const currentTier = getCurrentTier();
  const nextTier = getNextTier();
  
  const discountAmount = (totalPrice * currentTier.discount) / 100;
  const finalPrice = totalPrice - discountAmount;
  
  const progressToNextTier = nextTier 
    ? Math.min((totalPrice / nextTier.threshold) * 100, 100)
    : 100;

  const amountToNextTier = nextTier ? nextTier.threshold - totalPrice : 0;

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  const handleContinueShopping = () => {
    onClose();
  };

  const handleGoToCart = () => {
    navigate('/cart');
    onClose();
  };

  const handleQuantityChange = (id: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(id);
    } else {
      updateQuantity(id, newQuantity);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 z-50 animate-fade-in"
        onClick={onClose}
      />
      
      {/* Side Panel */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-background shadow-2xl z-50 animate-slide-in-right">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b">
            <div className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5" />
              <h2 className="text-lg font-bold">Cart ({totalItems})</h2>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Bundle Discount Section */}
          {totalPrice > 0 && (
            <div className="p-6 border-b bg-gradient-to-r from-primary/5 to-accent/5">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Gift className="h-4 w-4 text-primary" />
                  <span className="font-semibold text-sm">Bundle & Save</span>
                </div>
                
                {currentTier.discount > 0 && (
                  <Badge className="bg-wellness-green text-white">
                    <Star className="h-3 w-3 mr-1" />
                    {currentTier.discount}% OFF Applied!
                  </Badge>
                )}
                
                {nextTier && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress to {nextTier.label}</span>
                      <span className="font-medium">£{amountToNextTier.toFixed(2)} to go</span>
                    </div>
                    <Progress value={progressToNextTier} className="h-2" />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-12">
                <ShoppingCart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Your cart is empty</p>
              </div>
            ) : (
              items.map((item) => (
                <div 
                  key={item.id} 
                  className={`p-4 border rounded-lg transition-all duration-300 ${
                    lastAddedItem === item.id ? 'ring-2 ring-primary bg-primary/5' : 'hover:bg-muted/50'
                  }`}
                >
                  <div className="flex gap-3">
                    {/* Product Image */}
                    <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center overflow-hidden flex-shrink-0">
                      {item.image ? (
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-full h-full object-contain"
                        />
                      ) : (
                        <ShoppingCart className="h-6 w-6 text-muted-foreground" />
                      )}
                    </div>
                    
                    {/* Product Details */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-sm leading-4 mb-1 truncate">{item.name}</h3>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-bold text-primary">£{item.price}</span>
                        {item.originalPrice && (
                          <span className="text-xs text-muted-foreground line-through">
                            £{item.originalPrice}
                          </span>
                        )}
                      </div>
                      
                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                          className="h-6 w-6 p-0"
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                          className="h-6 w-6 p-0"
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                    
                    {/* Item Total */}
                    <div className="text-right">
                      <div className="font-bold text-sm">£{(item.price * item.quantity).toFixed(2)}</div>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => removeItem(item.id)}
                        className="h-6 text-xs text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        Remove
                      </Button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="border-t p-6 space-y-4">
              {/* Totals */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Subtotal</span>
                  <span>£{totalPrice.toFixed(2)}</span>
                </div>
                {currentTier.discount > 0 && (
                  <div className="flex justify-between text-sm text-wellness-green">
                    <span>Bundle Discount ({currentTier.discount}%)</span>
                    <span>-£{discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between font-bold text-lg border-t pt-2">
                  <span>Total</span>
                  <span className="text-primary">£{finalPrice.toFixed(2)}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <Button 
                  size="lg" 
                  className="w-full group"
                  onClick={handleGoToCart}
                >
                  Go to Cart & Checkout
                  <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="w-full"
                  onClick={handleContinueShopping}
                >
                  Continue Shopping
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};