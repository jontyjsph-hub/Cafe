import { X, Star, Coffee, Droplets, Wind, Plus, Minus, ShoppingCart } from 'lucide-react';
import { useState } from 'react';

interface Product {
  id: number;
  name: string;
  origin: string;
  roast: string;
  price: number;
  notes: string[];
  description: string;
  image: string;
  brewMethods: string[];
  rating: number;
  reviews: number;
}

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
}

export default function ProductModal({ product, isOpen, onClose, darkMode }: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedGrind, setSelectedGrind] = useState('whole-bean');

  if (!isOpen || !product) return null;

  const grindOptions = [
    { value: 'whole-bean', label: 'Whole Bean' },
    { value: 'coarse', label: 'Coarse (French Press)' },
    { value: 'medium', label: 'Medium (Drip)' },
    { value: 'fine', label: 'Fine (Espresso)' },
  ];

  const getBrewIcon = (method: string) => {
    if (method.includes('Espresso')) return <Coffee className="w-4 h-4" />;
    if (method.includes('French')) return <Droplets className="w-4 h-4" />;
    return <Wind className="w-4 h-4" />;
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-300 overflow-y-auto">
      <div className={`relative rounded-3xl max-w-5xl w-full my-8 shadow-2xl ${
        darkMode ? 'bg-gray-800' : 'bg-white'
      }`}>
        <button
          onClick={onClose}
          className={`absolute top-4 right-4 z-10 p-2 rounded-full transition-colors ${
            darkMode ? 'bg-gray-900/80 hover:bg-gray-900' : 'bg-white/80 hover:bg-white'
          }`}
        >
          <X className={`w-6 h-6 ${darkMode ? 'text-cream' : 'text-mocha'}`} />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="relative h-96 lg:h-auto rounded-t-3xl lg:rounded-l-3xl lg:rounded-tr-none overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 bg-gold text-white px-4 py-2 rounded-full text-sm font-semibold">
              {product.roast} Roast
            </div>
            <div className="absolute top-4 right-16 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
              <Star className="w-4 h-4 fill-gold text-gold" />
              {product.rating}
            </div>
          </div>

          <div className="p-8 lg:p-10">
            <h2 className={`text-3xl md:text-4xl font-bold mb-2 ${darkMode ? 'text-cream' : 'text-espresso'}`}>
              {product.name}
            </h2>
            <p className={`text-lg mb-4 ${darkMode ? 'text-gray-400' : 'text-mocha'}`}>
              {product.origin}
            </p>

            <div className="flex items-center gap-2 mb-6">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(product.rating)
                        ? 'fill-gold text-gold'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                ({product.reviews} reviews)
              </span>
            </div>

            <p className={`text-lg mb-6 leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              {product.description}
            </p>

            <div className="mb-6">
              <h3 className={`text-sm font-bold mb-3 ${darkMode ? 'text-gray-400' : 'text-mocha'}`}>
                TASTING NOTES
              </h3>
              <div className="flex flex-wrap gap-2">
                {product.notes.map((note, idx) => (
                  <span
                    key={idx}
                    className={`px-4 py-2 rounded-full text-sm font-medium ${
                      darkMode ? 'bg-mocha text-cream' : 'bg-cream text-mocha'
                    }`}
                  >
                    {note}
                  </span>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <h3 className={`text-sm font-bold mb-3 ${darkMode ? 'text-gray-400' : 'text-mocha'}`}>
                RECOMMENDED BREWING
              </h3>
              <div className="flex flex-wrap gap-2">
                {product.brewMethods.map((method, idx) => (
                  <span
                    key={idx}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm ${
                      darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {getBrewIcon(method)}
                    {method}
                  </span>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <h3 className={`text-sm font-bold mb-3 ${darkMode ? 'text-gray-400' : 'text-mocha'}`}>
                GRIND SIZE
              </h3>
              <select
                value={selectedGrind}
                onChange={(e) => setSelectedGrind(e.target.value)}
                className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-gold transition-all ${
                  darkMode
                    ? 'bg-gray-700 border-gray-600 text-cream'
                    : 'bg-cream border-gray-300 text-espresso'
                }`}
              >
                {grindOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className={`p-2 rounded-lg transition-colors ${
                    darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-cream hover:bg-caramel/30'
                  }`}
                >
                  <Minus className={`w-4 h-4 ${darkMode ? 'text-cream' : 'text-mocha'}`} />
                </button>
                <span className={`w-12 text-center font-semibold ${darkMode ? 'text-cream' : 'text-espresso'}`}>
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className={`p-2 rounded-lg transition-colors ${
                    darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-cream hover:bg-caramel/30'
                  }`}
                >
                  <Plus className={`w-4 h-4 ${darkMode ? 'text-cream' : 'text-mocha'}`} />
                </button>
              </div>
              <div className="flex-1">
                <p className={`text-3xl font-bold ${darkMode ? 'text-gold' : 'text-mocha'}`}>
                  ${(product.price * quantity).toFixed(2)}
                </p>
              </div>
            </div>

            <button className="w-full py-4 bg-gold hover:bg-gold/90 text-white font-bold rounded-full transition-all transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg">
              <ShoppingCart className="w-5 h-5" />
              Add to Cart
            </button>

            <p className={`text-xs text-center mt-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Free shipping on orders over $35 • Roasted fresh to order
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
