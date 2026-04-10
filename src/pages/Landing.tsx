import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Users, Clock, ArrowRight, Sparkles, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import ParticleBackground from '@/components/ParticleBackground';
import StatsCard from '@/components/StatsCard';
import { usePolls } from '@/hooks/usePolls';
import { useEffect } from 'react';

import { PerformanceHUD } from '@/components/PerformanceHUD';
import { useTranslation } from 'react-i18next';

const Landing: React.FC = () => {
  const { t } = useTranslation();
  const { userId, signIn } = useAuth();
  const { polls, fetchPolls } = usePolls();

  useEffect(() => {
    fetchPolls();
  }, []);

  const features = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Lightning Fast',
      description: 'Votes recorded instantly with real-time updates',
      color: 'from-neon-purple to-neon-pink',
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Instant Results',
      description: 'See global polling data update live as it happens',
      color: 'from-neon-cyan to-neon-blue',
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Community Driven',
      description: 'Create your own polls and engage with the world',
      color: 'from-neon-pink to-neon-purple',
    },
  ];

  return (
    <div className="min-h-screen relative">
      <ParticleBackground />

      {/* Sci-Fi HUD Overlay */}
      <div className="fixed top-24 right-0 z-40 hidden lg:block animate-fade-in-left">
        <PerformanceHUD />
      </div>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center space-y-8">
            {/* Badge */}
            <div className="flex flex-col items-center gap-4 animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border/50 text-sm font-medium text-muted-foreground">
                <Sparkles className="w-4 h-4 text-neon-cyan" />
                <span>Next Gen Polling</span>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon-purple/10 border border-neon-purple/30 text-xs font-medium text-neon-purple">
                <span>Powered by Monad Testnet</span>
              </div>
            </div>

            {/* Headline */}
            <h1 className="text-5xl md:text-7xl font-bold leading-tight animate-fade-in-up" style={{ animationDelay: '100ms' }}>
              <span className="gradient-text">{t('home.heroTitle')}</span>
              <br />
              <span className="text-foreground">{t('home.heroHighlight')}</span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              {t('home.heroSubtitle')}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
              {!userId ? (
                <Button
                  variant="gradient"
                  size="xl"
                  onClick={() => signIn()}
                  className="w-full sm:w-auto"
                >
                  {t('app.connectWallet')}
                  <Zap className="w-5 h-5 ml-1" />
                </Button>
              ) : (
                <Link to="/create" className="w-full sm:w-auto">
                  <Button variant="gradient" size="xl" className="w-full">
                    {t('app.createPoll')}
                    <ArrowRight className="w-5 h-5 ml-1" />
                  </Button>
                </Link>
              )}
              <Link to="/polls" className="w-full sm:w-auto">
                <Button variant="glass" size="xl" className="w-full">
                  {t('home.startVoting')}
                  <BarChart3 className="w-5 h-5 ml-1" />
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-12 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
              <div className="flex justify-center w-full">
                <StatsCard />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why <span className="gradient-text">BlitzPoll</span>?
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Simple, fast, and reliable polling for everyone.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <div
                key={i}
                className="glass-card p-8 text-center group hover:border-primary/50 transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${i * 100 + 500}ms` }}
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Poll CTA */}
      <section className="relative py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="glass-card p-8 md:p-12 text-center relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-neon-purple/10 via-transparent to-neon-cyan/10" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neon-cyan/10 border border-neon-cyan/30 text-sm font-medium text-neon-cyan mb-6">
                <div className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse" />
                Live Demo Available
              </div>

              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Try the Demo Poll
              </h2>
              <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
                Experience real-time voting. Vote on "Which feature makes polling exciting?" and see results update instantly.
              </p>

              <Link to="/poll/1">
                <Button variant="neon" size="lg">
                  Vote Now
                  <ArrowRight className="w-5 h-5 ml-1" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Polls */}
      <section className="relative py-20 px-4 bg-secondary/20">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Featured <span className="gradient-text">Polls</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {polls.slice(0, 3).map((poll) => (
              <Link to={`/poll/${poll.pollId}`} key={poll.pollId} className="glass-card p-6 hover:border-primary/50 transition-all duration-300">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-sm text-muted-foreground ml-auto bg-secondary px-2 py-1 rounded">
                    {poll.totalVotes} votes
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-4 text-foreground line-clamp-2">{poll.question}</h3>
                <div className="space-y-2">
                  {poll.options.slice(0, 3).map((opt, i) => (
                    <div key={i} className="bg-secondary/50 rounded-lg p-2 text-sm text-muted-foreground">
                      {opt}
                    </div>
                  ))}
                  {poll.options.length > 3 && (
                    <div className="text-xs text-center text-muted-foreground pt-1">
                      + {poll.options.length - 3} more options
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>

          {polls.length === 0 && (
            <div className="text-center text-muted-foreground">
              No polls created yet. Be the first!
            </div>
          )}

          <div className="text-center mt-12">
            <Link to="/polls">
              <Button variant="outline" size="lg">
                View All Polls
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-8 px-4 border-t border-border/50">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-purple to-neon-pink flex items-center justify-center">
                <Zap className="w-4 h-4 text-foreground" />
              </div>
              <span className="font-semibold gradient-text">BlitzPoll</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Built with ⚡ for fast, reliable polling
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
