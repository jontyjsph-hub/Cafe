import { Calendar, Clock, User, ArrowRight } from 'lucide-react';

interface BlogPageProps {
  darkMode: boolean;
}

export default function BlogPage({ darkMode }: BlogPageProps) {
  const featuredPost = {
    id: 1,
    title: 'The Art of Pour Over: A Complete Guide',
    excerpt: 'Discover the techniques and secrets behind brewing the perfect pour over coffee. From water temperature to pouring technique, we cover everything you need to know.',
    author: 'Emily Rodriguez',
    date: 'October 1, 2025',
    readTime: '8 min read',
    category: 'Brewing Tips',
    image: 'https://images.pexels.com/photos/3879495/pexels-photo-3879495.jpeg',
  };

  const posts = [
    {
      id: 2,
      title: 'Single Origin vs. Blends: What\'s the Difference?',
      excerpt: 'Understanding the distinct characteristics and flavor profiles of single-origin coffees versus carefully crafted blends.',
      author: 'James Chen',
      date: 'September 28, 2025',
      readTime: '6 min read',
      category: 'Coffee Culture',
      image: 'https://images.pexels.com/photos/4226881/pexels-photo-4226881.jpeg',
    },
    {
      id: 3,
      title: 'Sustainable Coffee: Our Commitment to the Planet',
      excerpt: 'How we work with farmers to ensure environmentally friendly practices and support local communities.',
      author: 'Sarah Mitchell',
      date: 'September 25, 2025',
      readTime: '7 min read',
      category: 'Sustainability',
      image: 'https://images.pexels.com/photos/4021861/pexels-photo-4021861.jpeg',
    },
    {
      id: 4,
      title: 'Coffee Roasting 101: Light, Medium, or Dark?',
      excerpt: 'A deep dive into roast levels and how they affect flavor, acidity, and body in your cup.',
      author: 'Marcus Johnson',
      date: 'September 22, 2025',
      readTime: '5 min read',
      category: 'Brewing Tips',
      image: 'https://images.pexels.com/photos/4350099/pexels-photo-4350099.jpeg',
    },
    {
      id: 5,
      title: 'The Journey of Ethiopian Coffee',
      excerpt: 'Exploring the birthplace of coffee and the unique flavors that come from Ethiopian highlands.',
      author: 'Emily Rodriguez',
      date: 'September 18, 2025',
      readTime: '9 min read',
      category: 'Coffee Culture',
      image: 'https://images.pexels.com/photos/4021870/pexels-photo-4021870.jpeg',
    },
    {
      id: 6,
      title: '5 Common Coffee Brewing Mistakes',
      excerpt: 'Avoid these common pitfalls and elevate your home brewing game with these expert tips.',
      author: 'James Chen',
      date: 'September 15, 2025',
      readTime: '6 min read',
      category: 'Brewing Tips',
      image: 'https://images.pexels.com/photos/3879495/pexels-photo-3879495.jpeg',
    },
    {
      id: 7,
      title: 'Cold Brew vs. Iced Coffee: The Real Difference',
      excerpt: 'These aren\'t the same drink! Learn about the brewing methods and taste differences.',
      author: 'Sarah Mitchell',
      date: 'September 12, 2025',
      readTime: '5 min read',
      category: 'Brewing Tips',
      image: 'https://images.pexels.com/photos/2531546/pexels-photo-2531546.jpeg',
    },
    {
      id: 8,
      title: 'Meet the Farmers: Colombia Edition',
      excerpt: 'Stories from the coffee farmers in Huila who grow our beloved Colombian Gold blend.',
      author: 'Marcus Johnson',
      date: 'September 8, 2025',
      readTime: '10 min read',
      category: 'Sustainability',
      image: 'https://images.pexels.com/photos/4022092/pexels-photo-4022092.jpeg',
    },
    {
      id: 9,
      title: 'The Science Behind Coffee Extraction',
      excerpt: 'Understanding the chemistry of extraction helps you brew better coffee every time.',
      author: 'Emily Rodriguez',
      date: 'September 5, 2025',
      readTime: '8 min read',
      category: 'Brewing Tips',
      image: 'https://images.pexels.com/photos/4226860/pexels-photo-4226860.jpeg',
    },
  ];

  const categories = ['All', 'Brewing Tips', 'Coffee Culture', 'Sustainability'];

  return (
    <div className={`min-h-screen pt-20 ${darkMode ? 'bg-gray-900' : 'bg-cream'}`}>
      <div className="relative h-80 bg-cover bg-center" style={{
        backgroundImage: 'url(https://images.pexels.com/photos/4226883/pexels-photo-4226883.jpeg)',
      }}>
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/50"></div>
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Coffee Journal
          </h1>
          <p className="text-xl text-cream">
            Stories, tips, and insights from the world of specialty coffee
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className={`rounded-3xl overflow-hidden shadow-2xl mb-16 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="relative h-96 lg:h-auto">
              <img
                src={featuredPost.image}
                alt={featuredPost.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 bg-gold text-white px-4 py-2 rounded-full text-sm font-semibold">
                Featured
              </div>
            </div>
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <span className="text-gold font-semibold text-sm mb-3">
                {featuredPost.category}
              </span>
              <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${darkMode ? 'text-cream' : 'text-espresso'}`}>
                {featuredPost.title}
              </h2>
              <p className={`text-lg mb-6 leading-relaxed ${darkMode ? 'text-gray-300' : 'text-mocha'}`}>
                {featuredPost.excerpt}
              </p>
              <div className={`flex flex-wrap items-center gap-4 mb-6 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                <span className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  {featuredPost.author}
                </span>
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {featuredPost.date}
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {featuredPost.readTime}
                </span>
              </div>
              <button className="inline-flex items-center gap-2 text-gold font-semibold hover:gap-3 transition-all">
                Read More
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {categories.map((category) => (
            <button
              key={category}
              className={`px-6 py-3 rounded-full font-semibold transition-all transform hover:scale-105 ${
                darkMode
                  ? 'bg-gray-800 text-cream hover:bg-gray-700'
                  : 'bg-white text-mocha hover:bg-cream'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article
              key={post.id}
              className={`group rounded-2xl overflow-hidden shadow-xl transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 cursor-pointer ${
                darkMode ? 'bg-gray-800' : 'bg-white'
              }`}
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute top-4 left-4 bg-gold/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-semibold">
                  {post.category}
                </div>
              </div>

              <div className="p-6">
                <h3 className={`text-xl font-bold mb-3 line-clamp-2 ${darkMode ? 'text-cream' : 'text-espresso'}`}>
                  {post.title}
                </h3>
                <p className={`text-sm mb-4 line-clamp-3 leading-relaxed ${darkMode ? 'text-gray-300' : 'text-mocha'}`}>
                  {post.excerpt}
                </p>

                <div className={`flex flex-wrap items-center gap-3 text-xs mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  <span className="flex items-center gap-1">
                    <User className="w-3 h-3" />
                    {post.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {post.readTime}
                  </span>
                </div>

                <button className="inline-flex items-center gap-2 text-gold font-semibold text-sm hover:gap-3 transition-all">
                  Read Article
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className={`px-8 py-4 rounded-full font-semibold transition-all transform hover:scale-105 ${
            darkMode
              ? 'bg-gray-800 text-cream hover:bg-gray-700'
              : 'bg-white text-mocha hover:bg-cream shadow-lg'
          }`}>
            Load More Articles
          </button>
        </div>
      </div>

      <section className="py-20 px-4 bg-gradient-to-br from-mocha to-espresso">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-cream mb-4">
            Stay Updated
          </h2>
          <p className="text-cream/90 text-lg mb-8">
            Get the latest coffee stories, brewing tips, and exclusive content delivered to your inbox
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-6 py-4 rounded-full focus:outline-none focus:ring-2 focus:ring-gold"
            />
            <button className="px-8 py-4 bg-gold hover:bg-gold/90 text-white font-semibold rounded-full transition-all transform hover:scale-105">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
