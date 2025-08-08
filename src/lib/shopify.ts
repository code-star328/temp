import { supabase } from '@/integrations/supabase/client';

export interface ShopifyProduct {
  id: string;
  title: string;
  description: string;
  handle: string;
  images: {
    edges: Array<{
      node: {
        url: string;
        altText?: string;
      };
    }>;
  };
  variants: {
    edges: Array<{
      node: {
        id: string;
        title: string;
        price: {
          amount: string;
          currencyCode: string;
        };
        compareAtPrice?: {
          amount: string;
          currencyCode: string;
        };
        availableForSale: boolean;
        selectedOptions: Array<{
          name: string;
          value: string;
        }>;
      };
    }>;
  };
}

export interface ShopifyCollection {
  id: string;
  title: string;
  handle: string;
  description: string;
  products: {
    edges: Array<{
      node: ShopifyProduct;
    }>;
  };
}

export interface ShopifyCart {
  id: string;
  lines: {
    edges: Array<{
      node: {
        id: string;
        quantity: number;
        merchandise: {
          id: string;
          title: string;
          image?: {
            url: string;
            altText?: string;
          };
          product: {
            title: string;
          };
        };
        cost: {
          totalAmount: {
            amount: string;
            currencyCode: string;
          };
        };
      };
    }>;
  };
  cost: {
    totalAmount: {
      amount: string;
      currencyCode: string;
    };
    subtotalAmount: {
      amount: string;
      currencyCode: string;
    };
    totalTaxAmount?: {
      amount: string;
      currencyCode: string;
    };
  };
  checkoutUrl: string;
}

class ShopifyAPI {
  private storeDomain = 'vay0fw-bz.myshopify.com';
  private storefrontAccessToken = '5c53f59f3d006ba6be02dd6e4df9e284';
  private adminAccessToken: string | null = null;

  async initialize() {
    // Try to fetch admin token from Supabase secrets
    try {
      const { data } = await supabase.functions.invoke('get-secret', {
        body: { name: 'SHOPIFY_ADMIN_ACCESS_TOKEN' }
      });
      if (data?.value) {
        this.adminAccessToken = data.value;
      }
    } catch (error) {
      console.log('Admin API token not configured, admin features disabled');
    }
  }

