import { Coffee, X, ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface CoffeeQuizProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
}

export default function CoffeeQuiz({ isOpen, onClose, darkMode }: CoffeeQuizProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});

  if (!isOpen) return null;

  const questions = [
    {
      question: 'What time of day do you usually drink coffee?',
      options: ['Morning', 'Afternoon', 'Evening', 'All day'],
    },
    {
      question: 'How do you prefer your coffee?',
      options: ['Black', 'With milk', 'With sugar', 'Fancy drinks'],
    },
    {
      question: 'What flavors appeal to you?',
      options: ['Fruity & Bright', 'Nutty & Sweet', 'Rich & Bold', 'Smooth & Balanced'],
    },
    {
      question: 'Your ideal roast level?',
      options: ['Light', 'Medium', 'Dark', "I'm not sure"],
    },
  ];

  const handleAnswer = (answer: string) => {
    setAnswers({ ...answers, [step]: answer });
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      setTimeout(() => {
        alert('Based on your preferences, we recommend Ethiopian Dawn or Colombian Gold!');
        onClose();
        setStep(0);
        setAnswers({});
      }, 300);
    }
  };

  const getRecommendation = () => {
    const flavor = answers[2];
    if (flavor === 'Fruity & Bright') return 'Ethiopian Dawn';
    if (flavor === 'Rich & Bold') return 'Dark Velvet';
    return 'Colombian Gold';
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
      <div className={`relative rounded-3xl max-w-2xl w-full p-8 md:p-12 shadow-2xl ${
        darkMode ? 'bg-gray-800' : 'bg-white'
      }`}>
        <button
          onClick={onClose}
          className={`absolute top-4 right-4 p-2 rounded-full transition-colors ${
            darkMode ? 'hover:bg-gray-700' : 'hover:bg-cream'
          }`}
        >
          <X className={`w-6 h-6 ${darkMode ? 'text-cream' : 'text-mocha'}`} />
        </button>

        <div className="text-center mb-8">
          <Coffee className="w-16 h-16 text-gold mx-auto mb-4" />
          <h2 className={`text-3xl font-bold mb-2 ${darkMode ? 'text-cream' : 'text-espresso'}`}>
            Find Your Perfect Blend
          </h2>
          <p className={`${darkMode ? 'text-gray-300' : 'text-mocha'}`}>
            Answer a few questions to discover your ideal coffee
          </p>
        </div>

        <div className="mb-8">
          <div className="flex gap-2 mb-6">
            {questions.map((_, idx) => (
              <div
                key={idx}
                className={`h-2 flex-1 rounded-full transition-all ${
                  idx <= step ? 'bg-gold' : darkMode ? 'bg-gray-700' : 'bg-gray-200'
                }`}
              />
            ))}
          </div>

          <h3 className={`text-xl font-bold mb-6 ${darkMode ? 'text-cream' : 'text-espresso'}`}>
            {questions[step].question}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {questions[step].options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(option)}
                className={`p-4 rounded-xl font-semibold transition-all transform hover:scale-105 hover:shadow-lg flex items-center justify-between ${
                  darkMode
                    ? 'bg-gray-700 hover:bg-mocha text-cream'
                    : 'bg-cream hover:bg-caramel/30 text-mocha'
                }`}
              >
                {option}
                <ChevronRight className="w-5 h-5 opacity-50" />
              </button>
            ))}
          </div>
        </div>

        <div className="text-center">
          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Question {step + 1} of {questions.length}
          </p>
        </div>
      </div>
    </div>
  );
}
