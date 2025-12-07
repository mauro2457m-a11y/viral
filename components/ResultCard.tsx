import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Copy, Check, RotateCcw } from 'lucide-react';
import { GeneratedResult } from '../types';

interface ResultCardProps {
  result: GeneratedResult | null;
  onRegenerate: () => void;
}

export const ResultCard: React.FC<ResultCardProps> = ({ result, onRegenerate }) => {
  const [copied, setCopied] = React.useState(false);

  if (!result) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(result.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-slate-800 rounded-2xl shadow-xl border border-slate-700 overflow-hidden flex flex-col h-full animate-fade-in-up">
      {/* Header */}
      <div className="bg-slate-900/50 p-4 border-b border-slate-700 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <span className="text-brand-400 font-semibold uppercase tracking-wider text-xs">
            Resultado: {result.type}
          </span>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={onRegenerate}
            className="p-2 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-white transition-colors"
            title="Regerar"
          >
            <RotateCcw size={18} />
          </button>
          <button
            onClick={handleCopy}
            className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              copied 
                ? 'bg-green-500/20 text-green-400' 
                : 'bg-brand-500/20 text-brand-400 hover:bg-brand-500/30'
            }`}
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            <span>{copied ? 'Copiado' : 'Copiar'}</span>
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-6 overflow-y-auto max-h-[600px] prose prose-invert prose-p:text-slate-300 prose-headings:text-slate-100 prose-strong:text-brand-300">
        <ReactMarkdown>{result.content}</ReactMarkdown>
      </div>
    </div>
  );
};