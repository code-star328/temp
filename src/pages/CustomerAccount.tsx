import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useShopifyCustomer } from '@/contexts/ShopifyCustomerContext';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { formatCurrency } from '@/lib/utils';

export default function CustomerAccount() {
  const navigate = useNavigate();
  const { customer, logout, isAuthenticated, isLoading } = useShopifyCustomer();

  useEffect(() => {
    if (!isAuthenticated && !isLoading) {
      navigate('/customer-auth');
    }
  }, [isAuthenticated, isLoading, navigate]);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  if (!customer) {
    return null;
  }

  const getStatusBadgeVariant = (status: string) => {
    switch (status.toLowerCase()) {
      case 'fulfilled':
      case 'paid':
        return 'default';
      case 'pending':
      case 'partially_paid':
        return 'secondary';
      case 'unfulfilled':
      case 'unpaid':
        return 'destructive';
      default:
        return 'outline';
    }
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Customer Info Header */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>
                Welcome, {customer.firstName} {customer.lastName}
              </CardTitle>
              <CardDescription>{customer.email}</CardDescription>
            </div>
            <Button variant="outline" onClick={handleLogout}>
              Logout
            </Button>
          </CardHeader>
        </Card>

        {/* Order History */}
        <Card>
          <CardHeader>
            <CardTitle>Order History</CardTitle>
            <CardDescription>
              {customer.orders.edges.length} order(s) found
            </CardDescription>
          </CardHeader>
          <CardContent>
            {customer.orders.edges.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No orders found</p>
                <Button 
                  className="mt-4"
                  onClick={() => navigate('/shopify-products')}
                >
                  Start Shopping
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {customer.orders.edges.map(({ node: order }) => (
                  <div key={order.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-semibold">Order #{order.orderNumber}</h3>
                        <p className="text-sm text-muted-foreground">
                          {new Date(order.processedAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">
                          {formatCurrency(parseFloat(order.totalPrice.amount), order.totalPrice.currencyCode)}
                        </p>
                        <div className="flex gap-2 mt-1">
                          <Badge variant={getStatusBadgeVariant(order.fulfillmentStatus)}>
                            {order.fulfillmentStatus}
                          </Badge>
                          <Badge variant={getStatusBadgeVariant(order.financialStatus)}>
                            {order.financialStatus}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    
                    {/* Order Items */}
                    <div className="space-y-3">
                      {order.lineItems.edges.map(({ node: item }) => (
                        <div key={item.variant.id} className="flex items-center gap-4">
                          {item.variant.image && (
                            <img
                              src={item.variant.image.url}
                              alt={item.variant.image.altText || item.title}
                              className="w-12 h-12 object-cover rounded"
                            />
                          )}
                          <div className="flex-1">
                            <p className="font-medium">{item.title}</p>
                            <p className="text-sm text-muted-foreground">
                              {item.variant.title}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-medium">
                              {formatCurrency(parseFloat(item.variant.price.amount), item.variant.price.currencyCode)}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              Qty: {item.quantity}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}