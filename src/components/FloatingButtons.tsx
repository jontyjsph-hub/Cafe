import { MessageCircle, ArrowUp } from 'lucide-react';
import { useState, useEffect } from 'react';

interface FloatingButtonsProps {
  darkMode: boolean;
}

export default function FloatingButtons({ darkMode }: FloatingButtonsProps) {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <a
        href="https://wa.me/15551234567"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 group"
      >
        <div className="relative">
          <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-20"></div>
          <button className="relative bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-all transform hover:scale-110 flex items-center gap-2">
            <MessageCircle className="w-6 h-6" />
          </button>
        </div>
      </a>

      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className={`fixed bottom-24 right-6 z-40 p-4 rounded-full shadow-2xl transition-all transform hover:scale-110 ${
            darkMode
              ? 'bg-gold hover:bg-gold/90'
              : 'bg-mocha hover:bg-espresso'
          } text-white`}
        >
          <ArrowUp className="w-6 h-6" />
        </button>
      )}
    </>
  );
}
