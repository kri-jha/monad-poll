import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Minus, Zap, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import ParticleBackground from '@/components/ParticleBackground';

import { useAuth } from '@/contexts/AuthContext';
import { useContract } from '@/hooks/useContract';
import { useTranslation } from 'react-i18next';

const CreatePoll: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { userId, signIn } = useAuth();
  const { createPoll, loading } = useContract();

  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState(['', '']);


  const addOption = () => {
    if (options.length < 10) {
      setOptions([...options, '']);
    }
  };

  const removeOption = (index: number) => {
    if (options.length > 2) {
      setOptions(options.filter((_, i) => i !== index));
    }
  };

  const updateOption = (index: number, value: string) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const isValid = question.trim() && options.filter(o => o.trim()).length >= 2;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;

    const validOptions = options.filter(o => o.trim());


    try {
      if (!userId) {
        signIn();
        return;
      }
      const success = await createPoll(question.trim(), validOptions);

      if (success) {
        setTimeout(() => {
          navigate('/polls');
        }, 1500);
      }
    } catch (error) {

    }
  };

  return (
    <div className="min-h-screen relative pt-24 pb-12 px-4">
      <ParticleBackground />

      <div className="container mx-auto max-w-2xl relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            {t('create.title')}
          </h1>
          <p className="text-muted-foreground">
            Launch a new signal and get instant consensus from the network
          </p>
        </div>

        {/* Form */}
        <div className="glass-card p-6 md:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Question */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Question
              </label>
              <Input
                placeholder={t('create.questionPlaceholder')}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                maxLength={200}
              />
              <p className="text-xs text-muted-foreground text-right">
                {question.length}/200
              </p>
            </div>

            {/* Options */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground">
                Options (min 2, max 10)
              </label>

              {options.map((option, index) => (
                <div key={index} className="flex gap-2 animate-fade-in-up" style={{ animationDelay: `${index * 50}ms` }}>
                  <Input
                    placeholder={t('create.optionPlaceholder', { index: index + 1 })}
                    value={option}
                    onChange={(e) => updateOption(index, e.target.value)}
                    maxLength={100}
                  />
                  {options.length > 2 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeOption(index)}
                      className="shrink-0"
                    >
                      <Minus className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              ))}

              {options.length < 10 && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={addOption}
                  className="w-full"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  {t('create.addOption')}
                </Button>
              )}
            </div>



            {/* Warning if not connected */}
            {!userId && (
              <div className="flex items-center gap-3 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <p className="text-sm">{t('app.connectWallet')} required</p>
              </div>
            )}

            {/* Submit */}
            {!userId ? (
              <Button
                type="button"
                variant="gradient"
                size="lg"
                className="w-full"
                onClick={signIn}
              >
                {t('app.connectWallet')}
              </Button>
            ) : (
              <Button
                type="submit"
                variant="gradient"
                size="lg"
                className="w-full"
                disabled={!isValid || loading}
              >
                {loading ? (
                  <>{t('app.loading')}</>
                ) : (
                  <>
                    <Zap className="w-5 h-5 mr-2" />
                    {t('create.submit')}
                  </>
                )}
              </Button>
            )}
          </form>
        </div>

        {/* Info */}
        <p className="text-center text-sm text-muted-foreground mt-6">
          Signals are executed on Monad Testnet with parallel transaction processing
        </p>
      </div>
    </div>
  );
};

export default CreatePoll;
