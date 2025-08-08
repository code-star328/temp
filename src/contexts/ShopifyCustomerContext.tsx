import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { shopifyAPI } from '@/lib/shopify';

interface ShopifyCustomer {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  createdAt: string;
  orders: {
    edges: Array<{
      node: {
        id: string;
        orderNumber: number;
        processedAt: string;
        totalPrice: {
          amount: string;
          currencyCode: string;
        };
        fulfillmentStatus: string;
        financialStatus: string;
        lineItems: {
          edges: Array<{
            node: {
              title: string;
              quantity: number;
              variant: {
                id: string;
                title: string;
                image?: {
                  url: string;
                  altText?: string;
                };
                price: {
                  amount: string;
                  currencyCode: string;
                };
              };
            };
          }>;
        };
      };
    }>;
  };
}

interface ShopifyCustomerState {
  customer: ShopifyCustomer | null;
  isLoading: boolean;
  error: string | null;
  isAuthenticated: boolean;
}

interface ShopifyCustomerContextType extends ShopifyCustomerState {
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (email: string, password: string, firstName?: string, lastName?: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  refreshCustomer: () => Promise<void>;
}

const ShopifyCustomerContext = createContext<ShopifyCustomerContextType | undefined>(undefined);

export function ShopifyCustomerProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ShopifyCustomerState>({
    customer: null,
    isLoading: false,
    error: null,
    isAuthenticated: false,
  });

  const [accessToken, setAccessToken] = useState<string | null>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('shopify_customer_token');
    }
    return null;
  });

  useEffect(() => {
    if (accessToken) {
      refreshCustomer();
    }
  }, [accessToken]);

  const login = async (email: string, password: string) => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));
    
    try {
      const result = await shopifyAPI.customerAccessTokenCreate(email, password);
      
      if (result.customerUserErrors && result.customerUserErrors.length > 0) {
        const error = result.customerUserErrors[0].message;
        setState(prev => ({ ...prev, isLoading: false, error }));
        return { success: false, error };
      }

      if (result.customerAccessToken) {
        const token = result.customerAccessToken.accessToken;
        setAccessToken(token);
        localStorage.setItem('shopify_customer_token', token);
        
        // Fetch customer data
        const customer = await shopifyAPI.getCustomer(token);
        setState(prev => ({
          ...prev,
          customer,
          isLoading: false,
          isAuthenticated: true,
          error: null
        }));
        
        return { success: true };
      }
      
      return { success: false, error: 'Login failed' };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Login failed';
      setState(prev => ({ ...prev, isLoading: false, error: errorMessage }));
      return { success: false, error: errorMessage };
    }
  };

  const register = async (email: string, password: string, firstName?: string, lastName?: string) => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));
    
    try {
      const result = await shopifyAPI.customerCreate(email, password, firstName, lastName);
      
      if (result.customerUserErrors && result.customerUserErrors.length > 0) {
        const error = result.customerUserErrors[0].message;
        setState(prev => ({ ...prev, isLoading: false, error }));
        return { success: false, error };
      }

      if (result.customer) {
        // Auto-login after successful registration
        return await login(email, password);
      }
      
      return { success: false, error: 'Registration failed' };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Registration failed';
      setState(prev => ({ ...prev, isLoading: false, error: errorMessage }));
      return { success: false, error: errorMessage };
    }
  };

  const logout = async () => {
    if (accessToken) {
      try {
        await shopifyAPI.customerAccessTokenDelete(accessToken);
      } catch (error) {
        console.error('Error deleting access token:', error);
      }
    }
    
    setAccessToken(null);
    localStorage.removeItem('shopify_customer_token');
    setState({
      customer: null,
      isLoading: false,
      error: null,
      isAuthenticated: false,
    });
  };

  const refreshCustomer = async () => {
    if (!accessToken) return;

    setState(prev => ({ ...prev, isLoading: true, error: null }));
    
    try {
      const customer = await shopifyAPI.getCustomer(accessToken);
      
      if (customer) {
        setState(prev => ({
          ...prev,
          customer,
          isLoading: false,
          isAuthenticated: true,
          error: null
        }));
      } else {
        // Token might be expired, clear it
        await logout();
      }
    } catch (error) {
      console.error('Error refreshing customer:', error);
      // Token might be expired, clear it
      await logout();
    }
  };

  return (
    <ShopifyCustomerContext.Provider
      value={{
        ...state,
        login,
        register,
        logout,
        refreshCustomer,
      }}
    >
      {children}
    </ShopifyCustomerContext.Provider>
  );
}

export function useShopifyCustomer() {
  const context = useContext(ShopifyCustomerContext);
  if (context === undefined) {
    throw new Error('useShopifyCustomer must be used within a ShopifyCustomerProvider');
  }
  return context;
}