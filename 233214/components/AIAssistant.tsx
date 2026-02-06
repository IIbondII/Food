
import React, { useState } from 'react';
import { getMealRecommendations } from '../services/geminiService';

export const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setResponse(null);
    try {
      const result = await getMealRecommendations(query);
      setResponse(result || "I couldn't find a specific recommendation. How about a Dragon Roll?");
    } catch (err) {
      setResponse("Sorry, I'm having trouble thinking of a dish right now.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 left-8 z-50">
      {isOpen ? (
        <div className="bg-white dark:bg-surface-dark w-80 rounded-3xl shadow-2xl border border-gray-100 dark:border-white/10 overflow-hidden animate-fade-in-up">
          <div className="bg-primary p-6 text-white flex justify-between items-center">
            <div>
              <h4 className="font-bold">Meal Assistant</h4>
              <p className="text-xs opacity-80">Powered by Gemini AI</p>
            </div>
            <button onClick={() => setIsOpen(false)}>
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>
          <div className="p-6">
            {response ? (
              <div className="mb-4">
                <p className="text-sm italic text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-black/20 p-4 rounded-2xl leading-relaxed">
                  "{response}"
                </p>
                <button 
                  onClick={() => { setResponse(null); setQuery(''); }}
                  className="mt-4 text-xs font-bold text-primary uppercase tracking-widest"
                >
                  Ask another
                </button>
              </div>
            ) : (
              <form onSubmit={handleAsk}>
                <p className="text-sm text-gray-500 mb-4 leading-snug">What are you in the mood for? (e.g., "something spicy with seafood")</p>
                <textarea 
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full bg-gray-100 dark:bg-black/20 border-none rounded-2xl p-4 text-sm focus:ring-2 focus:ring-primary mb-4"
                  rows={3}
                  placeholder="Type your craving..."
                />
                <button 
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-primary text-white py-3 rounded-xl font-bold hover:bg-primary-dark transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-sm">auto_awesome</span>
                      Suggest Meal
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-background-dark dark:bg-primary text-white w-14 h-14 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform active:scale-95 group"
        >
          <span className="material-symbols-outlined group-hover:animate-pulse">smart_toy</span>
        </button>
      )}
    </div>
  );
};
