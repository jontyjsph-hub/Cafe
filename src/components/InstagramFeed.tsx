import { Instagram, Heart, MessageCircle } from 'lucide-react';

interface InstagramFeedProps {
  darkMode: boolean;
}

export default function InstagramFeed({ darkMode }: InstagramFeedProps) {
  const instagramPosts = [
    {
      id: 1,
      image: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg',
      likes: 1247,
      comments: 89,
    },
    {
      id: 2,
      image: 'https://images.pexels.com/photos/2531546/pexels-photo-2531546.jpeg',
      likes: 982,
      comments: 56,
    },
    {
      id: 3,
      image: 'https://images.pexels.com/photos/373639/pexels-photo-373639.jpeg',
      likes: 1534,
      comments: 124,
    },
    {
      id: 4,
      image: 'https://images.pexels.com/photos/1251175/pexels-photo-1251175.jpeg',
      likes: 876,
      comments: 43,
    },
    {
      id: 5,
      image: 'https://images.pexels.com/photos/1695052/pexels-photo-1695052.jpeg',
      likes: 1923,
      comments: 167,
    },
    {
      id: 6,
      image: 'https://images.pexels.com/photos/4350099/pexels-photo-4350099.jpeg',
      likes: 1456,
      comments: 98,
    },
  ];

  return (
    <section className={`py-20 px-4 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Instagram className="w-8 h-8 text-gold" />
            <h2 className={`text-4xl font-bold ${darkMode ? 'text-cream' : 'text-espresso'}`}>
              @brewhaven
            </h2>
          </div>
          <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-mocha'}`}>
            Join our coffee community on Instagram
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {instagramPosts.map((post) => (
            <a
              key={post.id}
              href="https://instagram.com/brewhaven"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer"
            >
              <img
                src={post.image}
                alt={`Instagram post ${post.id}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <div className="flex gap-4 text-white text-sm">
                  <span className="flex items-center gap-1">
                    <Heart className="w-4 h-4" />
                    {post.likes}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle className="w-4 h-4" />
                    {post.comments}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="text-center mt-8">
          <a
            href="https://instagram.com/brewhaven"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold rounded-full transition-all transform hover:scale-105"
          >
            <Instagram className="w-5 h-5" />
            Follow Us on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
