/**
 * Pronunciation Utility Functions
 * 
 * These functions provide demo/placeholder implementations for:
 * - Accuracy calculation between spoken and reference text
 * - Phonetic transcription generation
 * - Practice history management
 * 
 * TODO: For production use, replace these with actual implementations:
 * - calculateAccuracy() → Use a pronunciation scoring API (e.g., SpeechAce, ELSA, or custom ML model)
 * - generatePhonetic() → Use a phoneme/IPA library (e.g., CMU Pronouncing Dictionary, eSpeak, or API)
 */

export interface PracticeAttempt {
  id: string;
  text: string;
  accuracy: number;
  mistakes: number;
  timestamp: Date;
  corrections: WordCorrection[];
}

export interface WordCorrection {
  original: string;
  phonetic: string;
  isCorrect: boolean;
}

/**
 * Calculate accuracy between spoken text and reference text
 * 
 * DEMO IMPLEMENTATION: Uses simple string comparison
 * 
 * TODO: Replace with actual pronunciation scoring:
 * - Use acoustic model comparison
 * - Compare phoneme sequences
 * - Consider prosody, stress patterns, intonation
 * - Integrate with speech assessment API
 * 
 * @param spokenText - The text recognized from speech
 * @param referenceText - The expected/target text
 * @returns Accuracy percentage (0-100)
 */
export function calculateAccuracy(spokenText: string, referenceText: string): number {
  if (!spokenText || !referenceText) return 0;

  const spokenWords = spokenText.toLowerCase().trim().split(/\s+/);
  const referenceWords = referenceText.toLowerCase().trim().split(/\s+/);

  if (referenceWords.length === 0) return 0;

  let correctWords = 0;
  
  // Simple word-by-word comparison
  // In production, use phonetic similarity, edit distance with phonemes, etc.
  for (let i = 0; i < Math.min(spokenWords.length, referenceWords.length); i++) {
    const spoken = spokenWords[i].replace(/[^a-z]/g, '');
    const reference = referenceWords[i].replace(/[^a-z]/g, '');
    
    // Calculate similarity using Levenshtein-inspired approach
    const similarity = calculateWordSimilarity(spoken, reference);
    if (similarity > 0.7) {
      correctWords += similarity;
    }
  }

  // Account for word count mismatch
  const lengthPenalty = Math.abs(spokenWords.length - referenceWords.length) * 0.1;
  const accuracy = (correctWords / referenceWords.length) * 100 - lengthPenalty * 10;

  return Math.max(0, Math.min(100, Math.round(accuracy)));
}

/**
 * Calculate similarity between two words (0-1)
 */
function calculateWordSimilarity(word1: string, word2: string): number {
  if (word1 === word2) return 1;
  if (!word1 || !word2) return 0;

  const longer = word1.length > word2.length ? word1 : word2;
  const shorter = word1.length > word2.length ? word2 : word1;

  const longerLength = longer.length;
  if (longerLength === 0) return 1;

  const editDistance = levenshteinDistance(longer, shorter);
  return (longerLength - editDistance) / longerLength;
}

/**
 * Levenshtein distance calculation
 */
function levenshteinDistance(str1: string, str2: string): number {
  const matrix: number[][] = [];

  for (let i = 0; i <= str2.length; i++) {
    matrix[i] = [i];
  }

  for (let j = 0; j <= str1.length; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= str2.length; i++) {
    for (let j = 1; j <= str1.length; j++) {
      if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        );
      }
    }
  }

  return matrix[str2.length][str1.length];
}

/**
 * Generate phonetic transcription for a word
 * 
 * DEMO IMPLEMENTATION: Uses simple rule-based approximation
 * 
 * TODO: Replace with actual phonetic transcription:
 * - Use CMU Pronouncing Dictionary for English
 * - Integrate IPA transcription API
 * - Use text-to-speech synthesis for phoneme extraction
 * - Consider regional accent variations
 * 
 * @param word - The word to transcribe
 * @returns Phonetic approximation string
 */
