import React, { useState } from 'react';
import { VolumeIcon } from 'lucide-react';
import { WordEntry } from '../utils/wordUtils';
interface WordCardProps {
  wordData: WordEntry;
}
export const WordCard = ({
  wordData
}: WordCardProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const handlePronounce = () => {
    setIsPlaying(true);
    // Simulate pronunciation with speech synthesis
    const utterance = new SpeechSynthesisUtterance(wordData.word);
    utterance.rate = 0.9;
    utterance.onend = () => {
      setIsPlaying(false);
    };
    speechSynthesis.speak(utterance);
  };
  return <div className="w-full max-w-2xl mx-auto overflow-hidden transition-all duration-300 transform hover:scale-[1.01]">
      <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-6 md:p-8 rounded-t-xl shadow-lg">
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-xs font-medium text-indigo-100 uppercase tracking-wider">
            Word of the Day
          </h2>
          <span className="text-xs text-indigo-100">{wordData.date}</span>
        </div>
        <div className="flex justify-between items-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white">
            {wordData.word}
          </h1>
          <button onClick={handlePronounce} disabled={isPlaying} className={`p-3 rounded-full bg-white bg-opacity-20 text-white hover:bg-opacity-30 transition-all duration-200 ${isPlaying ? 'animate-pulse' : ''}`} aria-label="Pronounce word">
            <VolumeIcon className="h-6 w-6" />
          </button>
        </div>
        <div className="mt-2 text-sm text-indigo-100 font-medium">
          /{wordData.pronunciation}/
        </div>
      </div>
      <div className="bg-white p-6 md:p-8 rounded-b-xl shadow-lg border border-gray-100">
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-indigo-600 uppercase tracking-wider mb-2">
            Definition
          </h3>
          <p className="text-gray-800 text-lg">{wordData.definition}</p>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-indigo-600 uppercase tracking-wider mb-2">
            Example
          </h3>
          <p className="text-gray-600 text-lg italic border-l-4 border-indigo-200 pl-4">
            {wordData.example}
          </p>
        </div>
      </div>
    </div>;
};