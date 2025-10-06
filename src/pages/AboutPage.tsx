import { Coffee, Heart, Leaf, Users, Award, Globe } from 'lucide-react';

interface AboutPageProps {
  darkMode: boolean;
}

export default function AboutPage({ darkMode }: AboutPageProps) {
  const values = [
    {
      icon: Heart,
      title: 'Passion',
      description: 'Every bean is selected with care and roasted with dedication to bring you the perfect cup.',
    },
    {
      icon: Leaf,
      title: 'Sustainability',
      description: 'We work directly with farmers who practice organic, eco-friendly cultivation methods.',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Building lasting relationships with farmers, partners, and coffee lovers worldwide.',
    },
    {
      icon: Award,
      title: 'Quality',
      description: 'Only the finest specialty-grade beans make it into our collection.',
    },
  ];

  const journey = [
    {
      year: '2015',
      title: 'The Beginning',
      description: 'Started as a small roastery with a dream to share exceptional coffee.',
      image: 'https://images.pexels.com/photos/4350099/pexels-photo-4350099.jpeg',
    },
    {
      year: '2018',
      title: 'Direct Trade',
      description: 'Established direct relationships with farmers across Ethiopia, Colombia, and Brazil.',
      image: 'https://images.pexels.com/photos/4021861/pexels-photo-4021861.jpeg',
    },
    {
      year: '2021',
      title: 'Sustainability Focus',
      description: 'Achieved 100% organic certification and carbon-neutral shipping.',
      image: 'https://images.pexels.com/photos/4226860/pexels-photo-4226860.jpeg',
    },
    {
      year: '2025',
      title: 'Today',
      description: 'Serving thousands of coffee lovers with 20+ premium single-origin blends.',
      image: 'https://images.pexels.com/photos/3894378/pexels-photo-3894378.jpeg',
    },
  ];

  return (
    <div className={`min-h-screen pt-20 ${darkMode ? 'bg-gray-900' : 'bg-cream'}`}>
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/4224099/pexels-photo-4224099.jpeg)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight fade-in">
            Our Story Begins With a Bean
          </h1>
          <p className="text-xl md:text-2xl text-cream font-light leading-relaxed">
            From the highlands of Ethiopia to your morning cup, every step is guided by passion,
            quality, and a commitment to sustainable practices.
          </p>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-white/70 rounded-full"></div>
          </div>
        </div>
      </section>

      <section className={`py-20 px-4 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${darkMode ? 'text-cream' : 'text-espresso'}`}>
                From Farm to Cup
              </h2>
              <p className={`text-lg mb-6 leading-relaxed ${darkMode ? 'text-gray-300' : 'text-mocha'}`}>
                Brew Haven was born from a simple belief: great coffee starts at the source. We travel
                to remote coffee-growing regions, meeting farmers, tasting their harvests, and building
                relationships based on trust and fair compensation.
              </p>
              <p className={`text-lg mb-6 leading-relaxed ${darkMode ? 'text-gray-300' : 'text-mocha'}`}>
                Our roasting philosophy is about honoring each bean's unique character. We use
                small-batch roasting techniques that highlight the natural flavors developed through
                careful cultivation and processing.
              </p>
              <p className={`text-lg leading-relaxed ${darkMode ? 'text-gray-300' : 'text-mocha'}`}>
                Every bag of Brew Haven coffee represents a journey—from the hands that planted and
                harvested the cherries, to our roasters who craft each blend, to your cup where the
                story continues.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/4022092/pexels-photo-4022092.jpeg"
                alt="Coffee farmer"
                className="rounded-2xl shadow-2xl w-full h-[600px] object-cover"
              />
              <div className="absolute -bottom-6 -left-6 bg-gold text-white p-6 rounded-xl shadow-xl">
                <Globe className="w-12 h-12 mb-2" />
                <p className="text-3xl font-bold">20+</p>
                <p className="text-sm">Countries Sourced</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className={`p-8 rounded-2xl text-center transition-all duration-300 hover:-translate-y-2 ${
                  darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-cream hover:bg-caramel/20'
                }`}
              >
                <value.icon className="w-12 h-12 text-gold mx-auto mb-4" />
                <h3 className={`text-xl font-bold mb-3 ${darkMode ? 'text-cream' : 'text-espresso'}`}>
                  {value.title}
                </h3>
                <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-300' : 'text-mocha'}`}>
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`py-20 px-4 ${darkMode ? 'bg-gray-900' : 'bg-cream'}`}>
        <div className="max-w-7xl mx-auto">
          <h2 className={`text-4xl md:text-5xl font-bold text-center mb-4 ${darkMode ? 'text-cream' : 'text-espresso'}`}>
            Our Journey
          </h2>
          <p className={`text-center mb-16 ${darkMode ? 'text-gray-300' : 'text-mocha'} max-w-2xl mx-auto`}>
            A decade of dedication to exceptional coffee
          </p>

          <div className="space-y-16">
            {journey.map((milestone, index) => (
              <div
                key={index}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${
                  index % 2 === 1 ? 'lg:grid-flow-dense' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <div className="relative">
                    <div className="absolute -left-4 -top-4 text-6xl font-bold text-gold/20">
                      {milestone.year}
                    </div>
                    <h3 className={`text-3xl font-bold mb-4 relative z-10 ${darkMode ? 'text-cream' : 'text-espresso'}`}>
                      {milestone.title}
                    </h3>
                    <p className={`text-lg leading-relaxed ${darkMode ? 'text-gray-300' : 'text-mocha'}`}>
                      {milestone.description}
                    </p>
                  </div>
                </div>
                <div className={index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                  <img
                    src={milestone.image}
                    alt={milestone.title}
                    className="rounded-2xl shadow-2xl w-full h-80 object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`py-20 px-4 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto">
          <h2 className={`text-4xl md:text-5xl font-bold text-center mb-12 ${darkMode ? 'text-cream' : 'text-espresso'}`}>
            The Roasting Process
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${
                darkMode ? 'bg-mocha' : 'bg-cream'
              }`}>
                <span className="text-3xl font-bold text-gold">1</span>
              </div>
              <h3 className={`text-xl font-bold mb-3 ${darkMode ? 'text-cream' : 'text-espresso'}`}>
                Selection
              </h3>
              <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-300' : 'text-mocha'}`}>
                We hand-select only specialty-grade green beans, ensuring each batch meets our
                strict quality standards.
              </p>
            </div>

            <div className="text-center">
              <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${
                darkMode ? 'bg-mocha' : 'bg-cream'
              }`}>
                <span className="text-3xl font-bold text-gold">2</span>
              </div>
              <h3 className={`text-xl font-bold mb-3 ${darkMode ? 'text-cream' : 'text-espresso'}`}>
                Roasting
              </h3>
              <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-300' : 'text-mocha'}`}>
                Small-batch roasting with precise temperature control brings out each origin's
                unique flavor profile.
              </p>
            </div>

            <div className="text-center">
              <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${
                darkMode ? 'bg-mocha' : 'bg-cream'
              }`}>
                <span className="text-3xl font-bold text-gold">3</span>
              </div>
              <h3 className={`text-xl font-bold mb-3 ${darkMode ? 'text-cream' : 'text-espresso'}`}>
                Packaging
              </h3>
              <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-300' : 'text-mocha'}`}>
                Immediately sealed in eco-friendly, airtight bags to preserve freshness from our
                roastery to your home.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gradient-to-br from-mocha to-espresso">
        <div className="max-w-4xl mx-auto text-center">
          <Coffee className="w-16 h-16 text-gold mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-cream mb-4">
            Visit Our Roastery
          </h2>
          <p className="text-cream/90 text-lg mb-8">
            Experience the art of coffee roasting firsthand. Tours available every Saturday at 10 AM.
          </p>
          <button className="px-8 py-4 bg-gold hover:bg-gold/90 text-white font-semibold rounded-full transition-all transform hover:scale-105">
            Book a Tour
          </button>
        </div>
      </section>
    </div>
  );
}