export function generatePhonetic(word: string): string {
  if (!word) return '';

  const lowerWord = word.toLowerCase().trim();
  
  // Common pronunciation patterns (simplified demo)
  const phoneticRules: Record<string, string> = {
    // Vowel patterns
    'ea': 'ee',
    'oo': 'oo',
    'ou': 'ow',
    'ai': 'ay',
    'ei': 'ay',
    'igh': 'eye',
    'tion': 'shun',
    'sion': 'zhun',
    'ture': 'cher',
    'sure': 'zhur',
    'ous': 'us',
    'ious': 'ee-us',
    'able': 'uh-bul',
    'ible': 'uh-bul',
    'ment': 'ment',
    'ness': 'nis',
    'ing': 'ing',
    'ed': 'd',
    'ph': 'f',
    'gh': '',
    'kn': 'n',
    'wr': 'r',
    'mb': 'm',
    'th': 'th',
    'ch': 'ch',
    'sh': 'sh',
    'wh': 'w',
  };

  let phonetic = lowerWord;

  // Apply rules in order of specificity
  Object.entries(phoneticRules)
    .sort((a, b) => b[0].length - a[0].length)
    .forEach(([pattern, replacement]) => {
      phonetic = phonetic.replace(new RegExp(pattern, 'g'), replacement);
    });

  // Add hyphens for syllables (very simplified)
  phonetic = phonetic
    .replace(/([aeiou])([^aeiou]{2,})([aeiou])/g, '$1-$2$3')
    .replace(/([^aeiou]{3,})/g, (match) => {
      if (match.length > 3) {
        return match.slice(0, 2) + '-' + match.slice(2);
      }
      return match;
    });

  return phonetic;
}

/**
 * Analyze words and generate corrections
 */
export function analyzeWords(spokenText: string, referenceText: string): WordCorrection[] {
  const spokenWords = spokenText.toLowerCase().trim().split(/\s+/);
  const referenceWords = referenceText.toLowerCase().trim().split(/\s+/);

  return referenceWords.map((word, index) => {
    const spokenWord = spokenWords[index] || '';
    const similarity = calculateWordSimilarity(spokenWord.replace(/[^a-z]/g, ''), word.replace(/[^a-z]/g, ''));
    
    return {
      original: word,
      phonetic: generatePhonetic(word),
      isCorrect: similarity > 0.8,
    };
  });
}

// Practice History Storage Keys
const HISTORY_KEY = 'pronunciation_history';
const STATS_KEY = 'pronunciation_stats';

/**
 * Save a practice attempt to localStorage
 */
export function saveAttempt(attempt: Omit<PracticeAttempt, 'id'>): PracticeAttempt {
  const history = getHistory();
  
  const newAttempt: PracticeAttempt = {
    ...attempt,
    id: `attempt_${Date.now()}`,
  };

  history.unshift(newAttempt);
  
  // Keep only last 50 attempts
  const trimmedHistory = history.slice(0, 50);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(trimmedHistory));

  // Update stats
  updateStats(newAttempt);

  return newAttempt;
}

/**
 * Get practice history from localStorage
 */
export function getHistory(): PracticeAttempt[] {
  try {
    const stored = localStorage.getItem(HISTORY_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return parsed.map((item: PracticeAttempt) => ({
        ...item,
        timestamp: new Date(item.timestamp),
      }));
    }
  } catch (e) {
    console.error('Error loading history:', e);
  }
  return [];
}

interface PracticeStats {
  totalAttempts: number;
  highestAccuracy: number;
  todayScore: number;
  todayAttempts: number;
  accuracyHistory: number[];
}

/**
 * Update practice statistics
 */
function updateStats(attempt: PracticeAttempt): void {
  const stats = getStats();
  
  stats.totalAttempts++;
  stats.highestAccuracy = Math.max(stats.highestAccuracy, attempt.accuracy);
  stats.accuracyHistory.push(attempt.accuracy);
  
  // Keep only last 20 for chart
  if (stats.accuracyHistory.length > 20) {
    stats.accuracyHistory = stats.accuracyHistory.slice(-20);
  }

  // Calculate today's score
  const today = new Date().toDateString();
  const todayAttempts = getHistory().filter(
    a => new Date(a.timestamp).toDateString() === today
  );
  
  stats.todayAttempts = todayAttempts.length;
  stats.todayScore = todayAttempts.length > 0
    ? Math.round(todayAttempts.reduce((sum, a) => sum + a.accuracy, 0) / todayAttempts.length)
    : 0;

  localStorage.setItem(STATS_KEY, JSON.stringify(stats));
}

/**
 * Get practice statistics
 */
export function getStats(): PracticeStats {
  try {
    const stored = localStorage.getItem(STATS_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error('Error loading stats:', e);
  }
  
  return {
    totalAttempts: 0,
    highestAccuracy: 0,
    todayScore: 0,
    todayAttempts: 0,
    accuracyHistory: [],
  };
}

/**
 * Sample reference texts for practice
 */
export const sampleTexts = [
  "The quick brown fox jumps over the lazy dog",
  "She sells seashells by the seashore",
  "How much wood would a woodchuck chuck",
  "Peter Piper picked a peck of pickled peppers",
  "The development of technology has revolutionized communication",
  "Photography captures moments in time forever",
  "Entrepreneurship requires dedication and perseverance",
  "The beautiful butterfly flew through the garden",
  "Scientists discovered a new species of marine life",
  "Environmental conservation is crucial for our future",
];
