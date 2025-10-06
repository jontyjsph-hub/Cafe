import { Coffee, Instagram, Facebook, Twitter, Mail, MapPin, Phone } from 'lucide-react';

interface FooterProps {
  darkMode: boolean;
}

export default function Footer({ darkMode }: FooterProps) {
  return (
    <footer className={`${darkMode ? 'bg-espresso' : 'bg-mocha'} text-cream py-12`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Coffee className="w-8 h-8 text-gold" />
              <span className="text-2xl font-bold">Brew Haven</span>
            </div>
            <p className="text-cream/80 text-sm leading-relaxed">
              Crafting exceptional coffee experiences from farm to cup. Every bean tells a story.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-gold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-gold transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Products</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Recipes</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Blog</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gold mb-4">Visit Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>123 Coffee Lane, Bean District, CA 94102</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>hello@brewhaven.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gold mb-4">Cafe Hours</h4>
            <ul className="space-y-2 text-sm text-cream/80">
              <li>Monday - Friday: 7am - 8pm</li>
              <li>Saturday: 8am - 9pm</li>
              <li>Sunday: 8am - 7pm</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-cream/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-cream/70">
            © 2025 Brew Haven. Crafted with passion.
          </p>

          <div className="flex gap-4">
            <a href="#" className="p-2 rounded-full hover:bg-gold/20 transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="p-2 rounded-full hover:bg-gold/20 transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="p-2 rounded-full hover:bg-gold/20 transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
