import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ShoppingCart, 
  Trash2, 
  Plus, 
  Minus, 
  ArrowLeft,
  CreditCard
} from "lucide-react";
import { Link } from "react-router-dom";

const Cart = () => {
  const { items, totalItems, totalPrice, removeItem, updateQuantity, clearCart } = useCart();

  const handleQuantityChange = (id: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(id);
    } else {
      updateQuantity(id, newQuantity);
    }
  };

  // Volume discount calculation
  const getVolumeDiscount = (quantity: number) => {
    if (quantity >= 5) return 0.20; // 20% off for 5+
    if (quantity >= 3) return 0.15; // 15% off for 3+
    if (quantity >= 2) return 0.10; // 10% off for 2+
    return 0; // No discount for single items
  };

  const calculateItemSavings = (item: any) => {
    const discount = getVolumeDiscount(item.quantity);
    if (discount === 0) return null;
    
    const originalTotal = item.price * item.quantity;
    const discountedPrice = item.price * (1 - discount);
    const discountedTotal = discountedPrice * item.quantity;
    const savings = originalTotal - discountedTotal;
    const savingsPercentage = (discount * 100).toFixed(0);
    
    return {
      discount,
      savings,
      savingsPercentage,
      discountedPrice,
      discountedTotal
    };
  };

  const handleCheckout = () => {
    window.location.href = '/checkout';
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-8">
              <ShoppingCart className="h-12 w-12 text-muted-foreground" />
            </div>
            <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
            <p className="text-muted-foreground mb-8">
              Looks like you haven't added any items to your cart yet.
            </p>
            <Link to="/">
              <Button size="lg" className="group">
                <ArrowLeft className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                Continue Shopping
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">Shopping Cart</h1>
              <p className="text-muted-foreground">
                {totalItems} {totalItems === 1 ? 'item' : 'items'} in your cart
              </p>
            </div>
            <Link to="/">
              <Button variant="outline" className="group">
                <ArrowLeft className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                Continue Shopping
              </Button>
            </Link>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <Card key={item.id} className="hover:shadow-card transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      {/* Product Image */}
                      <div className="w-20 h-20 bg-muted rounded-lg flex items-center justify-center overflow-hidden">
                        {item.image ? (
                          <img 
                            src={item.image} 
                            alt={item.name}
                            className="w-full h-full object-contain"
                          />
                        ) : (
                          <ShoppingCart className="h-8 w-8 text-muted-foreground" />
                        )}
                      </div>
                      
                      {/* Product Details */}
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-1">{item.name}</h3>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xl font-bold text-primary">£{item.price}</span>
                          {item.originalPrice && (
                            <span className="text-sm text-muted-foreground line-through">
                              £{item.originalPrice}
                            </span>
                          )}
                        </div>
                        
                        {/* Volume Discount Message */}
                        {(() => {
                          const savings = calculateItemSavings(item);
                          return savings && (
                            <div className="mb-3">
                              <Badge variant="secondary" className="bg-wellness-green/10 text-wellness-green hover:bg-wellness-green/20">
                                Save {savings.savingsPercentage}% buying {item.quantity}+ • £{savings.savings.toFixed(2)} off
                              </Badge>
                            </div>
                          );
                        })()}
                        
                        {/* Features */}
                        {item.features && item.features.length > 0 && (
                          <div className="space-y-1">
                            {item.features.slice(0, 2).map((feature, index) => (
                              <div key={index} className="text-sm text-muted-foreground">
                                • {feature}
                              </div>
                            ))}
                            {item.features.length > 2 && (
                              <div className="text-sm text-muted-foreground">
                                +{item.features.length - 2} more features
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                      
                      {/* Quantity Controls */}
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                            className="h-8 w-8 p-0"
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-8 text-center font-semibold">{item.quantity}</span>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                            className="h-8 w-8 p-0"
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                        
                        {/* Remove Button */}
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => removeItem(item.id)}
                          className="h-8 w-8 p-0 text-destructive hover:bg-destructive/10"
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                    
                    {/* Item Total */}
                    <div className="flex justify-end mt-4 pt-4 border-t">
                      <div className="text-right">
                        <div className="text-sm text-muted-foreground">Item Total</div>
                        {(() => {
                          const savings = calculateItemSavings(item);
                          const finalPrice = savings ? savings.discountedTotal : (item.price * item.quantity);
                          return (
                            <div className="text-lg font-bold text-primary">
                              £{finalPrice.toFixed(2)}
                              {savings && (
                                <div className="text-sm text-muted-foreground line-through">
                                  £{(item.price * item.quantity).toFixed(2)}
                                </div>
                              )}
                            </div>
                          );
                        })()}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-6">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-6">Order Summary</h3>
                  
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between">
                      <span>Subtotal ({totalItems} items)</span>
                      <span className="font-semibold">£{totalPrice.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-wellness-green">
                      <span>Free Next Day Delivery</span>
                      <span className="font-semibold">£0</span>
                    </div>
                    <div className="border-t pt-4">
                      <div className="flex justify-between text-xl font-bold">
                        <span>Total</span>
                        <span className="text-primary">£{totalPrice.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  <Button 
                    size="lg" 
                    className="w-full mb-4 group"
                    onClick={handleCheckout}
                  >
                    <CreditCard className="h-5 w-5 mr-2" />
                    Proceed to Checkout
                    <span className="ml-2 group-hover:translate-x-1 transition-transform">
                      →
                    </span>
                  </Button>

                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full text-destructive hover:bg-destructive/10"
                    onClick={clearCart}
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Clear Cart
                  </Button>

                  {/* Trust Signals */}
                  <div className="mt-6 pt-6 border-t space-y-3">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-2 h-2 bg-wellness-green rounded-full"></div>
                      <span>Free next day delivery</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-2 h-2 bg-wellness-green rounded-full"></div>
                      <span>30-day money back guarantee</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-2 h-2 bg-wellness-green rounded-full"></div>
                      <span>Secure SSL encrypted checkout</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;