  // Admin API REST request helper
  private async adminRequest(endpoint: string, method: string = 'GET', body?: any) {
    await this.initialize();
    
    if (!this.adminAccessToken) {
      throw new Error('Shopify Admin API token not configured');
    }

    const response = await fetch(`https://${this.storeDomain}/admin/api/2025-01/${endpoint}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Access-Token': this.adminAccessToken,
      },
      ...(body && { body: JSON.stringify(body) }),
    });

    if (!response.ok) {
      throw new Error(`Shopify Admin API error: ${response.statusText}`);
    }

    return response.json();
  }

  // Get orders from Admin API
  async getOrders(customerId?: string, limit: number = 50) {
    const params = new URLSearchParams({
      limit: limit.toString(),
      ...(customerId && { customer_id: customerId })
    });
    
    return this.adminRequest(`orders.json?${params}`);
  }

  // Get a specific order
  async getOrder(orderId: string) {
    return this.adminRequest(`orders/${orderId}.json`);
  }

  // Update inventory levels
  async updateInventory(inventoryItemId: string, locationId: string, quantity: number) {
    return this.adminRequest('inventory_levels/set.json', 'POST', {
      location_id: locationId,
      inventory_item_id: inventoryItemId,
      available: quantity
    });
  }

  private async query(query: string, variables?: any) {
    await this.initialize();
    
    if (!this.storefrontAccessToken) {
      throw new Error('Shopify Storefront Access Token not configured');
    }

    const response = await fetch(`https://${this.storeDomain}/api/2024-01/graphql.json`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': this.storefrontAccessToken,
      },
      body: JSON.stringify({ query, variables }),
    });

    if (!response.ok) {
      throw new Error(`Shopify API error: ${response.statusText}`);
    }

    const { data, errors } = await response.json();
    
    if (errors) {
      throw new Error(`GraphQL errors: ${errors.map((e: any) => e.message).join(', ')}`);
    }

    return data;
  }

  async getProducts(first: number = 20, after?: string) {
    const query = `
      query GetProducts($first: Int!, $after: String) {
        products(first: $first, after: $after) {
          pageInfo {
            hasNextPage
            hasPreviousPage
            startCursor
            endCursor
          }
          edges {
            node {
              id
              title
              description
              handle
              images(first: 5) {
                edges {
                  node {
                    url
                    altText
                  }
                }
              }
              variants(first: 10) {
                edges {
                  node {
                    id
                    title
                    price {
                      amount
                      currencyCode
                    }
                    compareAtPrice {
                      amount
                      currencyCode
                    }
                    availableForSale
                    selectedOptions {
                      name
                      value
                    }
                  }
                }
              }
            }
          }
        }
      }
    `;

    const data = await this.query(query, { first, after });
    return data.products;
  }

  async getProductByHandle(handle: string) {
    const query = `
      query GetProductByHandle($handle: String!) {
        productByHandle(handle: $handle) {
          id
          title
          description
          handle
          images(first: 10) {
            edges {
              node {
                url
                altText
              }
            }
          }
          variants(first: 20) {
            edges {
              node {
                id
                title
                price {
                  amount
                  currencyCode
                }
                compareAtPrice {
                  amount
                  currencyCode
                }
                availableForSale
                selectedOptions {
                  name
                  value
                }
              }
            }
          }
        }
      }
    `;

    const data = await this.query(query, { handle });
    return data.productByHandle;
  }

  async createCart() {
    const query = `
      mutation CartCreate($input: CartInput!) {
        cartCreate(input: $input) {
          cart {
            id
            checkoutUrl
            lines(first: 100) {
              edges {
                node {
                  id
                  quantity
                  merchandise {
                    ... on ProductVariant {
                      id
                      title
                      image {
                        url
                        altText
                      }
                      product {
                        title
                      }
                    }
                  }
                  cost {
                    totalAmount {
                      amount
                      currencyCode
                    }
                  }
                }
              }
            }
            cost {
              totalAmount {
                amount
                currencyCode
              }
              subtotalAmount {
                amount
                currencyCode
              }
              totalTaxAmount {
                amount
                currencyCode
              }
            }
          }
          userErrors {
            field
            message
          }
        }
      }
    `;

    const data = await this.query(query, { input: {} });
    return data.cartCreate;
  }

  async addToCart(cartId: string, variantId: string, quantity: number = 1) {
    const query = `
      mutation CartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
        cartLinesAdd(cartId: $cartId, lines: $lines) {
          cart {
            id
            checkoutUrl
            lines(first: 100) {
              edges {
                node {
                  id
                  quantity
                  merchandise {
                    ... on ProductVariant {
                      id
                      title
                      image {
                        url
                        altText
                      }
                      product {
                        title
                      }
                    }
                  }
                  cost {
                    totalAmount {
                      amount
                      currencyCode
                    }
                  }
                }
              }
            }
            cost {
              totalAmount {
                amount
                currencyCode
              }
              subtotalAmount {
                amount
                currencyCode
              }
              totalTaxAmount {
                amount
                currencyCode
              }
            }
          }
          userErrors {
            field
            message
          }
        }
      }
    `;

    const data = await this.query(query, {
      cartId,
      lines: [{ merchandiseId: variantId, quantity }]
    });
    return data.cartLinesAdd;
  }

  async updateCartLine(cartId: string, lineId: string, quantity: number) {
    const query = `
      mutation CartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
        cartLinesUpdate(cartId: $cartId, lines: $lines) {
          cart {
            id
            checkoutUrl
            lines(first: 100) {
              edges {
                node {
                  id
                  quantity
                  merchandise {
                    ... on ProductVariant {
                      id
                      title
                      image {
                        url
                        altText
                      }
                      product {
                        title
                      }
                    }
                  }
                  cost {
                    totalAmount {
                      amount
                      currencyCode
                    }
                  }
                }
              }
            }
            cost {
              totalAmount {
                amount
                currencyCode
              }
              subtotalAmount {
                amount
                currencyCode
              }
              totalTaxAmount {
                amount
                currencyCode
              }
            }
          }
          userErrors {
            field
            message
          }
        }
      }
    `;

    const data = await this.query(query, {
      cartId,
      lines: [{ id: lineId, quantity }]
    });
    return data.cartLinesUpdate;
  }

  async removeFromCart(cartId: string, lineId: string) {
    const query = `
      mutation CartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
        cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
          cart {
            id
            checkoutUrl
            lines(first: 100) {
              edges {
                node {
                  id
                  quantity
                  merchandise {
                    ... on ProductVariant {
                      id
                      title
                      image {
                        url
                        altText
                      }
                      product {
                        title
                      }
                    }
                  }
                  cost {
                    totalAmount {
                      amount
                      currencyCode
                    }
                  }
                }
              }
            }
            cost {
              totalAmount {
                amount
                currencyCode
              }
              subtotalAmount {
                amount
                currencyCode
              }
              totalTaxAmount {
                amount
                currencyCode
              }
            }
          }
          userErrors {
            field
            message
          }
        }
      }
    `;

    const data = await this.query(query, { cartId, lineIds: [lineId] });
    return data.cartLinesRemove;
  }

  async getCart(cartId: string) {
    const query = `
      query GetCart($cartId: ID!) {
        cart(id: $cartId) {
          id
          checkoutUrl
          lines(first: 100) {
            edges {
              node {
                id
                quantity
                merchandise {
                  ... on ProductVariant {
                    id
                    title
                    image {
                      url
                      altText
                    }
                    product {
                      title
                    }
                  }
                }
                cost {
                  totalAmount {
                    amount
                    currencyCode
                  }
                }
              }
            }
          }
          cost {
            totalAmount {
              amount
              currencyCode
            }
            subtotalAmount {
              amount
              currencyCode
            }
            totalTaxAmount {
              amount
              currencyCode
            }
          }
        }
      }
    `;

    const data = await this.query(query, { cartId });
    return data.cart;
  }

  async customerAccessTokenCreate(email: string, password: string) {
    const query = `
      mutation CustomerAccessTokenCreate($input: CustomerAccessTokenCreateInput!) {
        customerAccessTokenCreate(input: $input) {
          customerAccessToken {
            accessToken
            expiresAt
          }
          customerUserErrors {
            field
            message
          }
        }
      }
    `;

    const data = await this.query(query, { input: { email, password } });
    return data.customerAccessTokenCreate;
  }

  async customerCreate(email: string, password: string, firstName?: string, lastName?: string) {
    const query = `
      mutation CustomerCreate($input: CustomerCreateInput!) {
        customerCreate(input: $input) {
          customer {
            id
            email
            firstName
            lastName
          }
          customerUserErrors {
            field
            message
          }
        }
      }
    `;

    const data = await this.query(query, { 
      input: { 
        email, 
        password,
        ...(firstName && { firstName }),
        ...(lastName && { lastName })
      } 
    });
    return data.customerCreate;
  }

  async getCustomer(customerAccessToken: string) {
    const query = `
      query GetCustomer($customerAccessToken: String!) {
        customer(customerAccessToken: $customerAccessToken) {
          id
          email
          firstName
          lastName
          createdAt
          orders(first: 20) {
            edges {
              node {
                id
                orderNumber
                processedAt
                totalPrice {
                  amount
                  currencyCode
                }
                fulfillmentStatus
                financialStatus
                lineItems(first: 10) {
                  edges {
                    node {
                      title
                      quantity
                      variant {
                        id
                        title
                        image {
                          url
                          altText
                        }
                        price {
                          amount
                          currencyCode
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    `;

    const data = await this.query(query, { customerAccessToken });
    return data.customer;
  }

  async customerAccessTokenRenew(customerAccessToken: string) {
    const query = `
      mutation CustomerAccessTokenRenew($customerAccessToken: String!) {
        customerAccessTokenRenew(customerAccessToken: $customerAccessToken) {
          customerAccessToken {
            accessToken
            expiresAt
          }
          userErrors {
            field
            message
          }
        }
      }
    `;

    const data = await this.query(query, { customerAccessToken });
    return data.customerAccessTokenRenew;
  }

  async customerAccessTokenDelete(customerAccessToken: string) {
    const query = `
      mutation CustomerAccessTokenDelete($customerAccessToken: String!) {
        customerAccessTokenDelete(customerAccessToken: $customerAccessToken) {
          deletedAccessToken
          userErrors {
            field
            message
          }
        }
      }
    `;

    const data = await this.query(query, { customerAccessToken });
    return data.customerAccessTokenDelete;
  }
}

export const shopifyAPI = new ShopifyAPI();