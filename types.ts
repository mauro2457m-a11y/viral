export enum ContentType {
  SCRIPT = 'Roteiro de Vídeo',
  CAPTION = 'Legenda',
  HASHTAGS = 'Hashtags',
  THUMBNAIL = 'Conceito de Thumbnail',
  HOOKS = 'Ganchos Virais',
  BLOG_IDEA = 'Ideia de Blog Post',
  TWEET_THREAD = 'Thread do Twitter',
  EMAIL_SUBJECT = 'Assunto de Email'
}

export enum Platform {
  INSTAGRAM = 'Instagram',
  TIKTOK = 'TikTok',
  YOUTUBE = 'YouTube',
  LINKEDIN = 'LinkedIn',
  TWITTER = 'X (Twitter)'
}

export enum Tone {
  FUNNY = 'Engraçado/Humor',
  EDUCATIONAL = 'Educativo',
  INSPIRATIONAL = 'Inspiracional',
  CONTROVERSIAL = 'Polêmico',
  PROFESSIONAL = 'Profissional',
  URGENT = 'Urgente/Notícia'
}

export interface GeneratorParams {
  topic: string;
  niche: string;
  platform: Platform;
  tone: Tone;
  type: ContentType;
  model: string;
}

export interface GeneratedResult {
  content: string;
  type: ContentType;
  timestamp: number;
}