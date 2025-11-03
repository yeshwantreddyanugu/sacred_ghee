import { Link } from 'react-router-dom';
import { Instagram, Facebook, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export const Footer = () => {
  return (
    <footer className="bg-burgundy text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="font-serif text-xl font-bold mb-4 text-golden-glow">About Us</h3>
            <p className="text-sm text-white/80 mb-4">
              Bringing you the sacred essence of Varanasi's traditional ghee, made with devotion and blessed by ancient rituals.
            </p>
            <div className="space-y-2">
              <a href="mailto:contact@varanasighee.com" className="flex items-center gap-2 text-sm text-white/80 hover:text-golden-glow transition-smooth">
                <Mail className="w-4 h-4" />
                contact@varanasighee.com
              </a>
              <a href="tel:+919876543210" className="flex items-center gap-2 text-sm text-white/80 hover:text-golden-glow transition-smooth">
                <Phone className="w-4 h-4" />
                +91 98765 43210
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-xl font-bold mb-4 text-golden-glow">Quick Links</h3>
            <div className="space-y-2">
              <Link to="/" className="block text-sm text-white/80 hover:text-golden-glow transition-smooth">
                Home
              </Link>
              <Link to="/products" className="block text-sm text-white/80 hover:text-golden-glow transition-smooth">
                Shop
              </Link>
              <Link to="/orders" className="block text-sm text-white/80 hover:text-golden-glow transition-smooth">
                My Orders
              </Link>
            </div>
          </div>

          {/* Follow Us */}
          <div>
            <h3 className="font-serif text-xl font-bold mb-4 text-golden-glow">Follow Us</h3>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-golden-glow/20 flex items-center justify-center transition-smooth"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-golden-glow/20 flex items-center justify-center transition-smooth"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-golden-glow/20 flex items-center justify-center transition-smooth"
              >
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-serif text-xl font-bold mb-4 text-golden-glow">Newsletter</h3>
            <p className="text-sm text-white/80 mb-4">
              Subscribe for sacred blessings and exclusive offers
            </p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Your email"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
              />
              <Button className="bg-golden-glow hover:bg-golden-glow/90 text-burgundy font-medium">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 text-center">
          <p className="text-sm text-white/80">
            © 2025 Made with devotion in Varanasi. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
