import { ChevronRight, Coffee, Droplets, Flame, Star, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useParallax, useScrollAnimation } from '../hooks/useScrollAnimation';
import InstagramFeed from '../components/InstagramFeed';

interface HomePageProps {
  darkMode: boolean;
  onNavigate: (page: string) => void;
  onOpenQuiz: () => void;
}

export default function HomePage({ darkMode, onNavigate, onOpenQuiz }: HomePageProps) {
  const offsetY = useParallax();
  const productsSection = useScrollAnimation();
  const storySection = useScrollAnimation();
  const recipesSection = useScrollAnimation();
  const [currentSlide, setCurrentSlide] = useState(0);

  const products = [
    {
      name: 'Ethiopian Dawn',
      origin: 'Yirgacheffe, Ethiopia',
      roast: 'Light',
      notes: ['Floral', 'Citrus', 'Honey'],
      image: 'https://images.pexels.com/photos/1695052/pexels-photo-1695052.jpeg',
    },
    {
      name: 'Colombian Gold',
      origin: 'Huila, Colombia',
      roast: 'Medium',
      notes: ['Caramel', 'Chocolate', 'Nutty'],
      image: 'https://images.pexels.com/photos/1459339/pexels-photo-1459339.jpeg',
    },
    {
      name: 'Dark Velvet',
      origin: 'Sumatra, Indonesia',
      roast: 'Dark',
      notes: ['Earthy', 'Bold', 'Smoky'],
      image: 'https://images.pexels.com/photos/1459347/pexels-photo-1459347.jpeg',
    },
  ];

  const recipes = [
    {
      name: 'Iced Vanilla Latte',
      time: '5 min',
      image: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg',
    },
    {
      name: 'Espresso Tonic',
      time: '3 min',
      image: 'https://images.pexels.com/photos/2531546/pexels-photo-2531546.jpeg',
    },
    {
      name: 'Caramel Macchiato',
      time: '7 min',
      image: 'https://images.pexels.com/photos/373639/pexels-photo-373639.jpeg',
    },
    {
      name: 'Cold Brew Float',
      time: '4 min',
      image: 'https://images.pexels.com/photos/1251175/pexels-photo-1251175.jpeg',
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Mitchell',
      text: 'The Ethiopian Dawn is pure magic in a cup. The floral notes are unlike anything I\'ve tasted before.',
      rating: 5,
    },
    {
      name: 'James Chen',
      text: 'Brew Haven has transformed my morning routine. Their attention to detail is exceptional.',
      rating: 5,
    },
    {
      name: 'Emily Rodriguez',
      text: 'Finally found my perfect blend! The Colombian Gold is smooth, rich, and absolutely divine.',
      rating: 5,
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className={darkMode ? 'bg-gray-900' : 'bg-cream'}>
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center parallax-slow"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg)',
            transform: `translateY(${offsetY * 0.5}px)`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto fade-in">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Awaken Your Senses
          </h1>
          <p className="text-xl md:text-2xl text-cream mb-8 font-light">
            Crafted with Passion
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('products')}
              className="px-8 py-4 bg-gold hover:bg-gold/90 text-white font-semibold rounded-full transition-all transform hover:scale-105 flex items-center justify-center gap-2 group"
            >
              Shop Now
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => onNavigate('recipes')}
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-full backdrop-blur-sm transition-all border border-white/30"
            >
              Discover Recipes
            </button>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-white/70 rounded-full"></div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className={`text-4xl md:text-5xl font-bold text-center mb-4 ${darkMode ? 'text-cream' : 'text-espresso'}`}>
            Signature Blends
          </h2>
          <p className={`text-center mb-12 ${darkMode ? 'text-gray-300' : 'text-mocha'} max-w-2xl mx-auto`}>
            Each blend is carefully curated to bring out the unique characteristics of its origin
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div
                key={index}
                className={`group rounded-2xl overflow-hidden shadow-xl card-hover cursor-pointer shimmer ${
                  darkMode ? 'bg-gray-800' : 'bg-white'
                }`}
                onClick={() => onNavigate('products')}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-gold text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {product.roast} Roast
                  </div>
                </div>
                <div className="p-6">
                  <h3 className={`text-2xl font-bold mb-2 ${darkMode ? 'text-cream' : 'text-espresso'}`}>
                    {product.name}
                  </h3>
                  <p className={`text-sm mb-4 ${darkMode ? 'text-gray-400' : 'text-mocha'}`}>
                    {product.origin}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.notes.map((note, idx) => (
                      <span
                        key={idx}
                        className={`px-3 py-1 rounded-full text-xs ${
                          darkMode ? 'bg-mocha text-cream' : 'bg-cream text-mocha'
                        }`}
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`py-20 px-4 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${darkMode ? 'text-cream' : 'text-espresso'}`}>
                Our Story
              </h2>
              <p className={`text-lg mb-6 leading-relaxed ${darkMode ? 'text-gray-300' : 'text-mocha'}`}>
                Born from a passion for exceptional coffee, Brew Haven began as a small roastery with a simple mission: to share the world's finest beans with coffee lovers everywhere.
              </p>
              <p className={`text-lg mb-6 leading-relaxed ${darkMode ? 'text-gray-300' : 'text-mocha'}`}>
                We work directly with farmers across the globe, ensuring fair practices and sustainable cultivation. Every cup tells a story of dedication, from the highlands of Ethiopia to the mountains of Colombia.
              </p>
              <div className="flex gap-8 mt-8">
                <div className="text-center">
                  <Coffee className="w-12 h-12 text-gold mx-auto mb-2" />
                  <p className={`font-semibold ${darkMode ? 'text-cream' : 'text-espresso'}`}>20+ Origins</p>
                </div>
                <div className="text-center">
                  <Droplets className="w-12 h-12 text-gold mx-auto mb-2" />
                  <p className={`font-semibold ${darkMode ? 'text-cream' : 'text-espresso'}`}>100% Organic</p>
                </div>
                <div className="text-center">
                  <Flame className="w-12 h-12 text-gold mx-auto mb-2" />
                  <p className={`font-semibold ${darkMode ? 'text-cream' : 'text-espresso'}`}>Fresh Roasted</p>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <img
                src="https://images.pexels.com/photos/4350099/pexels-photo-4350099.jpeg"
                alt="Coffee roasting"
                className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className={`text-4xl md:text-5xl font-bold text-center mb-4 ${darkMode ? 'text-cream' : 'text-espresso'}`}>
            Brewing Moments
          </h2>
          <p className={`text-center mb-12 ${darkMode ? 'text-gray-300' : 'text-mocha'} max-w-2xl mx-auto`}>
            Discover delicious coffee recipes to elevate your daily ritual
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recipes.map((recipe, index) => (
              <div
                key={index}
                className="group cursor-pointer"
                onClick={() => onNavigate('recipes')}
              >
                <div className="relative h-64 rounded-xl overflow-hidden mb-3 shadow-lg">
                  <img
                    src={recipe.image}
                    alt={recipe.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-white font-bold text-lg mb-1">{recipe.name}</h3>
                    <p className="text-cream text-sm">{recipe.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <button
              onClick={() => onNavigate('recipes')}
              className="inline-flex items-center gap-2 text-gold font-semibold hover:gap-3 transition-all"
            >
              View All Recipes
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      <section className={`py-20 px-4 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="max-w-4xl mx-auto">
          <h2 className={`text-4xl md:text-5xl font-bold text-center mb-12 ${darkMode ? 'text-cream' : 'text-espresso'}`}>
            What Our Customers Say
          </h2>

          <div className="relative h-64">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-500 ${
                  currentSlide === index ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <div className={`text-center p-8 rounded-2xl ${darkMode ? 'bg-gray-700' : 'bg-cream'}`}>
                  <div className="flex justify-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                    ))}
                  </div>
                  <p className={`text-lg italic mb-6 ${darkMode ? 'text-gray-200' : 'text-mocha'}`}>
                    "{testimonial.text}"
                  </p>
                  <p className={`font-semibold ${darkMode ? 'text-cream' : 'text-espresso'}`}>
                    {testimonial.name}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  currentSlide === index ? 'bg-gold w-8' : darkMode ? 'bg-gray-600' : 'bg-caramel'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      <InstagramFeed darkMode={darkMode} />

      <section className="py-20 px-4 bg-gradient-to-br from-mocha to-espresso">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-cream mb-6">
            Join the Brew Club
          </h2>
          <p className="text-cream/90 text-lg mb-8">
            Get exclusive recipes, early access to new blends, and 10% off your first order
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-6 py-4 rounded-full focus:outline-none focus:ring-2 focus:ring-gold"
            />
            <button className="px-8 py-4 bg-gold hover:bg-gold/90 text-white font-semibold rounded-full transition-all transform hover:scale-105 glow">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
