import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useShopifyCart } from '@/contexts/ShopifyCartContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import Navigation from '@/components/Navigation';
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft, ExternalLink } from 'lucide-react';

const ShopifyCart = () => {
  const { cart, updateCartLine, removeFromCart, isLoading } = useShopifyCart();
  const navigate = useNavigate();

  const formatPrice = (amount: string, currencyCode: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currencyCode,
    }).format(parseFloat(amount));
  };

  const handleQuantityChange = async (lineId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      await removeFromCart(lineId);
    } else {
      await updateCartLine(lineId, newQuantity);
    }
  };

  const handleCheckout = () => {
    if (cart?.checkoutUrl) {
      window.open(cart.checkoutUrl, '_blank');
    }
  };

  const cartItems = cart?.lines.edges || [];
  const isEmpty = cartItems.length === 0;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/shopify-products')}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Continue Shopping
          </Button>
          <h1 className="text-3xl font-bold text-foreground">Shopping Cart</h1>
        </div>

        {isEmpty ? (
          <div className="text-center py-12">
            <ShoppingBag className="h-24 w-24 text-muted-foreground mx-auto mb-6" />
            <h2 className="text-2xl font-semibold text-foreground mb-2">
              Your cart is empty
            </h2>
            <p className="text-muted-foreground mb-6">
              Add some products to your cart to get started
            </p>
            <Button onClick={() => navigate('/shopify-products')}>
              Start Shopping
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map(({ node: item }) => (
                <Card key={item.id}>
                  <CardContent className="p-6">
                    <div className="flex gap-4">
                      {item.merchandise.image && (
                        <img
                          src={item.merchandise.image.url}
                          alt={item.merchandise.image.altText || item.merchandise.product.title}
                          className="w-24 h-24 object-cover rounded-lg border border-border"
                        />
                      )}
                      
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground mb-1">
                          {item.merchandise.product.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-3">
                          {item.merchandise.title}
                        </p>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                              disabled={isLoading}
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="font-medium px-3">
                              {item.quantity}
                            </span>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                              disabled={isLoading}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                          
                          <div className="flex items-center gap-3">
                            <span className="font-semibold text-foreground">
                              {formatPrice(
                                item.cost.totalAmount.amount,
                                item.cost.totalAmount.currencyCode
                              )}
                            </span>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeFromCart(item.id)}
                              disabled={isLoading}
                              className="text-destructive hover:text-destructive"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Order Summary */}
            <div>
              <Card className="sticky top-8">
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Subtotal ({cartItems.length} item{cartItems.length !== 1 ? 's' : ''})
                    </span>
                    <span className="font-medium">
                      {cart && formatPrice(
                        cart.cost.subtotalAmount.amount,
                        cart.cost.subtotalAmount.currencyCode
                      )}
                    </span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="text-sm text-muted-foreground">
                      Calculated at checkout
                    </span>
                  </div>
                  
                  {cart?.cost.totalTaxAmount && parseFloat(cart.cost.totalTaxAmount.amount) > 0 && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Tax</span>
                      <span className="font-medium">
                        {formatPrice(
                          cart.cost.totalTaxAmount.amount,
                          cart.cost.totalTaxAmount.currencyCode
                        )}
                      </span>
                    </div>
                  )}
                  
                  <Separator />
                  
                  <div className="flex justify-between text-lg font-semibold">
                    <span>Total</span>
                    <span>
                      {cart && formatPrice(
                        cart.cost.totalAmount.amount,
                        cart.cost.totalAmount.currencyCode
                      )}
                    </span>
                  </div>
                  
                  <Button 
                    onClick={handleCheckout}
                    className="w-full h-12 text-base"
                    size="lg"
                    disabled={isLoading}
                  >
                    Proceed to Checkout
                    <ExternalLink className="h-4 w-4 ml-2" />
                  </Button>
                  
                  <p className="text-xs text-muted-foreground text-center">
                    You'll be redirected to Shopify's secure checkout
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShopifyCart;