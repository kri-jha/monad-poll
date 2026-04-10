import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Clock, ArrowRight } from 'lucide-react';
import { Poll } from '@/hooks/usePolls';

interface PollCardProps {
  poll: Poll;
  index?: number;
  onHide?: (id: number) => void;
}

const PollCard: React.FC<PollCardProps> = ({ poll, index = 0, onHide }) => {
  const timeAgo = (timestamp: number) => {
    const seconds = Math.floor((Date.now() - timestamp) / 1000);
    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  const maxVotes = Math.max(...poll.voteCounts, 1);

  const handleHide = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigation
    e.stopPropagation();
    if (onHide) {
      onHide(poll.pollId);
    }
  };

  return (
    <div
      className="group relative block"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <Link
        to={`/poll/${poll.pollId}`}
        className="block"
      >
        <div className="glass-card p-6 h-full hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 animate-fade-in-up">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className={`px-3 py-1 rounded-full text-xs font-medium ${poll.isActive
              ? 'bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/30'
              : 'bg-muted text-muted-foreground border border-border'
              }`}>
              {poll.isActive ? '● Live' : 'Closed'}
            </div>

            <div className="flex items-center gap-2">
              {onHide && (
                <button
                  onClick={handleHide}
                  className="p-1 hover:bg-secondary rounded-full text-muted-foreground hover:text-red-500 transition-colors"
                  title="Hide Poll"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.94 17.94A10 10 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                    <line x1="1" y1="1" x2="23" y2="23"></line>
                  </svg>
                </button>
              )}
              <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-neon-cyan group-hover:translate-x-1 transition-all duration-300" />
            </div>
          </div>

          {/* Question */}
          <h3 className="text-lg font-semibold text-foreground mb-4 line-clamp-2 group-hover:text-neon-cyan transition-colors duration-300">
            {poll.question}
          </h3>

          {/* Mini Results Preview */}
          <div className="space-y-2 mb-4">
            {poll.options.slice(0, 3).map((option, i) => (
              <div key={i} className="relative">
                <div className="flex justify-between text-xs text-muted-foreground mb-1">
                  <span className="truncate max-w-[70%]">{option}</span>
                  <span>{poll.voteCounts[i]}</span>
                </div>
                <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-neon-purple to-neon-pink rounded-full transition-all duration-700"
                    style={{ width: `${(poll.voteCounts[i] / maxVotes) * 100}%` }}
                  />
                </div>
              </div>
            ))}
            {poll.options.length > 3 && (
              <p className="text-xs text-muted-foreground">+{poll.options.length - 3} more options</p>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-border/50">
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Users className="w-4 h-4" />
              <span>{poll.totalVotes.toLocaleString()} votes</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Clock className="w-3.5 h-3.5" />
              <span>{timeAgo(poll.createdAt)}</span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default PollCard;
