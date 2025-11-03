import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { QuantitySelector } from '@/components/QuantitySelector';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { auth } from '@/lib/auth';
import { api } from '@/lib/api';
import { formatCurrency, calculateDiscount } from '@/lib/format';
import { toast } from 'sonner';
import varanasi from '@/assets/varanasi-hero.jpg';
import { Badge } from '@/components/ui/badge';

//const testAmount = orderData.totalAmount; 
interface Product {
  id: number;
  name: string;
  description: string;
  basePrice: number;
  discountPrice: number;
  stock: number;
  weight: string;
  minQuantity: number;
  imageUrl: string;
}

interface Category {
  id: number;
  name: string;
  description: string;
  imageUrl: string;
}

export default function Home() {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [cartCount, setCartCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showQuantityModal, setShowQuantityModal] = useState(false);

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
      const [userData, categoriesData, productsData, cartData] = await Promise.all([
        api.getUser(userEmail),
        api.getCategories(),
        api.getProducts(),
        api.getCart(userEmail),
      ]);

      setUser(userData);
      setCategories(categoriesData.slice(0, 4));
      setProducts(productsData.slice(0, 6));
      setCartCount(cartData.length);
    } catch (error) {
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (product: Product) => {
    if (product.stock === 0) {
      toast.error('⚠ Out of Stock');
      return;
    }
    setSelectedProduct(product);
    setShowQuantityModal(true);
  };

  const handleConfirmQuantity = async (quantity: number) => {
    if (!selectedProduct) return;

    try {
      const userEmail = auth.getUser()!;
      await api.addToCart(userEmail, {
        productId: selectedProduct.id,
        quantity,
      });

      toast.success('✓ Added to cart!');
      setCartCount(cartCount + 1);
    } catch (error) {
      toast.error('Failed to add to cart');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="min-h-screen bg-background">
      <Header cartCount={cartCount} />

      {/* Welcome Banner */}
      <section className="relative h-[50vh] sm:h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={varanasi} alt="Varanasi temples" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-burgundy/50 via-burgundy/30 to-burgundy/60"></div>
        </div>

        <div className="relative z-10 text-center px-4 sm:px-6">
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 sm:mb-4 drop-shadow-lg">
            Namaste, {user?.fullName}! 🙏
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-golden-glow font-light">Explore our divine collection</p>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-10 sm:py-12 md:py-16 bg-gradient-to-b from-background to-card">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-center text-primary mb-8 sm:mb-12">
            Our Sacred Collection
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {categories.map((category) => (
              <div
                key={category.id}
                onClick={() => navigate(`/products?category=${category.id}`)}
                className="bg-card rounded-2xl overflow-hidden border-2 border-primary/20 hover:border-primary/50 cursor-pointer hover:shadow-golden transition-all duration-300 hover:-translate-y-2"
              >
                <div className="h-40 sm:h-44 md:h-48 overflow-hidden">
                  <img
                    src={category.imageUrl}
                    alt={category.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="font-serif text-xl font-bold text-primary mb-2">
                    {category.name}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                    {category.description}
                  </p>
                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    Explore
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-10 sm:py-12 md:py-16 bg-card">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-center text-primary mb-8 sm:mb-12">
            Temple Favorites (Top Selling)
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {products.map((product) => {
              const discount = calculateDiscount(product.basePrice, product.discountPrice);
              return (
                <div
                  key={product.id}
                  className="bg-background rounded-2xl overflow-hidden border-2 border-primary/20 hover:shadow-golden transition-all duration-300 hover:-translate-y-2"
                >
                  <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden">
                    {discount > 0 && (
                      <Badge className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 bg-destructive text-destructive-foreground text-xs sm:text-sm">
                        {discount}% OFF
                      </Badge>
                    )}
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-6">
                    <h3 className="font-serif text-xl font-bold text-primary mb-2">
                      {product.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-2">{product.weight}</p>

                    {product.stock > 0 ? (
                      <Badge className="mb-3 bg-green-500 hover:bg-green-500">✓ In Stock</Badge>
                    ) : (
                      <Badge className="mb-3 bg-destructive">⚠ Out of Stock</Badge>
                    )}

                    <div className="flex items-baseline gap-2 mb-3">
                      <span className="text-2xl font-bold text-primary">
                        {formatCurrency(product.discountPrice)}
                      </span>
                      {product.basePrice !== product.discountPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          {formatCurrency(product.basePrice)}
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {product.description}
                    </p>

                    <Button
                      onClick={() => handleAddToCart(product)}
                      disabled={product.stock === 0}
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                    >
                      Add to Cart
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <Button
              size="lg"
              onClick={() => navigate('/products')}
              className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-12"
            >
              View All Products →
            </Button>
          </div>
        </div>
      </section>

      <Footer />

      {selectedProduct && (
        <QuantitySelector
          isOpen={showQuantityModal}
          onClose={() => {
            setShowQuantityModal(false);
            setSelectedProduct(null);
          }}
          onConfirm={handleConfirmQuantity}
          productName={selectedProduct.name}
          minQuantity={selectedProduct.minQuantity}
          maxQuantity={selectedProduct.stock}
          price={selectedProduct.discountPrice}
        />
      )}
    </div>
  );
}
