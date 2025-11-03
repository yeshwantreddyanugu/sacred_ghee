import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { auth } from '@/lib/auth';
import { api } from '@/lib/api';
import { formatCurrency, formatDate } from '@/lib/format';
import { toast } from 'sonner';
import { Package } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface Order {
  id: number;
  userEmail: string;
  totalAmount: number;
  status: 'PENDING' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED';
  address: string;
  city: string;
  pincode: string;
  orderDate: string;
  razorpayOrderId: string;
  razorpayPaymentId: string;
}

export default function Orders() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [cartCount, setCartCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (!auth.isAuthenticated()) {
      navigate('/login');
      return;
    }

    fetchData();
  }, [navigate]);

  const fetchData = async () => {
    try {
      const userEmail = auth.getUser()!;
      const [ordersData, cartData] = await Promise.all([
        api.getOrders(userEmail),
        api.getCart(userEmail),
      ]);

      setOrders(ordersData);
      setCartCount(cartData.length);
    } catch (error) {
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING':
        return 'bg-yellow-500';
      case 'PROCESSING':
        return 'bg-blue-500';
      case 'SHIPPED':
        return 'bg-orange-500';
      case 'DELIVERED':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'PENDING':
        return '⏳';
      case 'PROCESSING':
        return '⚙️';
      case 'SHIPPED':
        return '📦';
      case 'DELIVERED':
        return '✓';
      default:
        return '';
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="min-h-screen bg-background">
      <Header cartCount={cartCount} />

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
          <span className="text-foreground font-medium">My Orders</span>
        </div>

        {/* Header */}
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-primary mb-6 sm:mb-8">
          Your Sacred Orders 📦
        </h1>

        {orders.length === 0 ? (
          <div className="text-center py-20">
            <Package className="w-24 h-24 mx-auto mb-6 text-muted-foreground" />
            <p className="text-xl text-muted-foreground mb-6">No orders yet. 🛍️</p>
            <Button onClick={() => navigate('/products')} className="bg-primary">
              Start Shopping
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-card rounded-2xl p-4 sm:p-6 border-2 border-primary/20 hover:shadow-warm transition-smooth cursor-pointer"
                onClick={() => setSelectedOrder(order)}
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-2">
                      <h3 className="font-serif text-lg sm:text-xl font-bold text-primary">
                        Order #{order.id}
                      </h3>
                      <Badge className={`${getStatusColor(order.status)} hover:${getStatusColor(order.status)} text-xs sm:text-sm w-fit`}>
                        {getStatusIcon(order.status)} {order.status}
                      </Badge>
                    </div>

                    <div className="text-sm text-muted-foreground space-y-1">
                      <p>Ordered on: {formatDate(order.orderDate)}</p>
                      <p>Delivery: {order.city}</p>
                    </div>
                  </div>

                  <div className="sm:text-right">
                    <div className="font-serif text-xl sm:text-2xl font-bold text-primary mb-2">
                      {formatCurrency(order.totalAmount)}
                    </div>
                    <Button
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedOrder(order);
                      }}
                    >
                      View Details
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />

      {/* Order Details Modal */}
      <Dialog open={selectedOrder !== null} onOpenChange={() => setSelectedOrder(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl text-primary">
              Order Details
            </DialogTitle>
          </DialogHeader>

          {selectedOrder && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Order ID:</span>
                  <p className="font-medium">#{selectedOrder.id}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Order Date:</span>
                  <p className="font-medium">{formatDate(selectedOrder.orderDate)}</p>
                </div>
              </div>

              {/* Status Progress */}
              <div className="bg-primary/5 rounded-lg p-3 sm:p-6 overflow-x-auto">
                <div className="flex justify-between items-center mb-4 min-w-[500px] sm:min-w-0">
                  <div className={`flex flex-col items-center gap-2 ${selectedOrder.status === 'PENDING' || selectedOrder.status === 'PROCESSING' || selectedOrder.status === 'SHIPPED' || selectedOrder.status === 'DELIVERED' ? 'text-primary' : 'text-muted-foreground'}`}>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${selectedOrder.status === 'PENDING' || selectedOrder.status === 'PROCESSING' || selectedOrder.status === 'SHIPPED' || selectedOrder.status === 'DELIVERED' ? 'bg-primary text-white' : 'bg-muted'}`}>
                      ✓
                    </div>
                    <span className="text-xs font-medium">Pending</span>
                  </div>

                  <div className={`flex-1 h-1 mx-2 ${selectedOrder.status === 'PROCESSING' || selectedOrder.status === 'SHIPPED' || selectedOrder.status === 'DELIVERED' ? 'bg-primary' : 'bg-muted'}`}></div>

                  <div className={`flex flex-col items-center gap-2 ${selectedOrder.status === 'PROCESSING' || selectedOrder.status === 'SHIPPED' || selectedOrder.status === 'DELIVERED' ? 'text-primary' : 'text-muted-foreground'}`}>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${selectedOrder.status === 'PROCESSING' || selectedOrder.status === 'SHIPPED' || selectedOrder.status === 'DELIVERED' ? 'bg-primary text-white' : 'bg-muted'}`}>
                      ⚙
                    </div>
                    <span className="text-xs font-medium">Processing</span>
                  </div>

                  <div className={`flex-1 h-1 mx-2 ${selectedOrder.status === 'SHIPPED' || selectedOrder.status === 'DELIVERED' ? 'bg-primary' : 'bg-muted'}`}></div>

                  <div className={`flex flex-col items-center gap-2 ${selectedOrder.status === 'SHIPPED' || selectedOrder.status === 'DELIVERED' ? 'text-primary' : 'text-muted-foreground'}`}>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${selectedOrder.status === 'SHIPPED' || selectedOrder.status === 'DELIVERED' ? 'bg-primary text-white' : 'bg-muted'}`}>
                      📦
                    </div>
                    <span className="text-xs font-medium">Shipped</span>
                  </div>

                  <div className={`flex-1 h-1 mx-2 ${selectedOrder.status === 'DELIVERED' ? 'bg-primary' : 'bg-muted'}`}></div>

                  <div className={`flex flex-col items-center gap-2 ${selectedOrder.status === 'DELIVERED' ? 'text-primary' : 'text-muted-foreground'}`}>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${selectedOrder.status === 'DELIVERED' ? 'bg-primary text-white' : 'bg-muted'}`}>
                      ✓
                    </div>
                    <span className="text-xs font-medium">Delivered</span>
                  </div>
                </div>
              </div>

              {/* Delivery Address */}
              <div className="bg-primary/5 rounded-lg p-4">
                <h4 className="font-medium mb-2">Delivery Address</h4>
                <p className="text-sm text-muted-foreground">
                  {selectedOrder.address}<br />
                  {selectedOrder.city}, {selectedOrder.pincode}
                </p>
              </div>

              {/* Payment Info */}
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Amount</span>
                  <span className="font-serif text-2xl font-bold text-primary">
                    {formatCurrency(selectedOrder.totalAmount)}
                  </span>
                </div>
                <div className="text-xs text-muted-foreground">
                  Payment ID: {selectedOrder.razorpayPaymentId.slice(-10)}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
