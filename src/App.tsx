import { useState, useEffect } from 'react';
import { ShoppingCart } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';
import CoffeeQuiz from './components/CoffeeQuiz';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import RecipesPage from './pages/RecipesPage';
import AboutPage from './pages/AboutPage';
import BlogPage from './pages/BlogPage';
import ContactPage from './pages/ContactPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [darkMode, setDarkMode] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [showCart, setShowCart] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage darkMode={darkMode} onNavigate={setCurrentPage} onOpenQuiz={() => setShowQuiz(true)} />;
      case 'products':
        return <ProductsPage darkMode={darkMode} onOpenQuiz={() => setShowQuiz(true)} />;
      case 'recipes':
        return <RecipesPage darkMode={darkMode} />;
      case 'about':
        return <AboutPage darkMode={darkMode} />;
      case 'blog':
        return <BlogPage darkMode={darkMode} />;
      case 'contact':
        return <ContactPage darkMode={darkMode} />;
      default:
        return <HomePage darkMode={darkMode} onNavigate={setCurrentPage} onOpenQuiz={() => setShowQuiz(true)} />;
    }
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
      <Navbar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
        cartCount={cartCount}
      />

      <main className="relative">
        {renderPage()}
      </main>

      <Footer darkMode={darkMode} />

      <FloatingButtons darkMode={darkMode} />
      <CoffeeQuiz isOpen={showQuiz} onClose={() => setShowQuiz(false)} darkMode={darkMode} />

      {showCart && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl p-8 max-w-2xl w-full`}>
            <div className="flex items-center justify-between mb-6">
              <h2 className={`text-2xl font-bold ${darkMode ? 'text-cream' : 'text-espresso'}`}>
                Shopping Cart
              </h2>
              <button
                onClick={() => setShowCart(false)}
                className={`p-2 rounded-full ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-cream'}`}
              >
                ✕
              </button>
            </div>
            <div className="text-center py-12">
              <ShoppingCart className={`w-16 h-16 mx-auto mb-4 ${darkMode ? 'text-gray-600' : 'text-gray-400'}`} />
              <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                Your cart is empty
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
