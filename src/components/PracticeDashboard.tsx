import { useState, useCallback, useEffect, useRef } from 'react';
import { LogOut, Mic } from 'lucide-react';
import { RecordingSection, RecordingSectionRef } from './RecordingSection';
import { TextFeedbackSection } from './TextFeedbackSection';
import { CorrectionSection } from './CorrectionSection';
import { AccuracyChart } from './AccuracyChart';
import { StatsSection } from './StatsSection';
import { HistorySection } from './HistorySection';
import {
  calculateAccuracy,
  generatePhonetic,
  analyzeWords,
  saveAttempt,
  getHistory,
  getStats,
  sampleTexts,
  WordCorrection,
  PracticeAttempt,
} from '@/utils/pronunciationUtils';
import { toast } from '@/hooks/use-toast';

interface PracticeDashboardProps {
  onLogout: () => void;
}

export function PracticeDashboard({ onLogout }: PracticeDashboardProps) {
  const [transcript, setTranscript] = useState('');
  const [accuracy, setAccuracy] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [phonetic, setPhonetic] = useState('');
  const [corrections, setCorrections] = useState<WordCorrection[]>([]);
  const [history, setHistory] = useState<PracticeAttempt[]>([]);
  const [stats, setStats] = useState(getStats());
  const [referenceText, setReferenceText] = useState(sampleTexts[0]);

  const recordingSectionRef = useRef<RecordingSectionRef>(null);

  // Load history and stats on mount
  useEffect(() => {
    setHistory(getHistory());
    setStats(getStats());
  }, []);

  // Update calculations when transcript changes
  useEffect(() => {
    if (transcript) {
      const acc = calculateAccuracy(transcript, referenceText);
      setAccuracy(acc);
      setMistakes(100 - acc);
      setPhonetic(transcript.split(' ').map(generatePhonetic).join(' '));
      setCorrections(analyzeWords(transcript, referenceText));
    }
  }, [transcript, referenceText]);

  const handleTranscriptChange = useCallback((text: string) => {
    setTranscript(text);
  }, []);

  const handleSave = useCallback(() => {
    if (!transcript) {
      toast({
        title: 'Nothing to save',
        description: 'Please record something first.',
        variant: 'destructive',
      });
      return;
    }

    const attempt = saveAttempt({
      text: transcript,
      accuracy,
      mistakes,
      timestamp: new Date(),
      corrections,
    });

    setHistory(getHistory());
    setStats(getStats());

    toast({
      title: 'Saved!',
      description: `Attempt saved with ${accuracy}% accuracy.`,
    });

    // Reset for next attempt
    setTranscript('');
    setAccuracy(0);
    setMistakes(0);
    setPhonetic('');
    setCorrections([]);

    // Pick a new random reference text
    const newText = sampleTexts[Math.floor(Math.random() * sampleTexts.length)];
    setReferenceText(newText);
  }, [transcript, accuracy, mistakes, corrections]);

  const handleListen = useCallback(() => {
    if (recordingSectionRef.current?.getAudioBlob()) {
      // The RecordingSection handles playback
    }
  }, []);

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <header className="flex items-center justify-between glass-card p-4 animate-fade-in">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Mic className="w-5 h-5 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold gradient-text">
              Practice Your Pronunciation
            </h1>
          </div>
          <button
            onClick={onLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-all"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </header>

        {/* Reference Text */}
        <div className="glass-card p-4 animate-fade-in animation-delay-100">
          <p className="text-sm text-muted-foreground mb-2">Try saying:</p>
          <p className="text-lg text-foreground font-medium">{referenceText}</p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-6 animate-slide-up">
            <RecordingSection
              ref={recordingSectionRef}
              onTranscriptChange={handleTranscriptChange}
              onSave={handleSave}
            />
            <TextFeedbackSection
              transcript={transcript}
              accuracy={accuracy}
              mistakes={mistakes}
              onListen={handleListen}
              canListen={!!recordingSectionRef.current?.getAudioBlob()}
            />
          </div>

          {/* Right Column */}
          <div className="space-y-6 animate-slide-up animation-delay-200">
            <CorrectionSection phonetic={phonetic} corrections={corrections} />
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in animation-delay-300">
          <AccuracyChart accuracyHistory={stats.accuracyHistory} />
          <StatsSection
            todayScore={stats.todayScore}
            highestAccuracy={stats.highestAccuracy}
            totalAttempts={stats.totalAttempts}
          />
        </div>

        {/* History */}
        <div className="animate-fade-in animation-delay-400">
          <HistorySection history={history} />
        </div>
      </div>
    </div>
  );
}
