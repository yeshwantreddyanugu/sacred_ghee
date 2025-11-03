import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Footer } from '@/components/Footer';
import { auth } from '@/lib/auth';
import { Sparkles, Heart, Leaf, Award } from 'lucide-react';
import varanasi from '@/assets/varanasi-hero.jpg';
import templeGhee from '@/assets/temple-ghee.jpg';
import bilonaProcess from '@/assets/bilona-process.jpg';
import goldenGhee from '@/assets/golden-ghee.jpg';

export default function Landing() {
  const navigate = useNavigate();

  useEffect(() => {
    if (auth.isAuthenticated()) {
      navigate('/home');
    }
  }, [navigate]);

  const benefits = [
    { icon: Award, title: '100% Pure & Authentic', desc: 'No additives or preservatives' },
    { icon: Sparkles, title: 'Temple-Grade Quality', desc: 'Blessed in sacred rituals' },
    { icon: Heart, title: 'Traditional Bilona Method', desc: '5000 years of tradition' },
    { icon: Leaf, title: 'Rich in Nutrients', desc: 'Ayurvedic nectar of life' },
  ];

  const process = [
    { step: '1', title: 'Sacred Cows', desc: 'From blessed gaushalas' },
    { step: '2', title: 'Pure Milk', desc: 'Fresh daily collection' },
    { step: '3', title: 'Bilona Churning', desc: 'Traditional wooden churner' },
    { step: '4', title: 'Slow Cooking', desc: 'Over sacred flame' },
    { step: '5', title: 'Temple Blessing', desc: 'Blessed by priests' },
    { step: '6', title: 'Your Home', desc: 'Pure devotion delivered' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={varanasi}
            alt="Varanasi ghats at sunrise"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-burgundy/60 via-burgundy/40 to-burgundy/70"></div>
        </div>

        <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
          <div className="mb-4 sm:mb-6 animate-float">
            <span className="text-6xl sm:text-7xl md:text-8xl">🪔</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-4 sm:mb-6 drop-shadow-lg leading-tight">
            Sacred Ghee from Varanasi's<br className="hidden sm:block" />
            <span className="sm:hidden"> </span>Ancient Traditions
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-golden-glow mb-8 sm:mb-12 font-light">
            Pure. Divine. Authentic.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => navigate('/signup')}
              className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 text-primary-foreground shadow-golden animate-glow"
            >
              Explore Our Ghee
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate('/signup')}
              className="text-lg px-8 py-6 bg-white/10 border-white text-white hover:bg-white hover:text-burgundy backdrop-blur"
            >
              View Products
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-background to-card">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-center text-primary mb-8 sm:mb-12">
            Why Varanasi Ghee?
          </h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 mb-8 sm:mb-12">
            <div className="bg-card rounded-2xl p-8 shadow-warm border border-primary/10">
              <p className="text-lg leading-relaxed text-foreground">
                Varanasi, the spiritual capital of India, has been producing authentic ghee for over 5000 years. Sacred temples and ancient gaushalas have preserved traditional methods of ghee production.
              </p>
            </div>
            <div className="bg-card rounded-2xl p-8 shadow-warm border border-primary/10">
              <p className="text-lg leading-relaxed text-foreground">
                Our ghee is made using the traditional Bilona method, where milk is churned to separate butter, which is then slowly cooked to create the purest form of ghee, blessed by temple priests.
              </p>
            </div>
            <div className="bg-card rounded-2xl p-8 shadow-warm border border-primary/10">
              <p className="text-lg leading-relaxed text-foreground">
                In Ayurveda, ghee is considered the nectar of life (Amrit). Our Varanasi ghee is rich in nutrients, boosts immunity, aids digestion, and connects you to spiritual wellness.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            <img src={templeGhee} alt="Temple ghee offerings" className="rounded-2xl shadow-warm w-full h-48 sm:h-56 md:h-64 object-cover" />
            <img src={bilonaProcess} alt="Traditional Bilona process" className="rounded-2xl shadow-warm w-full h-48 sm:h-56 md:h-64 object-cover" />
            <img src={goldenGhee} alt="Golden ghee" className="rounded-2xl shadow-warm w-full h-48 sm:h-56 md:h-64 object-cover" />
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-card">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-center text-primary mb-8 sm:mb-12">
            Blessed by Tradition
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-background rounded-2xl p-8 text-center border-2 border-primary/20 hover:border-primary/50 hover:shadow-golden transition-all duration-300 hover:-translate-y-2"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-serif text-xl font-bold text-primary mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-card to-background">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-center text-primary mb-8 sm:mb-12 md:mb-16">
            From Sacred Cows to Your Home
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {process.map((item, index) => (
              <div key={index} className="relative">
                <div className="bg-card rounded-2xl p-6 text-center border border-primary/20 hover:shadow-warm transition-smooth h-full">
                  <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl">
                    {item.step}
                  </div>
                  <h3 className="font-serif font-bold text-primary mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-2 w-4 h-0.5 bg-primary/30"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-r from-primary via-secondary to-primary">
        <div className="container mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 sm:mb-8">
            Begin Your Sacred Journey
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => navigate('/signup')}
              className="text-lg px-12 py-6 bg-white text-primary hover:bg-white/90 shadow-golden"
            >
              Get Started
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => {
                document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-lg px-12 py-6 bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary"
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
