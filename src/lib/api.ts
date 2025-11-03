const API_BASE = 'https://apimatrimony.lytortech.com';

const headers = {
  'Content-Type': 'application/json',
  Accept: 'application/json',
  'ngrok-skip-browser-warning': 'true',
};

export const api = {
  signup: async (data: { email: string; password: string; fullName: string; phone: string }) => {
    console.log('📤 API: Signup request', { email: data.email });
    try {
      const response = await fetch(`${API_BASE}/api/auth/signup`, {
        method: 'POST',
        headers,
        body: JSON.stringify(data),
      });

      console.log('📥 API: Signup response status:', response.status);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('❌ API: Signup failed:', errorData);
        throw new Error(errorData.error || 'Signup failed');
      }

      const result = await response.json();
      console.log('✅ API: Signup successful');
      return result;
    } catch (error) {
      console.error('❌ API: Signup error:', error);
      throw error;
    }
  },

  login: async (data: { email: string; password: string }) => {
    console.log('📤 API: Login request', { email: data.email });
    try {
      const response = await fetch(`${API_BASE}/api/auth/login`, {
        method: 'POST',
        headers,
        body: JSON.stringify(data),
      });

      console.log('📥 API: Login response status:', response.status);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('❌ API: Login failed:', errorData);
        throw new Error(errorData.error || 'Invalid credentials');
      }

      const result = await response.json();
      console.log('✅ API: Login successful');
      return result;
    } catch (error) {
      console.error('❌ API: Login error:', error);
      throw error;
    }
  },

  getUser: async (email: string) => {
    console.log('📤 API: Get user request', { email });
    try {
      const response = await fetch(`${API_BASE}/api/auth/user/${email}`, { headers });

      console.log('📥 API: Get user response status:', response.status);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('❌ API: Get user failed:', errorData);
        throw new Error(errorData.error || 'Failed to fetch user');
      }

      const result = await response.json();
      console.log('✅ API: User fetched');
      return result;
    } catch (error) {
      console.error('❌ API: Get user error:', error);
      throw error;
    }
  },

  getCategories: async () => {
    console.log('📤 API: Get categories request');
    try {
      const response = await fetch(`${API_BASE}/api/categories`, { headers });

      console.log('📥 API: Get categories response status:', response.status);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('❌ API: Get categories failed:', errorData);
        throw new Error(errorData.error || 'Failed to fetch categories');
      }

      const result = await response.json();
      console.log('✅ API: Categories fetched:', result.length);
      return result;
    } catch (error) {
      console.error('❌ API: Get categories error:', error);
      throw error;
    }
  },

  getProducts: async () => {
    console.log('📤 API: Get products request');
    try {
      const response = await fetch(`${API_BASE}/api/products`, { headers });

      console.log('📥 API: Get products response status:', response.status);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('❌ API: Get products failed:', errorData);
        throw new Error(errorData.error || 'Failed to fetch products');
      }

      const result = await response.json();
      console.log('✅ API: Products fetched:', result.length);
      return result;
    } catch (error) {
      console.error('❌ API: Get products error:', error);
      throw error;
    }
  },

  getProductsByCategory: async (categoryId: number) => {
    console.log('📤 API: Get products by category request', { categoryId });
    try {
      const response = await fetch(`${API_BASE}/api/products/category/${categoryId}`, { headers });

      console.log('📥 API: Get products by category response status:', response.status);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('❌ API: Get products by category failed:', errorData);
        throw new Error(errorData.error || 'Failed to fetch products');
      }

      const result = await response.json();
      console.log('✅ API: Products by category fetched:', result.length);
      return result;
    } catch (error) {
      console.error('❌ API: Get products by category error:', error);
      throw error;
    }
  },

  addToCart: async (userEmail: string, data: { productId: number; quantity: number }) => {
    console.log('📤 API: Add to cart request', { userEmail, ...data });
    try {
      const response = await fetch(`${API_BASE}/api/cart/add?userEmail=${userEmail}`, {
        method: 'POST',
        headers,
        body: JSON.stringify(data),
      });

      console.log('📥 API: Add to cart response status:', response.status);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('❌ API: Add to cart failed:', errorData);
        throw new Error(errorData.error || 'Failed to add to cart');
      }

      const result = await response.json();
      console.log('✅ API: Added to cart');
      return result;
    } catch (error) {
      console.error('❌ API: Add to cart error:', error);
      throw error;
    }
  },

  getCart: async (userEmail: string) => {
    console.log('📤 API: Get cart request', { userEmail });
    try {
      const response = await fetch(`${API_BASE}/api/cart?userEmail=${userEmail}`, { headers });

      console.log('📥 API: Get cart response status:', response.status);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('❌ API: Get cart failed:', errorData);
        throw new Error(errorData.error || 'Failed to fetch cart');
      }

      const result = await response.json();
      console.log('✅ API: Cart fetched:', result.length, 'items');
      return result;
    } catch (error) {
      console.error('❌ API: Get cart error:', error);
      throw error;
    }
  },

  removeFromCart: async (userEmail: string, productId: number) => {
    console.log('📤 API: Remove from cart request', { userEmail, productId });
    try {
      const response = await fetch(`${API_BASE}/api/cart/${productId}?userEmail=${userEmail}`, {
        method: 'DELETE',
        headers,
      });

      console.log('📥 API: Remove from cart response status:', response.status);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('❌ API: Remove from cart failed:', errorData);
        throw new Error(errorData.error || 'Failed to remove from cart');
      }

      const result = await response.json();
      console.log('✅ API: Removed from cart');
      return result;
    } catch (error) {
      console.error('❌ API: Remove from cart error:', error);
      throw error;
    }
  },

  clearCart: async (userEmail: string) => {
    console.log('📤 API: Clear cart request', { userEmail });
    try {
      const response = await fetch(`${API_BASE}/api/cart?userEmail=${userEmail}`, {
        method: 'DELETE',
        headers,
      });

      console.log('📥 API: Clear cart response status:', response.status);

      if (!response.ok) {
        console.error('❌ API: Clear cart failed with status:', response.status);
        throw new Error('Failed to clear cart');
      }

      // Get response as text first
      const responseText = await response.text();
      console.log('📥 API: Clear cart raw response:', responseText);

      // Try to parse as JSON
      try {
        const result = JSON.parse(responseText);
        console.log('✅ API: Cart cleared (JSON response):', result);
        return result;
      } catch (parseError) {
        // Backend returned plain text like "Cart cleared" - that's fine
        console.log('✅ API: Cart cleared (Plain text response):', responseText);
        return { message: responseText || 'Cart cleared', success: true };
      }
    } catch (error) {
      console.error('❌ API: Clear cart error:', error);
      throw error;
    }
  },

  createOrder: async (userEmail: string, data: { address: string; city: string; pincode: string }) => {
    console.log('📤 API: Create order request', { userEmail, ...data });
    try {
      const response = await fetch(`${API_BASE}/api/orders/create?userEmail=${userEmail}`, {
        method: 'POST',
        headers,
        body: JSON.stringify(data),
      });

      console.log('📥 API: Create order response status:', response.status);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('❌ API: Create order failed:', errorData);
        throw new Error(errorData.error || 'Failed to create order');
      }

      const result = await response.json();
      console.log('✅ API: Order created:', result);

      if (!result.orderId || !result.razorpayOrderId || !result.keyId) {
        console.error('❌ API: Invalid order response, missing fields');
        throw new Error('Invalid order response from server');
      }

      return result;
    } catch (error) {
      console.error('❌ API: Create order error:', error);
      throw error;
    }
  },

  verifyPayment: async (data: {
    orderId: number;
    razorpayOrderId: string;
    razorpayPaymentId: string;
    razorpaySignature: string;
  }) => {
    console.log('📤 API: Verify payment request', {
      orderId: data.orderId,
      razorpayOrderId: data.razorpayOrderId,
      razorpayPaymentId: data.razorpayPaymentId,
    });

    try {
      const response = await fetch(`${API_BASE}/api/orders/verify`, {
        method: 'POST',
        headers,
        body: JSON.stringify(data),
      });

      console.log('📥 API: Verify payment response status:', response.status);

      // Always parse the response
      const result = await response.json();
      console.log('📥 API: Verify payment response body:', result);
      console.log('🔍 API: Response success property:', result?.success);
      console.log('🔍 API: Response message:', result?.message);

      // Check if response is OK (200-299)
      if (!response.ok) {
        console.error('❌ API: Payment verification failed with status:', response.status);
        throw new Error(result?.error || result?.message || 'Payment verification failed');
      }

      // Return the result - let the calling code check success property
      console.log('✅ API: Payment verification response received');
      return result;
    } catch (error: any) {
      console.error('❌ API: Verify payment error:', error);
      console.error('❌ API: Error message:', error?.message);
      throw error;
    }
  },

  getOrders: async (userEmail: string) => {
    console.log('📤 API: Get orders request', { userEmail });
    try {
      const response = await fetch(`${API_BASE}/api/orders?userEmail=${userEmail}`, { headers });

      console.log('📥 API: Get orders response status:', response.status);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('❌ API: Get orders failed:', errorData);
        throw new Error(errorData.error || 'Failed to fetch orders');
      }

      const result = await response.json();
      console.log('✅ API: Orders fetched:', result.length);
      return result;
    } catch (error) {
      console.error('❌ API: Get orders error:', error);
      throw error;
    }
  },
};