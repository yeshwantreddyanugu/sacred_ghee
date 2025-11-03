import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { QuantitySelector } from '@/components/QuantitySelector';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { auth } from '@/lib/auth';
import { api } from '@/lib/api';
import { formatCurrency, calculateDiscount } from '@/lib/format';
import { toast } from 'sonner';
import { Search } from 'lucide-react';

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

export default function Products() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const categoryId = searchParams.get('category');

  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [cartCount, setCartCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showQuantityModal, setShowQuantityModal] = useState(false);

  useEffect(() => {
    if (!auth.isAuthenticated()) {
      navigate('/login');
      return;
    }

    fetchData();
  }, [navigate, categoryId]);

  useEffect(() => {
    filterAndSortProducts();
  }, [products, searchQuery, sortBy]);

  const fetchData = async () => {
    try {
      const userEmail = auth.getUser()!;
      const [productsData, cartData] = await Promise.all([
        categoryId ? api.getProductsByCategory(Number(categoryId)) : api.getProducts(),
        api.getCart(userEmail),
      ]);

      setProducts(productsData);
      setCartCount(cartData.length);
    } catch (error) {
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const filterAndSortProducts = () => {
    let filtered = products.filter((product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (sortBy === 'price-low') {
      filtered.sort((a, b) => a.discountPrice - b.discountPrice);
    } else if (sortBy === 'price-high') {
      filtered.sort((a, b) => b.discountPrice - a.discountPrice);
    }

    setFilteredProducts(filtered);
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
          <span className="text-foreground font-medium">Products</span>
        </div>

        {/* Header */}
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-primary mb-6 sm:mb-8">
          {categoryId ? 'Category Collection' : 'All Products'}
        </h1>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6 sm:mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 sm:px-4 py-2 rounded-lg border border-input bg-background text-sm sm:text-base"
          >
            <option value="default">Sort by Default</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-xl text-muted-foreground mb-6">
              No products found in this category.
            </p>
            <Button onClick={() => navigate('/products')}>View All Products</Button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => {
              const discount = calculateDiscount(product.basePrice, product.discountPrice);
              return (
                <div
                  key={product.id}
                  className="bg-card rounded-2xl overflow-hidden border-2 border-primary/20 hover:shadow-golden transition-all duration-300 hover:-translate-y-2"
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
                      <Badge className="mb-3 bg-green-500 hover:bg-green-500">
                        ✓ In Stock
                      </Badge>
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
        )}
      </div>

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
