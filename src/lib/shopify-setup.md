
# Shopify Integration Setup

To connect your Shopify store with real data, you'll need to:

## 1. Create a Private App in Shopify Admin

1. Go to your Shopify Admin: https://admin.shopify.com/store/vay0fw-bz
2. Navigate to Settings > Apps and sales channels
3. Click "Develop apps for your store"
4. Create a new private app
5. Configure the following scopes:
   - `read_products`
   - `read_orders`
   - `read_customers`

## 2. Get Your Access Token

After creating the app, you'll get:
- Admin API access token (keep this secure)
- Storefront API access token (for public data)

## 3. Replace Mock Data

In `src/pages/Dashboard.tsx`, replace the mock data with real Shopify API calls:

```javascript
// Example API call
const fetchProducts = async () => {
  const response = await fetch(`https://${shop}.myshopify.com/admin/api/2023-01/products.json`, {
    headers: {
      'X-Shopify-Access-Token': 'your-access-token',
      'Content-Type': 'application/json',
    },
  });
  return response.json();
};
```

## 4. Security Note

Never expose your Admin API access token in frontend code. Use Supabase Edge Functions or a backend service to securely handle API calls.

For development, you can temporarily use the Storefront API which is designed for public access.
