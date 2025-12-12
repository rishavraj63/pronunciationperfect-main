import { Sparkles, ArrowRight } from 'lucide-react';
import { WordCorrection } from '@/utils/pronunciationUtils';

interface CorrectionSectionProps {
  phonetic: string;
  corrections: WordCorrection[];
}

export function CorrectionSection({ phonetic, corrections }: CorrectionSectionProps) {
  return (
    <div className="space-y-6">
      {/* Corrected Pronunciation */}
      <div className="glass-card p-6">
        <h2 className="text-xl font-semibold text-foreground flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-primary" />
          Corrected Pronunciation
        </h2>

        <div className="p-4 rounded-xl bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/30">
          {phonetic ? (
            <p className="text-lg text-foreground font-mono tracking-wide">
              {phonetic}
            </p>
          ) : (
            <p className="text-muted-foreground italic">
              Phonetic transcription will appear here...
            </p>
          )}
        </div>
      </div>

      {/* Word-Level Corrections */}
      <div className="glass-card p-6">
        <h2 className="text-xl font-semibold text-foreground mb-4">
          Word-Level Correction
        </h2>

        <div className="grid gap-3 max-h-[300px] overflow-y-auto pr-2">
          {corrections.length > 0 ? (
            corrections.map((word, index) => (
              <div
                key={index}
                className={`word-card ${word.isCorrect ? 'correct' : 'error'}`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`font-medium ${
                      word.isCorrect ? 'text-success' : 'text-destructive'
                    }`}
                  >
                    {word.original}
                  </span>
                  <ArrowRight className="w-4 h-4 text-muted-foreground" />
                  <span className="text-primary font-mono">{word.phonetic}</span>
                </div>
                <span
                  className={`text-xs px-2 py-1 rounded ${
                    word.isCorrect
                      ? 'bg-success/20 text-success'
                      : 'bg-destructive/20 text-destructive'
                  }`}
                >
                  {word.isCorrect ? 'Correct' : 'Needs work'}
                </span>
              </div>
            ))
          ) : (
            <p className="text-muted-foreground text-center py-4">
              Record something to see word corrections...
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
