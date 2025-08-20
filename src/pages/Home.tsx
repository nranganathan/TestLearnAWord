import React, { useEffect, useState } from 'react';
import { WordCard } from '../components/WordCard';
import { getWordOfTheDay, WordEntry } from '../utils/wordUtils';
export const Home = () => {
  const [wordData, setWordData] = useState<WordEntry | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    // Get word of the day
    const word = getWordOfTheDay();
    setWordData(word);
    setLoading(false);
  }, []);
  if (loading) {
    return <div className="flex justify-center items-center h-64">
        <div className="animate-pulse text-indigo-600">
          Loading today's word...
        </div>
      </div>;
  }
  return <div className="py-6 md:py-12 flex flex-col items-center">
      <h1 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-8">
        Expand Your Vocabulary
      </h1>
      {wordData && <WordCard wordData={wordData} />}
      <div className="mt-12 text-center text-gray-500 text-sm max-w-md mx-auto">
        <p>
          Come back tomorrow for a new word to learn and expand your vocabulary!
        </p>
      </div>
    </div>;
};