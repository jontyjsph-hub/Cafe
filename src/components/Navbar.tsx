import { Coffee, ShoppingCart, Menu, X, Moon, Sun } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
  cartCount: number;
}

export default function Navbar({ currentPage, onNavigate, darkMode, toggleDarkMode, cartCount }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'Home', value: 'home' },
    { label: 'Products', value: 'products' },
    { label: 'Recipes', value: 'recipes' },
    { label: 'About', value: 'about' },
    { label: 'Blog', value: 'blog' },
    { label: 'Contact', value: 'contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      darkMode ? 'bg-espresso' : 'bg-white/95'
    } backdrop-blur-sm shadow-md`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => onNavigate('home')}
          >
            <Coffee className={`w-8 h-8 ${darkMode ? 'text-gold' : 'text-mocha'} transition-transform group-hover:rotate-12`} />
            <span className={`text-2xl font-bold ${darkMode ? 'text-cream' : 'text-espresso'}`}>
              Brew Haven
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => onNavigate(item.value)}
                className={`font-medium transition-colors relative group ${
                  currentPage === item.value
                    ? darkMode ? 'text-gold' : 'text-mocha'
                    : darkMode ? 'text-cream hover:text-gold' : 'text-espresso hover:text-mocha'
                }`}
              >
                {item.label}
                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 ${
                  darkMode ? 'bg-gold' : 'bg-mocha'
                } transition-all group-hover:w-full ${
                  currentPage === item.value ? 'w-full' : ''
                }`}></span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-full transition-colors ${
                darkMode ? 'hover:bg-mocha' : 'hover:bg-cream'
              }`}
            >
              {darkMode ? (
                <Sun className="w-5 h-5 text-gold" />
              ) : (
                <Moon className="w-5 h-5 text-mocha" />
              )}
            </button>

            <button className="relative p-2 rounded-full hover:bg-cream transition-colors">
              <ShoppingCart className={`w-6 h-6 ${darkMode ? 'text-cream' : 'text-mocha'}`} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gold text-white text-xs w-5 h-5 flex items-center justify-center rounded-full font-semibold">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2"
            >
              {isOpen ? (
                <X className={`w-6 h-6 ${darkMode ? 'text-cream' : 'text-mocha'}`} />
              ) : (
                <Menu className={`w-6 h-6 ${darkMode ? 'text-cream' : 'text-mocha'}`} />
              )}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => {
                  onNavigate(item.value);
                  setIsOpen(false);
                }}
                className={`block w-full text-left py-3 px-4 rounded-lg transition-colors ${
                  currentPage === item.value
                    ? darkMode ? 'bg-mocha text-gold' : 'bg-cream text-mocha'
                    : darkMode ? 'text-cream hover:bg-mocha' : 'text-espresso hover:bg-cream'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
