import { Trophy, Target, Hash, TrendingUp } from 'lucide-react';

interface StatsSectionProps {
  todayScore: number;
  highestAccuracy: number;
  totalAttempts: number;
}

export function StatsSection({ todayScore, highestAccuracy, totalAttempts }: StatsSectionProps) {
  const stats = [
    {
      icon: Target,
      label: "Today's Score",
      value: `${todayScore}%`,
      color: 'text-primary',
      bgColor: 'from-primary/20 to-primary/5',
    },
    {
      icon: Trophy,
      label: 'Highest Accuracy',
      value: `${highestAccuracy}%`,
      color: 'text-warning',
      bgColor: 'from-warning/20 to-warning/5',
    },
    {
      icon: Hash,
      label: 'Total Attempts',
      value: totalAttempts.toString(),
      color: 'text-secondary',
      bgColor: 'from-secondary/20 to-secondary/5',
    },
  ];

  return (
    <div className="glass-card p-6">
      <h2 className="text-xl font-semibold text-foreground flex items-center gap-2 mb-4">
        <TrendingUp className="w-5 h-5 text-primary" />
        Result Summary
      </h2>

      <div className="grid grid-cols-3 gap-4">
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className={`summary-card bg-gradient-to-br ${stat.bgColor} animate-fade-in`}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <stat.icon className={`w-6 h-6 ${stat.color} mb-2`} />
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
            
            {/* Progress bar for scores */}
            {stat.label !== 'Total Attempts' && (
              <div className="w-full bg-muted/30 rounded-full h-1.5 mt-2">
                <div
                  className={`h-1.5 rounded-full ${
                    stat.label === "Today's Score" ? 'bg-primary' : 'bg-warning'
                  }`}
                  style={{ width: `${parseInt(stat.value)}%` }}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
