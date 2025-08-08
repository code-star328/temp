import React, { createContext, useContext, useReducer, ReactNode, useEffect } from 'react';
import { shopifyAPI, ShopifyCart } from '@/lib/shopify';
import { useToast } from '@/hooks/use-toast';

interface ShopifyCartState {
  cart: ShopifyCart | null;
  isLoading: boolean;
  error: string | null;
}

type ShopifyCartAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_CART'; payload: ShopifyCart | null }
  | { type: 'SET_ERROR'; payload: string | null };

const initialState: ShopifyCartState = {
  cart: null,
  isLoading: false,
  error: null,
};

const shopifyCartReducer = (state: ShopifyCartState, action: ShopifyCartAction): ShopifyCartState => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_CART':
      return { ...state, cart: action.payload, error: null };
    case 'SET_ERROR':
      return { ...state, error: action.payload, isLoading: false };
    default:
      return state;
  }
};

interface ShopifyCartContextType extends ShopifyCartState {
  addToCart: (variantId: string, quantity?: number) => Promise<void>;
  updateCartLine: (lineId: string, quantity: number) => Promise<void>;
  removeFromCart: (lineId: string) => Promise<void>;
  createCart: () => Promise<void>;
  refreshCart: () => Promise<void>;
}

const ShopifyCartContext = createContext<ShopifyCartContextType | undefined>(undefined);

export const ShopifyCartProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(shopifyCartReducer, initialState);
  const { toast } = useToast();

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCartId = localStorage.getItem('shopify-cart-id');
    if (savedCartId) {
      refreshCart();
    }
  }, []);

  const createCart = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const result = await shopifyAPI.createCart();
      
      if (result.userErrors?.length > 0) {
        throw new Error(result.userErrors[0].message);
      }

      const cart = result.cart;
      localStorage.setItem('shopify-cart-id', cart.id);
      dispatch({ type: 'SET_CART', payload: cart });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to create cart';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const refreshCart = async () => {
    const cartId = localStorage.getItem('shopify-cart-id');
    if (!cartId) return;

    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const cart = await shopifyAPI.getCart(cartId);
      dispatch({ type: 'SET_CART', payload: cart });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to refresh cart';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      // If cart not found, create a new one
      if (errorMessage.includes('not found')) {
        localStorage.removeItem('shopify-cart-id');
        await createCart();
      }
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const addToCart = async (variantId: string, quantity: number = 1) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      
      let cartId = localStorage.getItem('shopify-cart-id');
      
      // Create cart if it doesn't exist
      if (!cartId || !state.cart) {
        await createCart();
        cartId = localStorage.getItem('shopify-cart-id');
      }

      if (!cartId) {
        throw new Error('Failed to create cart');
      }

      const result = await shopifyAPI.addToCart(cartId, variantId, quantity);
      
      if (result.userErrors?.length > 0) {
        throw new Error(result.userErrors[0].message);
      }

      dispatch({ type: 'SET_CART', payload: result.cart });
      toast({
        title: "Added to cart",
        description: "Product has been added to your cart.",
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to add to cart';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const updateCartLine = async (lineId: string, quantity: number) => {
    const cartId = localStorage.getItem('shopify-cart-id');
    if (!cartId) return;

    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const result = await shopifyAPI.updateCartLine(cartId, lineId, quantity);
      
      if (result.userErrors?.length > 0) {
        throw new Error(result.userErrors[0].message);
      }

      dispatch({ type: 'SET_CART', payload: result.cart });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to update cart';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const removeFromCart = async (lineId: string) => {
    const cartId = localStorage.getItem('shopify-cart-id');
    if (!cartId) return;

    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const result = await shopifyAPI.removeFromCart(cartId, lineId);
      
      if (result.userErrors?.length > 0) {
        throw new Error(result.userErrors[0].message);
      }

      dispatch({ type: 'SET_CART', payload: result.cart });
      toast({
        title: "Removed from cart",
        description: "Product has been removed from your cart.",
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to remove from cart';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  return (
    <ShopifyCartContext.Provider
      value={{
        ...state,
        addToCart,
        updateCartLine,
        removeFromCart,
        createCart,
        refreshCart,
      }}
    >
      {children}
    </ShopifyCartContext.Provider>
  );
};

export const useShopifyCart = () => {
  const context = useContext(ShopifyCartContext);
  if (context === undefined) {
    throw new Error('useShopifyCart must be used within a ShopifyCartProvider');
  }
  return context;
};