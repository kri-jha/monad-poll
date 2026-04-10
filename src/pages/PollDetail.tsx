import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Share2, Users, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import VoteOption from '@/components/VoteOption';

import ParticleBackground from '@/components/ParticleBackground';
import { useAuth } from '@/contexts/AuthContext';
import { useContract, PollData } from '@/hooks/useContract';
import { toast } from 'sonner';
import { VoteVisualizer } from '@/components/VoteVisualizer';
import confetti from 'canvas-confetti';
import { PerformanceHUD } from '@/components/PerformanceHUD';

const PollDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { userId, signIn } = useAuth();
  const { getPollById, vote, loading } = useContract();

  const [poll, setPoll] = useState<PollData | null>(null);
  const [hasVoted, setHasVoted] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showVisualizer, setShowVisualizer] = useState(false);

  const [showParallelIndicator, setShowParallelIndicator] = useState(false);

  const triggerCommunityMoment = () => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
      });
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
      });
    }, 250);
  };

  useEffect(() => {
    const loadPoll = async () => {
      if (id) {
        const data = await getPollById(Number(id));
        setPoll(data);
      }
    };
    loadPoll();
  }, [id]); // Removed dependency on getPollById to avoid infinite loop if it's not stable

  const handleVote = async (optionIndex: number) => {
    if (hasVoted || !poll) return;

    if (!userId) {
      signIn();
      return;
    }

    setSelectedOption(optionIndex);



    try {
      const success = await vote(poll.pollId, optionIndex);

      if (success) {
        setHasVoted(true);
        setShowVisualizer(true);

        // Refresh data
        const updatedPoll = await getPollById(poll.pollId);
        if (updatedPoll) {
          setPoll(updatedPoll);
          // Check for community moment (e.g., every 10 votes)
          if (updatedPoll.totalVotes % 10 === 0) {
            triggerCommunityMoment();
            toast.success("🚀 COMMUNITY CONSENSUS REACHED!");
          }
        }
      }
    } catch (error) {

      setSelectedOption(null);
      setShowParallelIndicator(false);
    }
  };

  const handleShare = async () => {
    try {
      await navigator.share({
        title: poll?.question,
        text: `Vote on "${poll?.question}" on BlitzPoll!`,
        url: window.location.href,
      });
    } catch {
      await navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link Copied!",
        description: "Poll link copied to clipboard",
      });
    }
  };

  if (!poll) {
    return (
      <div className="min-h-screen relative pt-24 pb-12 px-4">
        <ParticleBackground />
        <div className="container mx-auto max-w-3xl relative z-10">
          <div className="glass-card p-12 text-center">
            <p className="text-muted-foreground mb-4">Poll not found</p>
            <Link to="/polls">
              <Button variant="neon">Browse Polls</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative pt-24 pb-12 px-4">
      <ParticleBackground />
      <VoteVisualizer show={showVisualizer} onComplete={() => setShowVisualizer(false)} />

      <div className="fixed top-24 right-4 z-40 hidden lg:block">
        <PerformanceHUD />
      </div>

      <div className="container mx-auto max-w-3xl relative z-10">
        {/* Back Link */}
        <Link
          to="/polls"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Polls</span>
        </Link>

        {/* Poll Card */}
        <div className="glass-card p-6 md:p-8 mb-6">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 mb-6">
            <div className={`px-3 py-1.5 rounded-full text-sm font-medium ${poll.isActive
              ? 'bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/30'
              : 'bg-muted text-muted-foreground border border-border'
              }`}>
              {poll.isActive ? '● Live Poll' : 'Closed'}
            </div>
            <Button variant="ghost" size="icon" onClick={handleShare}>
              <Share2 className="w-5 h-5" />
            </Button>
          </div>

          {/* Question */}
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            {poll.question}
          </h1>

          {/* Stats */}
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-8">
            <div className="flex items-center gap-1.5">
              <Users className="w-4 h-4" />
              <span>{poll.totalVotes.toLocaleString()} votes</span>
            </div>
            <span>•</span>
            <span>{poll.options.length} options</span>
          </div>





          {/* Wallet Connection Warning */}
          {!userId && !hasVoted && (
            <div className="mb-6 p-4 rounded-xl bg-secondary/50 border border-border/50">
              <p className="text-sm text-muted-foreground mb-3">
                Sign in to vote on this poll
              </p>
              <Button variant="gradient" size="sm" onClick={signIn}>
                Sign In
              </Button>
            </div>
          )}

          {/* Vote Options */}
          <div className="space-y-4">
            {poll.options.map((option, index) => (
              <VoteOption
                key={index}
                option={option}
                voteCount={poll.voteCounts[index]}
                totalVotes={poll.totalVotes}
                index={index}
                isSelected={selectedOption === index}
                hasVoted={hasVoted}
                isLoading={loading && selectedOption === index}
                onVote={() => handleVote(index)}
              />
            ))}
          </div>

          {/* Already Voted Message */}
          {hasVoted && (
            <div className="mt-6 p-4 rounded-xl bg-neon-cyan/10 border border-neon-cyan/30 text-center animate-fade-in-up">
              <p className="text-neon-cyan font-medium">
                ✓ Your vote has been recorded
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PollDetail;
