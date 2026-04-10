import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import PollCard from '@/components/PollCard';
import ParticleBackground from '@/components/ParticleBackground';
import { usePolls } from '@/hooks/usePolls';

const Polls: React.FC = () => {
  const { polls, isLoading: loading, fetchPolls, hidePoll } = usePolls();

  useEffect(() => {
    fetchPolls();
  }, [fetchPolls]);
  const [searchQuery, setSearchQuery] = React.useState('');

  const filteredPolls = polls.filter(poll =>
    poll.question.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen relative pt-24 pb-12 px-4">
      <ParticleBackground />

      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              Active <span className="gradient-text">Polls</span>
            </h1>
            <p className="text-muted-foreground">
              Vote on polls and watch results update in real-time
            </p>
          </div>
          <Link to="/create">
            <Button variant="gradient" size="lg">
              <Plus className="w-5 h-5 mr-1" />
              Create Poll
            </Button>
          </Link>
        </div>

        {/* Search */}
        <div className="relative mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search polls..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12"
          />
        </div>

        {/* Polls Grid */}
        {filteredPolls.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPolls.map((poll, index) => (
              <PollCard key={poll.pollId} poll={poll} index={index} onHide={hidePoll} />
            ))}
          </div>
        ) : (
          <div className="glass-card p-12 text-center">
            <p className="text-muted-foreground mb-4">
              {searchQuery ? 'No polls found matching your search' : 'No polls yet'}
            </p>
            <Link to="/create">
              <Button variant="neon">Create the first poll</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Polls;
