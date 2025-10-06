import { Coffee, Flame, Droplets, Wind, Star } from 'lucide-react';
import { useState } from 'react';
import ProductModal from '../components/ProductModal';

interface ProductsPageProps {
  darkMode: boolean;
  onOpenQuiz: () => void;
}

export default function ProductsPage({ darkMode, onOpenQuiz }: ProductsPageProps) {
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
  const [filter, setFilter] = useState<string>('all');

  const products = [
    {
      id: 1,
      name: 'Ethiopian Dawn',
      origin: 'Yirgacheffe, Ethiopia',
      roast: 'Light',
      price: 18.99,
      notes: ['Floral', 'Citrus', 'Honey', 'Jasmine'],
      description: 'A delicate and complex light roast with bright acidity and floral aromatics. Perfect for pour-over brewing.',
      image: 'https://images.pexels.com/photos/1695052/pexels-photo-1695052.jpeg',
      brewMethods: ['Pour Over', 'French Press', 'Aeropress'],
      rating: 4.9,
      reviews: 127,
    },
    {
      id: 2,
      name: 'Colombian Gold',
      origin: 'Huila, Colombia',
      roast: 'Medium',
      price: 16.99,
      notes: ['Caramel', 'Chocolate', 'Nutty', 'Smooth'],
      description: 'Rich and balanced with a silky body. The perfect all-day coffee with notes of sweet caramel and dark chocolate.',
      image: 'https://images.pexels.com/photos/1459339/pexels-photo-1459339.jpeg',
      brewMethods: ['Drip', 'Espresso', 'French Press'],
      rating: 4.8,
      reviews: 203,
    },
    {
      id: 3,
      name: 'Dark Velvet',
      origin: 'Sumatra, Indonesia',
      roast: 'Dark',
      price: 17.99,
      notes: ['Earthy', 'Bold', 'Smoky', 'Cedar'],
      description: 'Full-bodied and intense with a syrupy mouthfeel. Low acidity with deep, earthy undertones.',
      image: 'https://images.pexels.com/photos/1459347/pexels-photo-1459347.jpeg',
      brewMethods: ['French Press', 'Espresso', 'Cold Brew'],
      rating: 4.7,
      reviews: 156,
    },
    {
      id: 4,
      name: 'Brazilian Sunrise',
      origin: 'Minas Gerais, Brazil',
      roast: 'Medium',
      price: 15.99,
      notes: ['Nutty', 'Cocoa', 'Sweet', 'Creamy'],
      description: 'Smooth and sweet with a creamy texture. Great for espresso or as a comforting morning brew.',
      image: 'https://images.pexels.com/photos/324028/pexels-photo-324028.jpeg',
      brewMethods: ['Espresso', 'Drip', 'Moka Pot'],
      rating: 4.6,
      reviews: 89,
    },
    {
      id: 5,
      name: 'Kenyan Bright',
      origin: 'Nyeri, Kenya',
      roast: 'Light',
      price: 19.99,
      notes: ['Berry', 'Wine', 'Bright', 'Complex'],
      description: 'Vibrant acidity with wine-like qualities and berry notes. A sophisticated choice for coffee connoisseurs.',
      image: 'https://images.pexels.com/photos/1251176/pexels-photo-1251176.jpeg',
      brewMethods: ['Pour Over', 'Chemex', 'Siphon'],
      rating: 4.9,
      reviews: 94,
    },
    {
      id: 6,
      name: 'Costa Rican Classic',
      origin: 'Tarrazú, Costa Rica',
      roast: 'Medium',
      price: 17.49,
      notes: ['Balanced', 'Citrus', 'Honey', 'Clean'],
      description: 'Perfectly balanced with bright citrus notes and a honey-like sweetness. Exceptionally clean finish.',
      image: 'https://images.pexels.com/photos/2711959/pexels-photo-2711959.jpeg',
      brewMethods: ['Drip', 'Pour Over', 'French Press'],
      rating: 4.7,
      reviews: 142,
    },
  ];

  const filteredProducts = filter === 'all'
    ? products
    : products.filter(p => p.roast.toLowerCase() === filter);

  const getBrewIcon = (method: string) => {
    if (method.includes('Espresso')) return <Coffee className="w-4 h-4" />;
    if (method.includes('French')) return <Droplets className="w-4 h-4" />;
    return <Wind className="w-4 h-4" />;
  };

  return (
    <div className={`min-h-screen pt-20 ${darkMode ? 'bg-gray-900' : 'bg-cream'}`}>
      <div className="relative h-96 bg-cover bg-center" style={{
        backgroundImage: 'url(https://images.pexels.com/photos/2074130/pexels-photo-2074130.jpeg)',
      }}>
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/50"></div>
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Our Collection
          </h1>
          <p className="text-xl text-cream max-w-2xl">
            Premium single-origin coffees roasted to perfection
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-wrap gap-4 justify-center mb-12">
          {['all', 'light', 'medium', 'dark'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-6 py-3 rounded-full font-semibold transition-all transform hover:scale-105 ${
                filter === f
                  ? 'bg-gold text-white shadow-lg'
                  : darkMode
                  ? 'bg-gray-800 text-cream hover:bg-gray-700'
                  : 'bg-white text-mocha hover:bg-cream'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)} {f !== 'all' && 'Roast'}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className={`group rounded-2xl overflow-hidden shadow-xl card-hover cursor-pointer shimmer ${
                darkMode ? 'bg-gray-800' : 'bg-white'
              }`}
              onClick={() => setSelectedProduct(product)}
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <button className="w-full py-3 bg-gold text-white font-semibold rounded-full hover:bg-gold/90 transition-colors">
                      Add to Cart - ${product.price}
                    </button>
                  </div>
                </div>
                <div className="absolute top-4 right-4 bg-gold text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                  <Flame className="w-4 h-4" />
                  {product.roast}
                </div>
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                  <Star className="w-4 h-4 fill-gold text-gold" />
                  {product.rating}
                </div>
              </div>

              <div className="p-6">
                <h3 className={`text-2xl font-bold mb-2 ${darkMode ? 'text-cream' : 'text-espresso'}`}>
                  {product.name}
                </h3>
                <p className={`text-sm mb-3 ${darkMode ? 'text-gray-400' : 'text-mocha'}`}>
                  {product.origin}
                </p>
                <p className={`text-sm mb-4 leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  {product.description}
                </p>

                <div className="mb-4">
                  <p className={`text-xs font-semibold mb-2 ${darkMode ? 'text-gray-400' : 'text-mocha'}`}>
                    TASTING NOTES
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

                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <p className={`text-xs font-semibold mb-2 ${darkMode ? 'text-gray-400' : 'text-mocha'}`}>
                    BEST FOR
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.brewMethods.map((method, idx) => (
                      <span
                        key={idx}
                        className={`flex items-center gap-1 px-2 py-1 rounded text-xs ${
                          darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {getBrewIcon(method)}
                        {method}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <span className={`text-2xl font-bold ${darkMode ? 'text-gold' : 'text-mocha'}`}>
                    ${product.price}
                  </span>
                  <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {product.reviews} reviews
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <section className="py-16 px-4 bg-gradient-to-br from-mocha to-espresso">
        <div className="max-w-4xl mx-auto text-center">
          <Coffee className="w-16 h-16 text-gold mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-cream mb-4">
            Can't Decide?
          </h2>
          <p className="text-cream/90 text-lg mb-8">
            Take our quick quiz to find your perfect blend based on your taste preferences
          </p>
          <button
            onClick={onOpenQuiz}
            className="px-8 py-4 bg-gold hover:bg-gold/90 text-white font-semibold rounded-full transition-all transform hover:scale-105 glow"
          >
            Find Your Perfect Blend
          </button>
        </div>
      </section>
      <ProductModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        darkMode={darkMode}
      />
    </div>
  );
}
