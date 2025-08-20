import React from 'react';
import { WordEntry } from '../utils/wordUtils';
interface HistoryListProps {
  words: WordEntry[];
}
export const HistoryList = ({
  words
}: HistoryListProps) => {
  if (words.length === 0) {
    return <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No words in your history yet.</p>
        <p className="text-gray-400">Check back tomorrow for a new word!</p>
      </div>;
  }
  return <div className="space-y-4">
      {words.map((entry, index) => <div key={`${entry.word}-${entry.date}`} className={`p-5 rounded-lg shadow-sm transition-all duration-200 hover:shadow-md ${index % 2 === 0 ? 'bg-white' : 'bg-indigo-50'}`}>
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-bold text-gray-800">{entry.word}</h3>
            <span className="text-xs text-gray-500">{entry.date}</span>
          </div>
          <div className="text-xs text-indigo-600 mb-2">
            /{entry.pronunciation}/
          </div>
          <p className="text-gray-700 mb-3">{entry.definition}</p>
          <p className="text-gray-600 text-sm italic border-l-2 border-indigo-300 pl-3">
            {entry.example}
          </p>
        </div>)}
    </div>;
};