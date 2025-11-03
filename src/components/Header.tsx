import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Menu, X, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { auth } from '@/lib/auth';
import { api } from '@/lib/api';
import { toast } from 'sonner';

interface HeaderProps {
  cartCount?: number;
}

export const Header = ({ cartCount = 0 }: HeaderProps) => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [userName, setUserName] = useState('');
  const userEmail = auth.getUser();

  useEffect(() => {
    const fetchUser = async () => {
      if (userEmail) {
        try {
          const user = await api.getUser(userEmail);
          setUserName(user.fullName);
        } catch (error) {
          console.error('Failed to fetch user');
        }
      }
    };
    fetchUser();
  }, [userEmail]);

  const handleLogout = () => {
    auth.clearUser();
    toast.success('Logged out successfully');
    navigate('/');
  };

  if (!auth.isAuthenticated()) return null;

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-primary/20 shadow-warm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/home" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-golden">
              <span className="text-2xl">🪔</span>
            </div>
            <span className="font-serif text-xl font-bold text-primary hidden sm:block">
              Varanasi Ghee
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/home" className="text-foreground hover:text-primary transition-smooth font-medium">
              Home
            </Link>
            <Link to="/products" className="text-foreground hover:text-primary transition-smooth font-medium">
              Shop
            </Link>
            <Link to="/orders" className="text-foreground hover:text-primary transition-smooth font-medium">
              My Orders
            </Link>
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            <span className="hidden lg:block text-sm text-muted-foreground">
              Namaste, <span className="text-primary font-medium">{userName || 'Devotee'}</span>
            </span>

            {/* Cart */}
            <Button
              variant="outline"
              size="icon"
              className="relative border-primary/30 hover:bg-primary/10"
              onClick={() => navigate('/cart')}
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-destructive text-destructive-foreground text-xs flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Button>

            {/* Logout */}
            <Button
              variant="ghost"
              size="icon"
              onClick={handleLogout}
              className="hidden md:flex hover:bg-destructive/10 hover:text-destructive"
            >
              <LogOut className="w-5 h-5" />
            </Button>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-primary/20 bg-card">
            <div className="flex flex-col gap-4">
              <span className="text-sm text-muted-foreground px-4">
                Namaste, <span className="text-primary font-medium">{userName || 'Devotee'}</span>
              </span>
              <Link
                to="/home"
                className="px-4 py-2 hover:bg-primary/10 rounded transition-smooth"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/products"
                className="px-4 py-2 hover:bg-primary/10 rounded transition-smooth"
                onClick={() => setIsMenuOpen(false)}
              >
                Shop
              </Link>
              <Link
                to="/orders"
                className="px-4 py-2 hover:bg-primary/10 rounded transition-smooth"
                onClick={() => setIsMenuOpen(false)}
              >
                My Orders
              </Link>
              <button
                onClick={() => {
                  handleLogout();
                  setIsMenuOpen(false);
                }}
                className="px-4 py-2 text-left text-destructive hover:bg-destructive/10 rounded transition-smooth flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
