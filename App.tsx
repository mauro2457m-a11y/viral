import React, { useState } from 'react';
import { InputForm } from './components/InputForm';
import { ResultCard } from './components/ResultCard';
import { generateViralContent } from './services/geminiService';
import { GeneratorParams, GeneratedResult, ContentType, Platform, Tone } from './types';
import { Layout } from 'lucide-react';

const App: React.FC = () => {
  const [params, setParams] = useState<GeneratorParams>({
    topic: '',
    niche: '',
    platform: Platform.INSTAGRAM,
    tone: Tone.FUNNY,
    type: ContentType.SCRIPT,
    model: 'gemini-2.5-flash', // Default model
  });

  const [result, setResult] = useState<GeneratedResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!params.topic) return;

    setIsLoading(true);
    setError(null);

    try {
      // Small delay to allow UI to update if clicked rapidly
      await new Promise(resolve => setTimeout(resolve, 100));

      const content = await generateViralContent(params);
      
      setResult({
        content,
        type: params.type,
        timestamp: Date.now(),
      });
    } catch (err: any) {
      setError(err.message || "Ocorreu um erro inesperado.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-brand-500/30">
      
      {/* Background Gradients */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-purple-600/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header */}
        <header className="mb-10 text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="p-3 bg-brand-500 rounded-xl shadow-lg shadow-brand-500/20">
              <Layout className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              ViralMinds
            </h1>
          </div>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Transforme ideias em conteúdo viral em segundos. Roteiros, legendas e hashtags otimizados para o seu nicho.
          </p>
        </header>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Inputs */}
          <div className="lg:col-span-5 space-y-6">
            <InputForm 
              params={params} 
              setParams={setParams} 
              onGenerate={handleGenerate} 
              isLoading={isLoading} 
            />
            
            {/* Quick Tips Box */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 text-sm text-slate-400">
              <h3 className="font-semibold text-slate-200 mb-2 flex items-center">
                <span className="mr-2">💡</span> Dica Pro
              </h3>
              <p>
                Quanto mais específico for o seu tópico, melhor será o resultado. 
                Tente incluir o público-alvo no tópico (ex: "Dicas de React <i>para iniciantes</i>").
              </p>
            </div>
          </div>

          {/* Right Column: Results */}
          <div className="lg:col-span-7">
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl mb-6">
                {error}
              </div>
            )}
            
            {result ? (
              <ResultCard 
                result={result} 
                onRegenerate={handleGenerate} 
              />
            ) : (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-slate-600 bg-slate-900/30 border-2 border-dashed border-slate-800 rounded-2xl p-8 text-center">
                <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-4 opacity-50">
                  <Layout className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Pronto para criar?</h3>
                <p className="max-w-md">
                  Selecione o tipo de conteúdo e preencha os detalhes ao lado para ver a mágica acontecer.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;