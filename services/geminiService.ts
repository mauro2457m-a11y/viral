import { GoogleGenAI } from "@google/genai";
import { GeneratorParams, ContentType } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const buildPrompt = (params: GeneratorParams): string => {
  const { topic, niche, platform, tone, type } = params;

  const baseContext = `Você é um estrategista de conteúdo viral de classe mundial e especialista em copywriting.
  Seu objetivo é criar conteúdo altamente engajador, compartilhável e otimizado para algoritmos.
  
  Contexto:
  - Nicho: ${niche}
  - Plataforma: ${platform}
  - Tom de Voz: ${tone}
  - Tópico Principal: "${topic}"
  
  Responda APENAS em Português do Brasil. Use formatação Markdown clara (negrito, tópicos).
  `;

  switch (type) {
    case ContentType.SCRIPT:
      return `${baseContext}
      Crie um roteiro viral curto e dinâmico (estilo Reels/TikTok/Shorts).
      Estrutura Obrigatória:
      1. Gancho (0-3s): Algo impossível de ignorar (visual ou falado).
      2. Retenção (3-15s): Entregue valor rápido ou crie curiosidade.
      3. Clímax/Valor Principal: O "ouro" do conteúdo.
      4. CTA (Chamada para Ação): Clara e direta.
      
      Inclua sugestões visuais entre parênteses [como esta].`;

    case ContentType.CAPTION:
      return `${baseContext}
      Crie 3 opções de legendas (Captions).
      1. Curta e Impactante (Punchy).
      2. Storytelling (Narrativa engajadora).
      3. Perguntas/Engajamento.
      
      Cada uma deve incluir uma primeira linha forte (quebra de padrão) e uma CTA clara no final.`;

    case ContentType.HASHTAGS:
      return `${baseContext}
      Gere 3 grupos de hashtags estratégicas:
      1. Alto Volume (Amplos).
      2. Nicho Específico (Médio volume).
      3. Cauda Longa (Muito específicos).
      
      Totalize cerca de 30 hashtags. Separe os grupos claramente.`;

    case ContentType.THUMBNAIL:
      return `${baseContext}
      Descreva 3 conceitos visuais de Thumbnail (Capa) que gerem alto CTR (Click-Through Rate).
      Para cada conceito, defina:
      - Imagem Principal: O que aparece na imagem.
      - Texto na Imagem (Copy): Texto curto (max 5 palavras).
      - Emoção/Expressão Facial: Se houver pessoas.
      - Cores/Contraste: Sugestão de paleta.
      
      Foque em curiosidade, benefício claro ou choque.`;

    case ContentType.HOOKS:
      return `${baseContext}
      Gere 10 "Ganchos Virais" (Hooks) em texto para este tópico.
      Eles devem ser frases iniciais que prendem a atenção imediatamente.
      Use gatilhos mentais como: Curiosidade, Medo de Perder (FOMO), Autoridade, Negatividade (ex: "Pare de fazer isso"), ou Facilidade.`;

    case ContentType.BLOG_IDEA:
      return `${baseContext}
      Gere 3 ideias completas para Blog Posts otimizados para SEO.
      Para cada ideia, inclua:
      - Título H1 Chamativo e otimizado para busca.
      - Palavras-chave Foco.
      - Estrutura de Tópicos Sugerida (H2 e H3).
      - Meta Description (aprox. 150 caracteres).
      - Sugestão de Introdução (o gancho do artigo).`;

    case ContentType.TWEET_THREAD:
      return `${baseContext}
      Crie uma Thread viral para o Twitter/X com 5 a 8 tweets.
      Estrutura:
      - Tweet 1: O Gancho (Hook) irresistível que promete valor.
      - Corpo (Tweets intermediários): Desenvolva o conteúdo em passos ou lições (um conceito por tweet).
      - Penúltimo Tweet: Resumo breve ou conclusão impactante.
      - Último Tweet: CTA pedindo Retweet ou Follow.
      Mantenha o tom nativo da plataforma (curto, espaçado, fácil de ler).`;

    case ContentType.EMAIL_SUBJECT:
      return `${baseContext}
      Gere 10 linhas de assunto para E-mail Marketing projetadas para maximizar a Taxa de Abertura (Open Rate).
      Explore diferentes estratégias e identifique-as:
      - Curiosidade / "Gap" de informação.
      - Benefício Direto / Promessa.
      - Urgência / Escassez.
      - Anti-Marketing / Padrão interrompido.
      - Prova Social.
      Seja criativo e evite clichês de spam.`;

    default:
      return `${baseContext} Crie um conteúdo viral sobre o tópico.`;
  }
};

export const generateViralContent = async (params: GeneratorParams): Promise<string> => {
  try {
    const prompt = buildPrompt(params);
    
    // Using flash for speed and quality text generation
    const response = await ai.models.generateContent({
      model: params.model || 'gemini-2.5-flash',
      contents: prompt,
      config: {
        temperature: 0.8, // Slightly creative
        topK: 40,
        topP: 0.95,
      }
    });

    return response.text || "Não foi possível gerar o conteúdo. Tente novamente.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Erro ao conectar com a IA. Verifique sua chave API ou tente novamente.");
  }
};