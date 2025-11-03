import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { auth } from '@/lib/auth';
import { api } from '@/lib/api';
import { formatCurrency } from '@/lib/format';
import { toast } from 'sonner';

declare global {
  interface Window {
    Razorpay: any;
  }
}

interface CartItem {
  id: number;
  product: { name: string; weight: string };
  quantity: number;
  price: number;
}

export default function Checkout() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    address: '',
    city: '',
    pincode: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    console.log('🔍 Checkout: Checking authentication...');
    if (!auth.isAuthenticated()) {
      console.log('❌ Checkout: User not authenticated, redirecting to login');
      navigate('/login');
      return;
    }

    console.log('✅ Checkout: User authenticated:', auth.getUser());
    fetchCart();
    loadRazorpayScript();
  }, [navigate]);

  const loadRazorpayScript = () => {
    if (window.Razorpay) {
      console.log('✅ Razorpay script already loaded');
      return;
    }
    console.log('📦 Loading Razorpay script...');
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => {
      console.log('✅ Razorpay script loaded successfully');
    };
    script.onerror = () => {
      console.error('❌ Failed to load Razorpay script');
      toast.error('Failed to load payment gateway');
    };
    document.body.appendChild(script);
  };

  const fetchCart = async () => {
    console.log('🛒 Fetching cart...');
    try {
      const userEmail = auth.getUser()!;
      console.log('📧 User email:', userEmail);
      const data = await api.getCart(userEmail);
      console.log('✅ Cart fetched:', data);
      
      if (data.length === 0) {
        console.log('⚠️ Cart is empty');
        toast.error('Your cart is empty');
        navigate('/cart');
        return;
      }
      setCartItems(data);
    } catch (error) {
      console.error('❌ Failed to fetch cart:', error);
      toast.error('Failed to load cart');
    } finally {
      setLoading(false);
    }
  };

  const calculateTotal = () => {
    const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    console.log('💰 Total calculated:', total);
    return total;
  };

  const validate = () => {
    console.log('🔍 Validating form...');
    const newErrors: Record<string, string> = {};
    if (formData.address.length < 10) newErrors.address = 'Address must be at least 10 characters';
    if (!formData.city) newErrors.city = 'City is required';
    if (formData.pincode.length !== 6 || !/^\d+$/.test(formData.pincode)) newErrors.pincode = 'Pincode must be exactly 6 digits';
    setErrors(newErrors);
    const isValid = Object.keys(newErrors).length === 0;
    console.log(isValid ? '✅ Form valid' : '❌ Form invalid:', newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('📝 Form submitted');
    if (!validate()) return;
    
    setSubmitting(true);
    console.log('⏳ Creating order...');
    
    try {
      const userEmail = auth.getUser()!;
      console.log('📧 User email:', userEmail);
      console.log('📦 Order data:', formData);
      
      const orderData = await api.createOrder(userEmail, formData);
      console.log('✅ Order created:', orderData);
      
      openRazorpayPayment(orderData);
    } catch (error: any) {
      console.error('❌ Order creation failed:', error);
      toast.error(`Order creation failed: ${error.message || 'Unknown error'}`);
      setSubmitting(false);
    }
  };

  const openRazorpayPayment = (orderData: any) => {
    console.log('💳 Opening Razorpay payment modal...');
    console.log('📋 Order data:', orderData);
    
    if (!window.Razorpay) {
      console.error('❌ Razorpay not loaded');
      toast.error('Payment gateway not loaded. Please refresh the page.');
      setSubmitting(false);
      return;
    }

    const options = {
      key: 'rzp_live_BnPhMdUqppmXgD',
      amount: orderData.totalAmount * 100, // amount in paise
      currency: 'INR',
      name: 'Varanasi Ghee',
      description: 'Sacred Ghee Order',
      order_id: orderData.razorpayOrderId,
      handler: async (response: any) => {
        console.log('✅ Razorpay payment successful:', response);
        await verifyPayment(response, orderData.orderId);
      },
      prefill: {
        email: auth.getUser(),
      },
      theme: {
        color: '#D4AF37',
      },
      modal: {
        ondismiss: () => {
          console.log('⚠️ Payment modal dismissed');
          toast.error('Payment cancelled. Please try again.');
          setSubmitting(false);
        },
      },
    };

    console.log('🚀 Opening Razorpay with options:', {
      key: options.key,
      amount: options.amount,
      order_id: options.order_id,
    });

    const razorpay = new window.Razorpay(options);
    razorpay.open();
  };

  const verifyPayment = async (response: any, orderId: number) => {
    console.log('🔍 Verifying payment...');
    console.log('📝 Payment response:', response);
    console.log('📝 Order ID:', orderId);
    
    try {
      const verificationData = {
        orderId,
        razorpayOrderId: response.razorpay_order_id,
        razorpayPaymentId: response.razorpay_payment_id,
        razorpaySignature: response.razorpay_signature,
      };

      console.log('📤 Sending verification request:', verificationData);
      const result = await api.verifyPayment(verificationData);
      console.log('📥 Verification response:', result);
      console.log('🔍 Success property:', result?.success);
      console.log('🔍 Success type:', typeof result?.success);
      console.log('🔍 Success === true:', result?.success === true);

      // Check if verification was successful
      if (result && result.success === true) {
        console.log('✅ Payment verified successfully!');
        
        // Clear cart
        console.log('🗑️ Clearing cart...');
        const userEmail = auth.getUser()!;
        
        try {
          await api.clearCart(userEmail);
          console.log('✅ Cart cleared successfully');
        } catch (clearError) {
          console.error('⚠️ Warning: Failed to clear cart, but payment was successful:', clearError);
          // Don't fail the whole process if cart clearing fails
        }
        
        toast.success('🎉 Payment Successful!');
        console.log('🔄 Redirecting to orders page...');
        navigate('/orders');
      } else {
        console.error('❌ Payment verification failed - success is not true');
        console.error('❌ Result:', result);
        toast.error(result?.message || 'Payment verification failed. Please contact support.');
        setSubmitting(false);
      }
    } catch (error: any) {
      console.error('❌ Payment verification error:', error);
      console.error('❌ Error message:', error?.message);
      toast.error(error?.message || 'Payment verification failed. Please contact support.');
      setSubmitting(false);
    }
  };

  if (loading) {
    console.log('⏳ Loading...');
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header cartCount={cartItems.length} />

      <div className="container mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="mb-4 sm:mb-6 text-xs sm:text-sm text-muted-foreground">
          <span onClick={() => navigate('/home')} className="hover:text-primary cursor-pointer">Home</span> {' > '}
          <span onClick={() => navigate('/cart')} className="hover:text-primary cursor-pointer">Cart</span> {' > '}
          <span className="text-foreground font-medium">Checkout</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-primary mb-6 sm:mb-8">
          Complete Your Divine Order 🙏
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 order-2 lg:order-1">
            <div className="bg-card rounded-2xl p-4 sm:p-6 border-2 border-primary/20 lg:sticky lg:top-24">
              <h2 className="font-serif text-2xl font-bold text-primary mb-6">Order Summary</h2>
              <div className="space-y-4 mb-6">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      {item.product.name} ({item.product.weight}) × {item.quantity}
                    </span>
                    <span className="font-medium">{formatCurrency(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-3 mb-6 pt-6 border-t-2 border-primary/20">
                <div className="flex justify-between text-muted-foreground">
                  <span>Total items</span>
                  <span>{cartItems.length} items</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>{formatCurrency(calculateTotal())}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span className="text-green-500 font-medium">FREE</span>
                </div>
                <div className="pt-3 border-t-2 border-primary/20">
                  <div className="flex justify-between items-center">
                    <span className="font-serif text-xl font-bold">Total</span>
                    <span className="font-serif text-3xl font-bold text-primary">{formatCurrency(calculateTotal())}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 order-1 lg:order-2">
            <div className="bg-card rounded-2xl p-4 sm:p-6 md:p-8 border-2 border-primary/20">
              <h2 className="font-serif text-2xl font-bold text-primary mb-6">Delivery Address</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="address">
                    Address <span className="text-destructive">*</span>
                  </Label>
                  <Textarea
                    id="address"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="House number, Street, Building name"
                    rows={3}
                    className={errors.address ? 'border-destructive' : ''}
                  />
                  {errors.address && <p className="text-sm text-destructive mt-1">{errors.address}</p>}
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="city">
                      City <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="city"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      placeholder="e.g., Mumbai, Delhi, Pune"
                      className={errors.city ? 'border-destructive' : ''}
                    />
                    {errors.city && <p className="text-sm text-destructive mt-1">{errors.city}</p>}
                  </div>

                  <div>
                    <Label htmlFor="pincode">
                      Pincode <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="pincode"
                      type="tel"
                      value={formData.pincode}
                      onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                      placeholder="6-digit pincode"
                      className={errors.pincode ? 'border-destructive' : ''}
                    />
                    {errors.pincode && <p className="text-sm text-destructive mt-1">{errors.pincode}</p>}
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={submitting}
                  className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground text-lg font-medium shadow-golden"
                >
                  {submitting ? 'Processing...' : `Proceed to Payment (₹${calculateTotal()})`}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}