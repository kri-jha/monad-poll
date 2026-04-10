import React from 'react';
import { Check, Loader2 } from 'lucide-react';

interface VoteOptionProps {
  option: string;
  voteCount: number;
  totalVotes: number;
  index: number;
  isSelected: boolean;
  hasVoted: boolean;
  isLoading: boolean;
  onVote: () => void;
}

const VoteOption: React.FC<VoteOptionProps> = ({
  option,
  voteCount,
  totalVotes,
  index,
  isSelected,
  hasVoted,
  isLoading,
  onVote,
}) => {
  const percentage = totalVotes > 0 ? (voteCount / totalVotes) * 100 : 0;

  const colors = [
    'from-neon-purple to-neon-pink',
    'from-neon-cyan to-neon-blue',
    'from-neon-pink to-neon-purple',
    'from-neon-blue to-neon-cyan',
  ];

  const gradientColor = colors[index % colors.length];

  return (
    <button
      onClick={onVote}
      disabled={hasVoted || isLoading}
      className={`relative w-full p-6 rounded-2xl border transition-all duration-300 text-left overflow-hidden group ${isSelected
          ? 'border-neon-cyan bg-neon-cyan/10 shadow-lg shadow-neon-cyan/20 scale-[1.02]'
          : hasVoted
            ? 'border-border/50 bg-card/30 opacity-75'
            : 'border-border/50 bg-card/30 hover:border-primary/50 hover:bg-card/50 hover:scale-[1.01] active:scale-[0.98]'
        } ${!hasVoted && !isLoading ? 'cursor-pointer' : 'cursor-default'}`}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Background Bar (shown after voting) */}
      {hasVoted && (
        <div
          className={`absolute inset-0 bg-gradient-to-r ${gradientColor} opacity-20 transition-all duration-1000 cubic-bezier(0.4, 0, 0.2, 1)`}
          style={{ width: `${percentage}%` }}
        />
      )}

      {/* Content */}
      <div className="relative z-10 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 flex-1 min-w-0">
          {/* Selection Indicator */}
          <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center shrink-0 transition-all duration-300 ${isSelected
              ? 'border-neon-cyan bg-neon-cyan text-background shadow-[0_0_15px_rgba(6,182,212,0.6)]'
              : hasVoted
                ? 'border-border'
                : 'border-border group-hover:border-primary group-hover:shadow-[0_0_10px_rgba(168,85,247,0.4)]'
            }`}>
            {isSelected && <Check className="w-4 h-4" />}
            {isLoading && isSelected && <Loader2 className="w-4 h-4 animate-spin" />}
            {!isSelected && !isLoading && (
              <span className="text-sm font-medium text-muted-foreground">{index + 1}</span>
            )}
          </div>

          {/* Option Text */}
          <span className={`text-lg font-medium truncate transition-colors duration-300 ${isSelected ? 'text-neon-cyan drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]' : 'text-foreground'
            }`}>
            {option}
          </span>
        </div>

        {/* Vote Count & Percentage */}
        {hasVoted && (
          <div className="flex items-center gap-3 shrink-0 animate-fade-in-up">
            <span className="text-sm text-muted-foreground">
              {voteCount.toLocaleString()} signals
            </span>
            <span className={`text-lg font-bold bg-gradient-to-r ${gradientColor} bg-clip-text text-transparent`}>
              {percentage.toFixed(1)}%
            </span>
          </div>
        )}
      </div>

      {/* Progress Bar (shown after voting) */}
      {hasVoted && (
        <div className="relative z-10 mt-4 h-1.5 bg-secondary/50 rounded-full overflow-hidden">
          <div
            className={`h-full bg-gradient-to-r ${gradientColor} rounded-full transition-all duration-1000 cubic-bezier(0.4, 0, 0.2, 1)`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      )}
    </button>
  );
};

export default VoteOption;
