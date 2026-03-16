import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Message, ChatSession, ModelConfig, AppSettings } from '../types';

interface ChatStore {
  // 当前对话
  currentSession: ChatSession | null;
  sessions: ChatSession[];
  messages: Message[];
  
  // 模型配置
  models: ModelConfig[];
  currentModel: ModelConfig | null;
  
  // 应用设置
  settings: AppSettings;
  
  // UI 状态
  isLoading: boolean;
  sidebarOpen: boolean;
  
  // Actions
  setCurrentSession: (session: ChatSession | null) => void;
  addMessage: (message: Omit<Message, 'id' | 'timestamp'>) => void;
  createNewSession: (title?: string) => void;
  deleteSession: (sessionId: string) => void;
  updateSessionTitle: (sessionId: string, title: string) => void;
  setCurrentModel: (model: ModelConfig) => void;
  setLoading: (loading: boolean) => void;
  toggleSidebar: () => void;
  updateSettings: (settings: Partial<AppSettings>) => void;
}

const defaultModels: ModelConfig[] = [
  {
    id: 'huggingface-mistral',
    name: 'Mistral 7B (免费)',
    provider: 'Hugging Face',
    apiUrl: 'https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.1',
    description: 'Hugging Face 免费推理 API，无需密钥，有每日使用限制',
    maxTokens: 4096,
    isLocal: false,
    isFree: true
  },
  {
    id: 'huggingface-llama2',
    name: 'Llama 2 7B Chat (免费)',
    provider: 'Hugging Face',
    apiUrl: 'https://api-inference.huggingface.co/models/meta-llama/Llama-2-7b-chat-hf',
    description: 'Llama 2 对话模型，Hugging Face 免费提供',
    maxTokens: 4096,
    isLocal: false,
    isFree: true
  },
  {
    id: 'groq-mixtral',
    name: 'Mixtral 8x7B (Groq免费)',
    provider: 'Groq',
    apiUrl: 'https://api.groq.com/openai/v1/chat/completions',
    description: 'Groq 提供的免费 Mixtral 模型，每天免费额度',
    maxTokens: 4096,
    isLocal: false,
    isFree: true
  },
  {
    id: 'deepseek-chat',
    name: 'DeepSeek Chat (免费)',
    provider: 'DeepSeek',
    apiUrl: 'https://api.deepseek.com/v1/chat/completions',
    description: 'DeepSeek 免费 API，注册即可获得大量免费额度',
    maxTokens: 4096,
    isLocal: false,
    isFree: true
  },
  {
    id: 'together-llama2',
    name: 'Llama 2 70B (Together AI免费)',
    provider: 'Together AI',
    apiUrl: 'https://api.together.xyz/v1/chat/completions',
    description: 'Together AI 免费提供的 Llama 2 70B 模型',
    maxTokens: 4096,
    isLocal: false,
    isFree: true
  }
];

const defaultSettings: AppSettings = {
  theme: 'cyber',
  language: 'zh-CN',
  apiKeys: {
    // 这些是公共的免费 API 密钥或无需密钥的服务
    'Hugging Face': '', // Hugging Face 不需要 API 密钥即可使用
    'DeepSeek': 'sk-demo-key', // 这是一个示例密钥，需要替换为真实的
    'Groq': 'gsk_demo_key', // 这是一个示例密钥，需要替换为真实的
    'Together AI': 'together_demo_key' // 这是一个示例密钥，需要替换为真实的
  },
  defaultModel: 'huggingface-mistral', // 默认使用 Hugging Face 的免费模型
  autoSave: true
};

