import React from 'react';
import { ContentType, Platform, Tone, GeneratorParams } from '../types';
import { Sparkles, Target, Zap, Hash, Video, Image, MessageSquare, LayoutTemplate, FileText, List, Mail } from 'lucide-react';

interface InputFormProps {
  params: GeneratorParams;
  setParams: React.Dispatch<React.SetStateAction<GeneratorParams>>;
  onGenerate: () => void;
  isLoading: boolean;
}

export const InputForm: React.FC<InputFormProps> = ({ params, setParams, onGenerate, isLoading }) => {
  
  const handleChange = (field: keyof GeneratorParams, value: string) => {
    setParams(prev => ({ ...prev, [field]: value }));
  };

  const contentTypes = [
    { type: ContentType.SCRIPT, icon: Video, label: 'Roteiro' },
    { type: ContentType.CAPTION, icon: MessageSquare, label: 'Legenda' },
    { type: ContentType.HOOKS, icon: Zap, label: 'Ganchos' },
    { type: ContentType.HASHTAGS, icon: Hash, label: 'Hashtags' },
    { type: ContentType.THUMBNAIL, icon: Image, label: 'Thumbnail' },
    { type: ContentType.BLOG_IDEA, icon: FileText, label: 'Blog Post' },
    { type: ContentType.TWEET_THREAD, icon: List, label: 'Thread' },
    { type: ContentType.EMAIL_SUBJECT, icon: Mail, label: 'Email' },
  ];

  return (
    <div className="space-y-6 bg-slate-800 p-6 rounded-2xl shadow-xl border border-slate-700">
      
      {/* Type Selector - Visual Tabs */}
      <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-4 gap-2">
        {contentTypes.map((item) => (
          <button
            key={item.type}
            onClick={() => handleChange('type', item.type)}
            className={`flex flex-col items-center justify-center p-3 rounded-xl transition-all duration-200 border ${
              params.type === item.type
                ? 'bg-brand-600 text-white border-brand-500 shadow-lg shadow-brand-900/50'
                : 'bg-slate-700/50 text-slate-400 border-transparent hover:bg-slate-700 hover:text-slate-200'
            }`}
          >
            <item.icon size={20} className="mb-1" />
            <span className="text-xs font-medium">{item.label}</span>
          </button>
        ))}
      </div>

      {/* Main Input */}
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Sobre o que vamos postar?
        </label>
        <textarea
          value={params.topic}
          onChange={(e) => handleChange('topic', e.target.value)}
          placeholder="Ex: Dicas para perder peso rápido sem academia..."
          className="w-full h-32 bg-slate-900 border border-slate-700 rounded-xl p-4 text-white placeholder-slate-500 focus:ring-2 focus:ring-brand-500 focus:border-transparent resize-none transition-all"
        />
      </div>

      {/* Filters Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Niche */}
        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Nicho
          </label>
          <div className="relative">
            <Target className="absolute left-3 top-3 text-slate-500" size={16} />
            <input
              type="text"
              value={params.niche}
              onChange={(e) => handleChange('niche', e.target.value)}
              placeholder="Ex: Fitness, Tech, Marketing"
              className="w-full bg-slate-900 border border-slate-700 rounded-lg py-2.5 pl-10 pr-4 text-sm text-white focus:ring-2 focus:ring-brand-500 outline-none"
            />
          </div>
        </div>

        {/* Platform */}
        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Plataforma
          </label>
          <select
            value={params.platform}
            onChange={(e) => handleChange('platform', e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg py-2.5 px-4 text-sm text-white focus:ring-2 focus:ring-brand-500 outline-none appearance-none"
          >
            {Object.values(Platform).map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>

        {/* Tone */}
        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Tom de Voz
          </label>
          <select
            value={params.tone}
            onChange={(e) => handleChange('tone', e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg py-2.5 px-4 text-sm text-white focus:ring-2 focus:ring-brand-500 outline-none appearance-none"
          >
            {Object.values(Tone).map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Action Button */}
      <button
        onClick={onGenerate}
        disabled={isLoading || !params.topic}
        className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center space-x-2 transition-all transform active:scale-95 ${
          isLoading || !params.topic
            ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
            : 'bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white shadow-lg shadow-indigo-500/30'
        }`}
      >
        {isLoading ? (
          <>
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
            <span>Criando mágica...</span>
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            <span>Gerar Conteúdo Viral</span>
          </>
        )}
      </button>
    </div>
  );
};