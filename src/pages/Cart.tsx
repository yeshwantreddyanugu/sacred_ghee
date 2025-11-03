import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { auth } from '@/lib/auth';
import { api } from '@/lib/api';
import { formatCurrency } from '@/lib/format';
import { toast } from 'sonner';
import { Trash2, ShoppingBag } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

interface CartItem {
  id: number;
  userEmail: string;
  product: {
    id: number;
    name: string;
    discountPrice: number;
    weight: string;
    imageUrl: string;
  };
  quantity: number;
  price: number;
}

export default function Cart() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteItem, setDeleteItem] = useState<number | null>(null);

  useEffect(() => {
    if (!auth.isAuthenticated()) {
      navigate('/login');
      return;
    }

    fetchCart();
  }, [navigate]);

  const fetchCart = async () => {
    try {
      const userEmail = auth.getUser()!;
      const data = await api.getCart(userEmail);
      setCartItems(data);
    } catch (error) {
      toast.error('Failed to load cart');
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (productId: number) => {
    try {
      const userEmail = auth.getUser()!;
      await api.removeFromCart(userEmail, productId);
      setCartItems(cartItems.filter((item) => item.product.id !== productId));
      toast.success('✓ Item removed');
    } catch (error) {
      toast.error('Failed to remove item');
    }
  };

  const handleClearCart = async () => {
    try {
      const userEmail = auth.getUser()!;
      await api.clearCart(userEmail);
      setCartItems([]);
      toast.success('✓ Cart cleared');
    } catch (error) {
      toast.error('Failed to clear cart');
    }
  };

  const calculateTotal = () => {
    return cartItems.reduce((sum, item) => sum + item.price, 0);
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="min-h-screen bg-background">
      <Header cartCount={cartItems.length} />

      <div className="container mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Breadcrumb */}
        <div className="mb-4 sm:mb-6 text-xs sm:text-sm text-muted-foreground">
          <span
            onClick={() => navigate('/home')}
            className="hover:text-primary cursor-pointer"
          >
            Home
          </span>
          {' > '}
          <span className="text-foreground font-medium">Cart</span>
        </div>

        {/* Header */}
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-primary mb-6 sm:mb-8">
          Your Sacred Cart 🛒
        </h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-20">
            <ShoppingBag className="w-24 h-24 mx-auto mb-6 text-muted-foreground" />
            <p className="text-xl text-muted-foreground mb-6">Your cart is empty 🛍️</p>
            <Button onClick={() => navigate('/products')} className="bg-primary">
              Continue Shopping
            </Button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-card rounded-2xl p-4 sm:p-6 border-2 border-primary/20 flex flex-col sm:flex-row gap-4"
                >
                  <img
                    src={item.product.imageUrl}
                    alt={item.product.name}
                    className="w-full sm:w-24 h-40 sm:h-24 rounded-lg object-cover"
                  />

                  <div className="flex-1">
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-primary mb-1">
                      {item.product.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground mb-2">
                      {item.product.weight}
                    </p>
                    <p className="text-xs sm:text-sm text-muted-foreground mb-3">
                      {formatCurrency(item.product.discountPrice)} per unit
                    </p>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                      <span className="text-sm text-muted-foreground">
                        Quantity: <span className="font-bold text-foreground">{item.quantity}</span>
                      </span>
                      <span className="text-lg sm:text-xl font-bold text-primary">
                        {formatCurrency(item.price)}
                      </span>
                    </div>
                  </div>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setDeleteItem(item.product.id)}
                    className="text-destructive hover:text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="w-5 h-5" />
                  </Button>
                </div>
              ))}

              <Button
                variant="outline"
                onClick={handleClearCart}
                className="text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
              >
                Clear Cart
              </Button>
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="bg-card rounded-2xl p-6 border-2 border-primary/20 sticky top-24">
                <h2 className="font-serif text-2xl font-bold text-primary mb-6">
                  Order Summary
                </h2>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Items ({cartItems.length})</span>
                    <span>{formatCurrency(calculateTotal())}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Shipping</span>
                    <span className="text-green-500 font-medium">FREE</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Taxes</span>
                    <span>{formatCurrency(0)}</span>
                  </div>

                  <div className="pt-3 border-t-2 border-primary/20">
                    <div className="flex justify-between items-center">
                      <span className="font-serif text-xl font-bold">Total</span>
                      <span className="font-serif text-3xl font-bold text-primary">
                        {formatCurrency(calculateTotal())}
                      </span>
                    </div>
                  </div>
                </div>

                <Button
                  onClick={() => navigate('/checkout')}
                  className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground text-lg font-medium mb-3 shadow-golden"
                >
                  Proceed to Checkout
                </Button>

                <Button
                  variant="outline"
                  onClick={() => navigate('/products')}
                  className="w-full"
                >
                  Continue Shopping
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />

      {/* Delete Confirmation */}
      <AlertDialog open={deleteItem !== null} onOpenChange={() => setDeleteItem(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remove from cart?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to remove this item from your cart?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (deleteItem) handleRemove(deleteItem);
                setDeleteItem(null);
              }}
              className="bg-destructive hover:bg-destructive/90"
            >
              Remove
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
