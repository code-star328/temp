import React from 'react';
import { useForm } from 'react-hook-form';
import { useCart } from '@/contexts/CartContext';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { CreditCard, Lock } from 'lucide-react';

interface CheckoutFormData {
  email: string;
  firstName: string;
  lastName: string;
  company?: string;
  address: string;
  apartment?: string;
  city: string;
  postcode: string;
  phone: string;
  cardNumber: string;
  expiryDate: string;
  securityCode: string;
  discountCode?: string;
}

const Checkout = () => {
  const { items, totalPrice } = useCart();
  const { register, handleSubmit, watch } = useForm<CheckoutFormData>();
  
  const subtotal = totalPrice;
  const shipping = 0; // Free next day delivery
  const total = subtotal + shipping;
  const savings = 43.40; // Example savings from discounts

  const onSubmit = (data: CheckoutFormData) => {
    console.log('Checkout data:', data);
    // Handle checkout submission
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {/* Left Column - Checkout Form */}
          <div className="space-y-6">
            {/* Payment Options */}
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-3">
                <Button variant="outline" className="h-12 bg-[#5A31F4] text-white hover:bg-[#4A28E4] border-[#5A31F4]">
                  <span className="font-semibold">Shop</span>
                  <span className="ml-1 font-light">Pay</span>
                </Button>
                <Button variant="outline" className="h-12 bg-[#FFC439] text-[#003087] hover:bg-[#FFB700] border-[#FFC439]">
                  <span className="font-bold">Pay</span>
                  <span className="font-bold text-[#009CDE]">Pal</span>
                </Button>
                <Button variant="outline" className="h-12 bg-black text-white hover:bg-gray-800 border-black">
                  <span className="mr-1 text-[#4285F4]">G</span>
                  <span className="text-[#EA4335]">o</span>
                  <span className="text-[#FBBC05]">o</span>
                  <span className="text-[#4285F4]">g</span>
                  <span className="text-[#34A853]">l</span>
                  <span className="text-[#EA4335]">e</span>
                  <span className="ml-2">Pay</span>
                </Button>
              </div>
              
              <div className="text-center text-sm text-muted-foreground">
                By continuing with your payment, you agree to the future charges based on this page and the cancellation policy.
              </div>
              
              <div className="text-center text-sm text-muted-foreground">OR</div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Contact Section */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-semibold">Contact</h2>
                    <Button variant="link" className="p-0 h-auto text-sm">Log in</Button>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <Input
                        {...register('email', { required: true })}
                        type="email"
                        placeholder="Email"
                        className="w-full"
                      />
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Checkbox id="news-offers" />
                      <Label htmlFor="news-offers" className="text-sm">
                        Email me with news and offers
                      </Label>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Delivery Section */}
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-lg font-semibold mb-4">Delivery</h2>
                  
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="country">Country/Region</Label>
                      <Select defaultValue="gb">
                        <SelectTrigger>
                          <SelectValue placeholder="Select country" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="gb">United Kingdom</SelectItem>
                          <SelectItem value="us">United States</SelectItem>
                          <SelectItem value="ca">Canada</SelectItem>
                          <SelectItem value="au">Australia</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName">First name</Label>
                        <Input
                          {...register('firstName', { required: true })}
                          id="firstName"
                          placeholder="First name"
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName">Last name</Label>
                        <Input
                          {...register('lastName', { required: true })}
                          id="lastName"
                          placeholder="Last name"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="company">Company (optional)</Label>
                      <Input
                        {...register('company')}
                        id="company"
                        placeholder="Company"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="address">Address</Label>
                      <Input
                        {...register('address', { required: true })}
                        id="address"
                        placeholder="Address"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="apartment">Apartment, suite, etc. (optional)</Label>
                      <Input
                        {...register('apartment')}
                        id="apartment"
                        placeholder="Apartment, suite, etc."
                      />
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="city">City</Label>
                        <Input
                          {...register('city', { required: true })}
                          id="city"
                          placeholder="City"
                        />
                      </div>
                      <div>
                        <Label htmlFor="postcode">Postcode</Label>
                        <Input
                          {...register('postcode', { required: true })}
                          id="postcode"
                          placeholder="Postcode"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone</Label>
                        <Input
                          {...register('phone', { required: true })}
                          id="phone"
                          placeholder="Phone"
                          type="tel"
                        />
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Checkbox id="sms-offers" />
                      <Label htmlFor="sms-offers" className="text-sm">
                        Text me with news and offers
                      </Label>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Shipping Method */}
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-lg font-semibold mb-4">Shipping method</h2>
                  <p className="text-sm text-muted-foreground">
                    Enter your shipping address to view available shipping methods.
                  </p>
                </CardContent>
              </Card>

              {/* Payment Section */}
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-lg font-semibold mb-4">Payment</h2>
                  <p className="text-sm text-muted-foreground mb-6">
                    All transactions are secure and encrypted.
                  </p>
                  
                  <div className="border rounded-lg p-4 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 rounded-full bg-primary"></div>
                        <span className="font-medium">Credit card</span>
                      </div>
                      <div className="flex space-x-2">
                        <div className="w-8 h-5 bg-[#1A1F71] rounded text-white flex items-center justify-center text-xs font-bold">VISA</div>
                        <div className="w-8 h-5 bg-gradient-to-r from-[#EB001B] to-[#F79E1B] rounded"></div>
                        <div className="w-8 h-5 bg-[#006FCF] rounded text-white flex items-center justify-center text-xs font-bold">AMEX</div>
                        <div className="w-8 h-5 bg-[#FF6000] rounded text-white flex items-center justify-center text-xs font-bold">DISC</div>
                        <span className="text-sm text-muted-foreground">+4</span>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <Input
                          {...register('cardNumber', { required: true })}
                          placeholder="Card number"
                          className="pr-10"
                        />
                        <Lock className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <Input
                          {...register('expiryDate', { required: true })}
                          placeholder="Expiration date (MM / YY)"
                        />
                        <Input
                          {...register('securityCode', { required: true })}
                          placeholder="Security code"
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </form>
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:border-l lg:pl-8">
            <Card className="sticky top-8">
              <CardContent className="p-6">
                <h2 className="text-lg font-semibold mb-6">Order Summary</h2>
                
                {/* Product List */}
                <div className="space-y-4 mb-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-center space-x-4">
                      <div className="relative">
                        <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                          {item.image ? (
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-lg" />
                          ) : (
                            <div className="w-8 h-8 bg-primary rounded"></div>
                          )}
                        </div>
                        <Badge className="absolute -top-2 -right-2 w-5 h-5 rounded-full p-0 flex items-center justify-center text-xs">
                          {item.quantity}
                        </Badge>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-sm">{item.name}</h3>
                        <p className="text-sm text-muted-foreground">Medium / Obsidian Black</p>
                      </div>
                      <div className="text-right">
                        {item.originalPrice && (
                          <div className="text-sm text-muted-foreground line-through">
                            £{item.originalPrice.toFixed(2)}
                          </div>
                        )}
                        <div className="font-semibold">£{(item.price * item.quantity).toFixed(2)}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Rewards Section */}
                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <h3 className="font-semibold mb-2">Earn Hydro Points & Redeem Rewards</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    You're missing out on today's discounts!
                  </p>
                  <Button className="w-full mb-3">Log in</Button>
                </div>

                {/* Discount Code */}
                <div className="mb-6">
                  <div className="flex space-x-2">
                    <Input
                      {...register('discountCode')}
                      placeholder="Discount code or gift card"
                      className="flex-1"
                    />
                    <Button variant="outline">Apply</Button>
                  </div>
                </div>

                <Separator className="my-6" />

                {/* Totals */}
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal • {items.length} items</span>
                    <span>£{subtotal.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span>Shipping</span>
                    <span className="text-muted-foreground">Enter shipping address</span>
                  </div>
                  
                  <Separator />
                  
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <div className="text-right">
                      <div className="text-sm text-muted-foreground">GBP</div>
                      <div>£{total.toFixed(2)}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center text-sm font-medium text-green-600">
                    <span className="mr-2">💰</span>
                    YOU ARE SAVING £{savings.toFixed(2)}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;