import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { shopifyAPI, ShopifyProduct } from '@/lib/shopify';
import { useShopifyCart } from '@/contexts/ShopifyCartContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import Navigation from '@/components/Navigation';
import { ArrowLeft, ShoppingCart, Star, Truck, Shield, RotateCcw } from 'lucide-react';

const ShopifyProductDetail = () => {
  const { handle } = useParams<{ handle: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<ShopifyProduct | null>(null);
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { addToCart, isLoading: isAddingToCart } = useShopifyCart();

  useEffect(() => {
    const fetchProduct = async () => {
      if (!handle) return;
      
      try {
        setIsLoading(true);
        const productData = await shopifyAPI.getProductByHandle(handle);
        
        if (!productData) {
          setError('Product not found');
          return;
        }
        
        setProduct(productData);
        
        // Set default variant and image
        const firstVariant = productData.variants.edges[0]?.node;
        if (firstVariant) {
          setSelectedVariantId(firstVariant.id);
        }
        
        const firstImage = productData.images.edges[0]?.node;
        if (firstImage) {
          setSelectedImage(firstImage.url);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch product');
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [handle]);

  const selectedVariant = product?.variants.edges.find(
    edge => edge.node.id === selectedVariantId
  )?.node;

  const handleAddToCart = async () => {
    if (selectedVariantId) {
      await addToCart(selectedVariantId, quantity);
    }
  };

  const formatPrice = (amount: string, currencyCode: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currencyCode,
    }).format(parseFloat(amount));
  };

  const hasDiscount = selectedVariant?.compareAtPrice && 
    parseFloat(selectedVariant.compareAtPrice.amount) > parseFloat(selectedVariant.price.amount);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <Skeleton className="h-8 w-32 mb-6" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Skeleton className="h-96 w-full" />
            <div className="space-y-4">
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-12 w-full" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-destructive">
              {error || 'Product Not Found'}
            </h1>
            <Button onClick={() => navigate('/shopify-products')} className="mt-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Products
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        <Button 
          variant="ghost" 
          onClick={() => navigate('/shopify-products')}
          className="mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Products
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="relative overflow-hidden rounded-lg border border-border">
              <img
                src={selectedImage}
                alt={product.title}
                className="w-full h-96 object-cover"
              />
              {hasDiscount && (
                <Badge variant="destructive" className="absolute top-4 left-4">
                  Sale
                </Badge>
              )}
            </div>
            
            {product.images.edges.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {product.images.edges.map((edge, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(edge.node.url)}
                    className={`border-2 rounded-lg overflow-hidden ${
                      selectedImage === edge.node.url 
                        ? 'border-primary' 
                        : 'border-border'
                    }`}
                  >
                    <img
                      src={edge.node.url}
                      alt={edge.node.altText || `${product.title} ${index + 1}`}
                      className="w-full h-20 object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                {product.title}
              </h1>
              
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">(4.8) • 124 reviews</span>
              </div>

              <div className="flex items-center gap-3 mb-4">
                {selectedVariant && (
                  <>
                    <span className="text-2xl font-bold text-foreground">
                      {formatPrice(selectedVariant.price.amount, selectedVariant.price.currencyCode)}
                    </span>
                    {hasDiscount && selectedVariant.compareAtPrice && (
                      <span className="text-lg text-muted-foreground line-through">
                        {formatPrice(selectedVariant.compareAtPrice.amount, selectedVariant.compareAtPrice.currencyCode)}
                      </span>
                    )}
                  </>
                )}
              </div>
            </div>

            {/* Variant Selection */}
            {product.variants.edges.length > 1 && (
              <div className="space-y-3">
                <label className="text-sm font-medium text-foreground">
                  Variant
                </label>
                <Select value={selectedVariantId} onValueChange={setSelectedVariantId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a variant" />
                  </SelectTrigger>
                  <SelectContent>
                    {product.variants.edges.map((edge) => (
                      <SelectItem 
                        key={edge.node.id} 
                        value={edge.node.id}
                        disabled={!edge.node.availableForSale}
                      >
                        {edge.node.title} - {formatPrice(edge.node.price.amount, edge.node.price.currencyCode)}
                        {!edge.node.availableForSale && ' (Sold Out)'}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {/* Quantity */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground">
                Quantity
              </label>
              <Select value={quantity.toString()} onValueChange={(value) => setQuantity(parseInt(value))}>
                <SelectTrigger className="w-24">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[...Array(10)].map((_, i) => (
                    <SelectItem key={i + 1} value={(i + 1).toString()}>
                      {i + 1}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Add to Cart Button */}
            <Button
              onClick={handleAddToCart}
              disabled={!selectedVariant?.availableForSale || isAddingToCart}
              className="w-full h-12 text-base"
              size="lg"
            >
              <ShoppingCart className="h-5 w-5 mr-2" />
              {isAddingToCart ? 'Adding...' : selectedVariant?.availableForSale ? 'Add to Cart' : 'Sold Out'}
            </Button>

            {/* Trust Signals */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
              <div className="text-center">
                <Truck className="h-8 w-8 text-primary mx-auto mb-2" />
                <div className="text-sm font-medium text-foreground">Free Shipping</div>
                <div className="text-xs text-muted-foreground">On orders over $50</div>
              </div>
              <div className="text-center">
                <Shield className="h-8 w-8 text-primary mx-auto mb-2" />
                <div className="text-sm font-medium text-foreground">Secure Payment</div>
                <div className="text-xs text-muted-foreground">SSL Protected</div>
              </div>
              <div className="text-center">
                <RotateCcw className="h-8 w-8 text-primary mx-auto mb-2" />
                <div className="text-sm font-medium text-foreground">Easy Returns</div>
                <div className="text-xs text-muted-foreground">30-day policy</div>
              </div>
            </div>

            {/* Product Description */}
            {product.description && (
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    Product Description
                  </h3>
                  <div 
                    className="text-muted-foreground prose prose-sm max-w-none"
                    dangerouslySetInnerHTML={{ __html: product.description }}
                  />
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShopifyProductDetail;