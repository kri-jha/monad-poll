import React from 'react';
import { Loader2, CheckCircle2, XCircle, Zap } from 'lucide-react';

export type TxStatus = 'idle' | 'pending' | 'success' | 'error';

interface TransactionStatusProps {
  status: TxStatus;
  message?: string;
}

const TransactionStatus: React.FC<TransactionStatusProps> = ({ status, message }) => {
  if (status === 'idle') return null;

  const statusConfig = {
    pending: {
      icon: <Loader2 className="w-5 h-5 animate-spin" />,
      color: 'bg-neon-cyan/10 border-neon-cyan/30 text-neon-cyan',
      defaultMessage: 'Processing transaction...',
    },
    success: {
      icon: <CheckCircle2 className="w-5 h-5" />,
      color: 'bg-green-500/10 border-green-500/30 text-green-400',
      defaultMessage: 'Transaction confirmed!',
    },
    error: {
      icon: <XCircle className="w-5 h-5" />,
      color: 'bg-destructive/10 border-destructive/30 text-destructive',
      defaultMessage: 'Transaction failed',
    },
  };

  const config = statusConfig[status];

  return (
    <div className={`flex items-center gap-3 px-4 py-3 rounded-xl border ${config.color} animate-fade-in-up`}>
      {config.icon}
      <span className="font-medium">{message || config.defaultMessage}</span>
      {status === 'pending' && (
        <div className="ml-auto flex items-center gap-1.5 text-xs opacity-80">
          <Zap className="w-3.5 h-3.5" />
          <span>Monad Parallel</span>
        </div>
      )}
    </div>
  );
};

export default TransactionStatus;
