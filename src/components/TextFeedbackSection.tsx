import { Volume2, AlertCircle, CheckCircle } from 'lucide-react';

interface TextFeedbackSectionProps {
  transcript: string;
  accuracy: number;
  mistakes: number;
  onListen: () => void;
  canListen: boolean;
}

export function TextFeedbackSection({
  transcript,
  accuracy,
  mistakes,
  onListen,
  canListen,
}: TextFeedbackSectionProps) {
  return (
    <div className="glass-card p-6 space-y-6">
      <h2 className="text-xl font-semibold text-foreground">Your Speech</h2>

      {/* Transcript Display */}
      <div className="p-4 rounded-xl bg-muted/30 border border-border min-h-[100px]">
        {transcript ? (
          <p className="text-foreground leading-relaxed">{transcript}</p>
        ) : (
          <p className="text-muted-foreground italic">
            Your spoken text will appear here...
          </p>
        )}
      </div>

      {/* Listen Button */}
      <button
        onClick={onListen}
        disabled={!canListen}
        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/20 text-primary border border-primary/50 hover:bg-primary/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Volume2 className="w-4 h-4" />
        Listen to yourself
      </button>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="stat-box error" id="mistakeVal">
          <div className="flex items-center justify-center gap-2 mb-2">
            <AlertCircle className="w-5 h-5 text-destructive" />
            <span className="text-sm text-muted-foreground">Mistakes</span>
          </div>
          <p className="text-3xl font-bold text-destructive">{mistakes}%</p>
        </div>

        <div className="stat-box success" id="accuracyVal">
          <div className="flex items-center justify-center gap-2 mb-2">
            <CheckCircle className="w-5 h-5 text-success" />
            <span className="text-sm text-muted-foreground">Accuracy</span>
          </div>
          <p className="text-3xl font-bold text-success">{accuracy}%</p>
        </div>
      </div>
    </div>
  );
}
