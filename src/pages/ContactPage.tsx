import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from 'lucide-react';
import { useState } from 'react';

interface ContactPageProps {
  darkMode: boolean;
}

export default function ContactPage({ darkMode }: ContactPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className={`min-h-screen pt-20 ${darkMode ? 'bg-gray-900' : 'bg-cream'}`}>
      <div className="relative h-80 bg-cover bg-center" style={{
        backgroundImage: 'url(https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg)',
      }}>
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/50"></div>
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Get in Touch
          </h1>
          <p className="text-xl text-cream">
            We'd love to hear from you
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className={`text-3xl md:text-4xl font-bold mb-6 ${darkMode ? 'text-cream' : 'text-espresso'}`}>
              Visit Our Cafe
            </h2>
            <p className={`text-lg mb-8 leading-relaxed ${darkMode ? 'text-gray-300' : 'text-mocha'}`}>
              Stop by for a cup of freshly brewed coffee and experience the Brew Haven difference.
              Our baristas are always happy to help you find your perfect blend.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-full ${darkMode ? 'bg-mocha' : 'bg-cream'}`}>
                  <MapPin className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h3 className={`font-semibold mb-1 ${darkMode ? 'text-cream' : 'text-espresso'}`}>
                    Address
                  </h3>
                  <p className={darkMode ? 'text-gray-300' : 'text-mocha'}>
                    123 Coffee Lane<br />
                    Bean District, CA 94102<br />
                    United States
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-full ${darkMode ? 'bg-mocha' : 'bg-cream'}`}>
                  <Phone className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h3 className={`font-semibold mb-1 ${darkMode ? 'text-cream' : 'text-espresso'}`}>
                    Phone
                  </h3>
                  <p className={darkMode ? 'text-gray-300' : 'text-mocha'}>
                    +1 (555) 123-4567
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-full ${darkMode ? 'bg-mocha' : 'bg-cream'}`}>
                  <Mail className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h3 className={`font-semibold mb-1 ${darkMode ? 'text-cream' : 'text-espresso'}`}>
                    Email
                  </h3>
                  <p className={darkMode ? 'text-gray-300' : 'text-mocha'}>
                    hello@brewhaven.com<br />
                    support@brewhaven.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-full ${darkMode ? 'bg-mocha' : 'bg-cream'}`}>
                  <Clock className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h3 className={`font-semibold mb-1 ${darkMode ? 'text-cream' : 'text-espresso'}`}>
                    Hours
                  </h3>
                  <div className={darkMode ? 'text-gray-300' : 'text-mocha'}>
                    <p>Monday - Friday: 7:00 AM - 8:00 PM</p>
                    <p>Saturday: 8:00 AM - 9:00 PM</p>
                    <p>Sunday: 8:00 AM - 7:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            <button className="mt-8 w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-full transition-all transform hover:scale-105">
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </button>
          </div>

          <div className={`rounded-2xl shadow-2xl p-8 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <h2 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-cream' : 'text-espresso'}`}>
              Send Us a Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className={`block text-sm font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-mocha'}`}
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-gold transition-all ${
                    darkMode
                      ? 'bg-gray-700 border-gray-600 text-cream'
                      : 'bg-cream border-gray-300 text-espresso'
                  }`}
                  placeholder="Your name"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className={`block text-sm font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-mocha'}`}
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-gold transition-all ${
                    darkMode
                      ? 'bg-gray-700 border-gray-600 text-cream'
                      : 'bg-cream border-gray-300 text-espresso'
                  }`}
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className={`block text-sm font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-mocha'}`}
                >
                  Subject
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-gold transition-all ${
                    darkMode
                      ? 'bg-gray-700 border-gray-600 text-cream'
                      : 'bg-cream border-gray-300 text-espresso'
                  }`}
                >
                  <option value="">Select a subject</option>
                  <option value="general">General Inquiry</option>
                  <option value="order">Order Support</option>
                  <option value="wholesale">Wholesale Opportunities</option>
                  <option value="feedback">Feedback</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className={`block text-sm font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-mocha'}`}
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-gold transition-all resize-none ${
                    darkMode
                      ? 'bg-gray-700 border-gray-600 text-cream'
                      : 'bg-cream border-gray-300 text-espresso'
                  }`}
                  placeholder="Tell us how we can help..."
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-gold hover:bg-gold/90 text-white font-semibold rounded-full transition-all transform hover:scale-105 flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                Send Message
              </button>
            </form>
          </div>
        </div>

        <div className="mt-16 rounded-2xl overflow-hidden shadow-2xl h-96">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0977267640873!2d-122.41941708468204!3d37.77492977975903!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c6c8f4459%3A0xb10ed6d9b5050fa5!2sTwitter%20HQ!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Brew Haven Location"
          />
        </div>
      </div>

      <section className={`py-16 px-4 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${darkMode ? 'text-cream' : 'text-espresso'}`}>
            Frequently Asked Questions
          </h2>
          <p className={`mb-12 ${darkMode ? 'text-gray-300' : 'text-mocha'}`}>
            Find quick answers to common questions
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            {[
              {
                q: 'Do you ship internationally?',
                a: 'Yes! We ship to over 50 countries worldwide. Shipping times vary by location.',
              },
              {
                q: 'How fresh is your coffee?',
                a: 'We roast to order, so your coffee is typically roasted within 24-48 hours of shipping.',
              },
              {
                q: 'Can I visit the roastery?',
                a: 'Absolutely! We offer free tours every Saturday at 10 AM. Please book in advance.',
              },
              {
                q: 'Do you offer wholesale?',
                a: 'Yes, we partner with cafes and restaurants. Contact us for wholesale pricing.',
              },
            ].map((faq, index) => (
              <div
                key={index}
                className={`p-6 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-cream'}`}
              >
                <h3 className={`font-bold mb-2 ${darkMode ? 'text-cream' : 'text-espresso'}`}>
                  {faq.q}
                </h3>
                <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-mocha'}`}>
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
