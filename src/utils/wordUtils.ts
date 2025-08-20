import { words } from '../data/words';
export interface WordEntry {
  id: number;
  word: string;
  definition: string;
  example: string;
  pronunciation: string;
  date: string;
}
// Get word history from local storage
export const getWordHistory = (): WordEntry[] => {
  const history = localStorage.getItem('wordHistory');
  return history ? JSON.parse(history) : [];
};
// Save word history to local storage
export const saveWordHistory = (history: WordEntry[]): void => {
  localStorage.setItem('wordHistory', JSON.stringify(history));
};
// Add a word to history
export const addWordToHistory = (word: WordEntry): void => {
  const history = getWordHistory();
  // Check if we already have this word in history to avoid duplicates
  const existingWordIndex = history.findIndex(item => item.word === word.word);
  if (existingWordIndex === -1) {
    // Add to beginning of array
    history.unshift(word);
    saveWordHistory(history);
  }
};
// Get today's date in YYYY-MM-DD format
export const getTodayDate = (): string => {
  const date = new Date();
  return date.toISOString().split('T')[0];
};
// Get the word of the day
export const getWordOfTheDay = (): WordEntry => {
  const history = getWordHistory();
  const usedWordIds = new Set(history.map(entry => entry.id));
  // Check if we've shown a word today
  const todayEntry = history.find(entry => entry.date === getTodayDate());
  if (todayEntry) {
    return todayEntry;
  }
  // If we've used all words, reset history
  if (usedWordIds.size >= words.length) {
    const oldestWordId = history[history.length - 1].id;
    const newWord = {
      ...words[(oldestWordId + 1) % words.length],
      date: getTodayDate()
    };
    addWordToHistory(newWord);
    return newWord;
  }
  // Find a word we haven't used yet
  let randomWord;
  do {
    const randomIndex = Math.floor(Math.random() * words.length);
    randomWord = words[randomIndex];
  } while (usedWordIds.has(randomWord.id));
  // Add today's date
  const wordOfTheDay = {
    ...randomWord,
    date: getTodayDate()
  };
  addWordToHistory(wordOfTheDay);
  return wordOfTheDay;
};