import { Clock, Gauge, Heart, Coffee } from 'lucide-react';
import { useState } from 'react';

interface RecipesPageProps {
  darkMode: boolean;
}

export default function RecipesPage({ darkMode }: RecipesPageProps) {
  const [activeTab, setActiveTab] = useState('all');
  const [favorites, setFavorites] = useState<number[]>([]);

  const recipes = [
    {
      id: 1,
      name: 'Iced Vanilla Latte',
      category: 'cold',
      prepTime: '5 min',
      difficulty: 'Easy',
      image: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg',
      ingredients: ['2 shots espresso', '1 cup cold milk', '2 tbsp vanilla syrup', 'Ice cubes'],
      steps: [
        'Fill a tall glass with ice cubes',
        'Add vanilla syrup',
        'Pour in cold milk',
        'Pull 2 shots of espresso',
        'Pour espresso over milk',
        'Stir gently and enjoy'
      ],
      recommendedBlend: 'Colombian Gold',
      trending: true,
    },
    {
      id: 2,
      name: 'Espresso Tonic',
      category: 'cold',
      prepTime: '3 min',
      difficulty: 'Easy',
      image: 'https://images.pexels.com/photos/2531546/pexels-photo-2531546.jpeg',
      ingredients: ['2 shots espresso', '1 cup tonic water', 'Ice', 'Lime slice'],
      steps: [
        'Fill glass with ice',
        'Pour tonic water over ice',
        'Pull fresh espresso shots',
        'Slowly pour espresso over tonic',
        'Garnish with lime slice'
      ],
      recommendedBlend: 'Ethiopian Dawn',
      trending: true,
    },
    {
      id: 3,
      name: 'Caramel Macchiato',
      category: 'hot',
      prepTime: '7 min',
      difficulty: 'Medium',
      image: 'https://images.pexels.com/photos/373639/pexels-photo-373639.jpeg',
      ingredients: ['2 shots espresso', '8 oz steamed milk', '2 tbsp vanilla syrup', 'Caramel drizzle'],
      steps: [
        'Add vanilla syrup to cup',
        'Steam milk to 150°F',
        'Pour steamed milk over syrup',
        'Pull espresso shots',
        'Pour espresso through milk',
        'Drizzle caramel on top'
      ],
      recommendedBlend: 'Colombian Gold',
      trending: false,
    },
    {
      id: 4,
      name: 'Cold Brew Float',
      category: 'cold',
      prepTime: '4 min',
      difficulty: 'Easy',
      image: 'https://images.pexels.com/photos/1251175/pexels-photo-1251175.jpeg',
      ingredients: ['1 cup cold brew', '2 scoops vanilla ice cream', 'Whipped cream', 'Chocolate shavings'],
      steps: [
        'Pour cold brew into tall glass',
        'Add scoops of vanilla ice cream',
        'Top with whipped cream',
        'Garnish with chocolate shavings'
      ],
      recommendedBlend: 'Dark Velvet',
      trending: true,
    },
    {
      id: 5,
      name: 'Pumpkin Spice Latte',
      category: 'seasonal',
      prepTime: '8 min',
      difficulty: 'Medium',
      image: 'https://images.pexels.com/photos/1415555/pexels-photo-1415555.jpeg',
      ingredients: ['2 shots espresso', '8 oz steamed milk', '2 tbsp pumpkin spice syrup', 'Whipped cream', 'Cinnamon'],
      steps: [
        'Add pumpkin spice syrup to cup',
        'Steam milk with vanilla',
        'Pour milk over syrup',
        'Pull espresso shots',
        'Add espresso to milk',
        'Top with whipped cream and cinnamon'
      ],
      recommendedBlend: 'Brazilian Sunrise',
      trending: false,
    },
    {
      id: 6,
      name: 'Classic Cappuccino',
      category: 'hot',
      prepTime: '5 min',
      difficulty: 'Medium',
      image: 'https://images.pexels.com/photos/1120575/pexels-photo-1120575.jpeg',
      ingredients: ['2 shots espresso', '4 oz steamed milk', 'Cocoa powder'],
      steps: [
        'Pull 2 shots of espresso into cup',
        'Steam milk to create microfoam',
        'Pour steamed milk over espresso',
        'Spoon foam on top',
        'Dust with cocoa powder'
      ],
      recommendedBlend: 'Colombian Gold',
      trending: false,
    },
    {
      id: 7,
      name: 'Mocha Frappé',
      category: 'cold',
      prepTime: '6 min',
      difficulty: 'Easy',
      image: 'https://images.pexels.com/photos/2234576/pexels-photo-2234576.jpeg',
      ingredients: ['2 shots espresso', '1 cup milk', '2 tbsp chocolate syrup', '1 cup ice', 'Whipped cream'],
      steps: [
        'Add espresso, milk, chocolate syrup to blender',
        'Add ice cubes',
        'Blend until smooth',
        'Pour into glass',
        'Top with whipped cream and chocolate drizzle'
      ],
      recommendedBlend: 'Dark Velvet',
      trending: true,
    },
    {
      id: 8,
      name: 'Honey Lavender Latte',
      category: 'seasonal',
      prepTime: '7 min',
      difficulty: 'Medium',
      image: 'https://images.pexels.com/photos/851555/pexels-photo-851555.jpeg',
      ingredients: ['2 shots espresso', '8 oz steamed milk', '1 tbsp honey', '1/2 tsp lavender syrup'],
      steps: [
        'Mix honey and lavender in cup',
        'Pull espresso shots over mixture',
        'Steam milk to 150°F',
        'Pour milk over espresso',
        'Optional: garnish with lavender buds'
      ],
      recommendedBlend: 'Ethiopian Dawn',
      trending: false,
    },
  ];

  const filteredRecipes = activeTab === 'all'
    ? recipes
    : activeTab === 'trending'
    ? recipes.filter(r => r.trending)
    : recipes.filter(r => r.category === activeTab);

  const toggleFavorite = (id: number) => {
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(fav => fav !== id) : [...prev, id]
    );
  };

  return (
    <div className={`min-h-screen pt-20 ${darkMode ? 'bg-gray-900' : 'bg-cream'}`}>
      <div className="relative h-80 bg-cover bg-center" style={{
        backgroundImage: 'url(https://images.pexels.com/photos/685527/pexels-photo-685527.jpeg)',
      }}>
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/50"></div>
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Coffee Recipes
          </h1>
          <p className="text-xl text-cream">
            Brew. Sip. Repeat — Recipes for Every Mood
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {[
            { label: 'All', value: 'all' },
            { label: 'Hot', value: 'hot' },
            { label: 'Cold', value: 'cold' },
            { label: 'Seasonal', value: 'seasonal' },
            { label: 'Trending', value: 'trending' },
          ].map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={`px-6 py-3 rounded-full font-semibold transition-all transform hover:scale-105 ${
                activeTab === tab.value
                  ? 'bg-gold text-white shadow-lg'
                  : darkMode
                  ? 'bg-gray-800 text-cream hover:bg-gray-700'
                  : 'bg-white text-mocha hover:bg-cream'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRecipes.map((recipe) => (
            <div
              key={recipe.id}
              className={`group rounded-2xl overflow-hidden shadow-xl transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 ${
                darkMode ? 'bg-gray-800' : 'bg-white'
              }`}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={recipe.image}
                  alt={recipe.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                <button
                  onClick={() => toggleFavorite(recipe.id)}
                  className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      favorites.includes(recipe.id)
                        ? 'fill-red-500 text-red-500'
                        : 'text-gray-600'
                    }`}
                  />
                </button>

                {recipe.trending && (
                  <div className="absolute top-4 left-4 bg-gold text-white px-3 py-1 rounded-full text-xs font-semibold">
                    Trending
                  </div>
                )}

                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white font-bold text-xl mb-2">{recipe.name}</h3>
                  <div className="flex items-center gap-4 text-cream text-sm">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {recipe.prepTime}
                    </span>
                    <span className="flex items-center gap-1">
                      <Gauge className="w-4 h-4" />
                      {recipe.difficulty}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="mb-4">
                  <h4 className={`text-sm font-semibold mb-2 ${darkMode ? 'text-gray-400' : 'text-mocha'}`}>
                    INGREDIENTS
                  </h4>
                  <ul className="space-y-1">
                    {recipe.ingredients.map((ingredient, idx) => (
                      <li
                        key={idx}
                        className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}
                      >
                        • {ingredient}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-4">
                  <h4 className={`text-sm font-semibold mb-2 ${darkMode ? 'text-gray-400' : 'text-mocha'}`}>
                    INSTRUCTIONS
                  </h4>
                  <ol className="space-y-1">
                    {recipe.steps.map((step, idx) => (
                      <li
                        key={idx}
                        className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}
                      >
                        {idx + 1}. {step}
                      </li>
                    ))}
                  </ol>
                </div>

                <div className={`pt-4 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-semibold ${darkMode ? 'text-gray-400' : 'text-mocha'}`}>
                      RECOMMENDED BLEND
                    </span>
                    <span className={`text-sm font-medium ${darkMode ? 'text-gold' : 'text-mocha'}`}>
                      {recipe.recommendedBlend}
                    </span>
                  </div>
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
            Share Your Brew
          </h2>
          <p className="text-cream/90 text-lg mb-8">
            Tag us @brewhaven on Instagram to be featured in our community gallery
          </p>
          <button className="px-8 py-4 bg-gold hover:bg-gold/90 text-white font-semibold rounded-full transition-all transform hover:scale-105">
            Follow on Instagram
          </button>
        </div>
      </section>
    </div>
  );
}