export const useChatStore = create<ChatStore>()(
  persist(
    (set, get) => ({
      currentSession: null,
      sessions: [],
      messages: [],
      models: defaultModels,
      currentModel: defaultModels[0],
      settings: defaultSettings,
      isLoading: false,
      sidebarOpen: true,

      setCurrentSession: (session) => {
        set({ 
          currentSession: session,
          messages: session?.messages || []
        });
      },

      addMessage: (message) => {
        const newMessage: Message = {
          ...message,
          id: Date.now().toString(),
          timestamp: new Date()
        };

        const { currentSession, sessions } = get();
        
        if (currentSession) {
          const updatedMessages = [...currentSession.messages, newMessage];
          const updatedSession = {
            ...currentSession,
            messages: updatedMessages,
            updatedAt: new Date()
          };
          
          const updatedSessions = sessions.map(s => 
            s.id === currentSession.id ? updatedSession : s
          );

          set({ 
            messages: updatedMessages,
            currentSession: updatedSession,
            sessions: updatedSessions
          });
        }
      },

      createNewSession: (title) => {
        const newSession: ChatSession = {
          id: Date.now().toString(),
          title: title || '新对话',
          messages: [],
          createdAt: new Date(),
          updatedAt: new Date(),
          modelId: get().currentModel?.id || defaultModels[0].id
        };

        set(state => ({
          sessions: [newSession, ...state.sessions],
          currentSession: newSession,
          messages: []
        }));
      },

      deleteSession: (sessionId) => {
        const { sessions, currentSession } = get();
        const updatedSessions = sessions.filter(s => s.id !== sessionId);
        
        set({
          sessions: updatedSessions,
          currentSession: currentSession?.id === sessionId ? null : currentSession,
          messages: currentSession?.id === sessionId ? [] : get().messages
        });
      },

      updateSessionTitle: (sessionId, title) => {
        set(state => ({
          sessions: state.sessions.map(s => 
            s.id === sessionId ? { ...s, title, updatedAt: new Date() } : s
          ),
          currentSession: state.currentSession?.id === sessionId 
            ? { ...state.currentSession, title, updatedAt: new Date() }
            : state.currentSession
        }));
      },

      setCurrentModel: (model) => {
        set({ currentModel: model });
      },

      setLoading: (loading) => {
        set({ isLoading: loading });
      },

      toggleSidebar: () => {
        set(state => ({ sidebarOpen: !state.sidebarOpen }));
      },

      updateSettings: (newSettings) => {
        set(state => ({
          settings: { ...state.settings, ...newSettings }
        }));
      }
    }),
    {
      name: 'chat-store',
      version: 1, // 增加版本号，当数据结构变化时可以清理旧数据
      partialize: (state) => ({
        sessions: state.sessions,
        settings: state.settings,
        currentModel: state.currentModel,
        sidebarOpen: state.sidebarOpen
      }),
      // 自定义序列化和反序列化来处理 Date 对象
      serialize: (state) => {
        return JSON.stringify(state);
      },
      deserialize: (str) => {
        try {
          const parsed = JSON.parse(str);
          
          // 将字符串日期转换回 Date 对象
          if (parsed.state?.sessions) {
            parsed.state.sessions = parsed.state.sessions.map((session: any) => {
              try {
                return {
                  ...session,
                  createdAt: new Date(session.createdAt),
                  updatedAt: new Date(session.updatedAt),
                  messages: session.messages.map((message: any) => ({
                    ...message,
                    timestamp: new Date(message.timestamp)
                  }))
                };
              } catch (error) {
                // 如果日期转换失败，使用当前时间
                console.warn('日期转换失败，使用默认值', error);
                const now = new Date();
                return {
                  ...session,
                  createdAt: now,
                  updatedAt: now,
                  messages: session.messages.map((message: any) => ({
                    ...message,
                    timestamp: now
                  }))
                };
              }
            });
          }
          
          return parsed;
        } catch (error) {
          console.error('反序列化失败，返回默认状态', error);
          // 如果反序列化失败，返回默认状态
          return {
            state: {
              sessions: [],
              settings: defaultSettings,
              currentModel: defaultModels[0],
              sidebarOpen: true
            },
            version: 0
          };
        }
      }
    }
  )
);