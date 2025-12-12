import { History, CheckCircle, XCircle } from 'lucide-react';
import { PracticeAttempt } from '@/utils/pronunciationUtils';

interface HistorySectionProps {
  history: PracticeAttempt[];
}

export function HistorySection({ history }: HistorySectionProps) {
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(date));
  };

  return (
    <div className="glass-card p-6">
      <h2 className="text-xl font-semibold text-foreground flex items-center gap-2 mb-4">
        <History className="w-5 h-5 text-primary" />
        Practice History
      </h2>

      <div className="overflow-x-auto">
        <div className="max-h-[300px] overflow-y-auto">
          {history.length > 0 ? (
            <table className="w-full">
              <thead className="sticky top-0 bg-card">
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">
                    Text
                  </th>
                  <th className="text-center py-3 px-2 text-sm font-medium text-muted-foreground">
                    Accuracy
                  </th>
                  <th className="text-center py-3 px-2 text-sm font-medium text-muted-foreground">
                    Mistakes
                  </th>
                  <th className="text-right py-3 px-2 text-sm font-medium text-muted-foreground">
                    Date & Time
                  </th>
                </tr>
              </thead>
              <tbody>
                {history.slice(0, 20).map((attempt) => (
                  <tr
                    key={attempt.id}
                    className="border-b border-border/50 hover:bg-muted/20 transition-colors"
                  >
                    <td className="py-3 px-2">
                      <p className="text-foreground text-sm truncate max-w-[200px]">
                        {attempt.text}
                      </p>
                    </td>
                    <td className="py-3 px-2 text-center">
                      <div className="flex items-center justify-center gap-1">
                        {attempt.accuracy >= 70 ? (
                          <CheckCircle className="w-4 h-4 text-success" />
                        ) : (
                          <XCircle className="w-4 h-4 text-destructive" />
                        )}
                        <span
                          className={`text-sm font-medium ${
                            attempt.accuracy >= 70 ? 'text-success' : 'text-destructive'
                          }`}
                        >
                          {attempt.accuracy}%
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-2 text-center">
                      <span className="text-sm text-muted-foreground">
                        {attempt.mistakes}%
                      </span>
                    </td>
                    <td className="py-3 px-2 text-right">
                      <span className="text-xs text-muted-foreground">
                        {formatDate(attempt.timestamp)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground">
                No practice history yet. Start recording!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
