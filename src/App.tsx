
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "@/contexts/CartContext";
import { ShopifyCartProvider } from "@/contexts/ShopifyCartContext";
import { ShopifyCustomerProvider } from "@/contexts/ShopifyCustomerContext";
import ChatWidget from "@/components/ChatWidget";
import Index from "./pages/Index";
import Features from "./pages/Features";
import About from "./pages/About";
import Product from "./pages/Product";
import Dashboard from "./pages/Dashboard";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import NotFound from "./pages/NotFound";

import ShopifyProductDetail from "./pages/ShopifyProductDetail";
import ShopifyCart from "./pages/ShopifyCart";
import CustomerAuth from "./pages/CustomerAuth";
import CustomerAccount from "./pages/CustomerAccount";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <CartProvider>
      <ShopifyCustomerProvider>
        <ShopifyCartProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/features" element={<Features />} />
                <Route path="/about" element={<About />} />
                <Route path="/product" element={<Product />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/dashboard" element={<Dashboard />} />
                
                <Route path="/products/:handle" element={<ShopifyProductDetail />} />
                <Route path="/shopify-cart" element={<ShopifyCart />} />
                <Route path="/customer-auth" element={<CustomerAuth />} />
                <Route path="/customer-account" element={<CustomerAccount />} />
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
              <ChatWidget />
            </BrowserRouter>
          </TooltipProvider>
        </ShopifyCartProvider>
      </ShopifyCustomerProvider>
    </CartProvider>
  </QueryClientProvider>
);

export default App;
