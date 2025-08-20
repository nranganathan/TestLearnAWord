import React, { useEffect, useState } from 'react';
import { HistoryList } from '../components/HistoryList';
import { getWordHistory, WordEntry } from '../utils/wordUtils';
export const History = () => {
  const [history, setHistory] = useState<WordEntry[]>([]);
  useEffect(() => {
    const wordHistory = getWordHistory();
    setHistory(wordHistory);
  }, []);
  return <div className="py-6 md:py-12">
      <h1 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-2">
        Your Word History
      </h1>
      <p className="text-center text-gray-500 mb-8">
        All the words you've learned so far
      </p>
      <div className="max-w-3xl mx-auto">
        <HistoryList words={history} />
      </div>
    </div>;
};