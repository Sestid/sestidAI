export interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant' | 'system';
  timestamp: Date;
  model?: string;
}

export interface ModelConfig {
  id: string;
  name: string;
  provider: string;
  apiUrl: string;
  description: string;
  maxTokens: number;
  isLocal: boolean;
  isFree: boolean;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
  modelId: string;
}

export interface AppSettings {
  theme: 'cyber' | 'matrix' | 'neon';
  language: 'zh-CN' | 'en-US';
  apiKeys: Record<string, string>;
  defaultModel: string;
  autoSave: boolean;
}