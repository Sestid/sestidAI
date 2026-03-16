import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  PaperAirplaneIcon, 
  StopIcon,
  ExclamationTriangleIcon 
} from '@heroicons/react/24/outline';
import { useChatStore } from '../store/chatStore';
import { APIService } from '../services/api';
import MessageList from './MessageList';

const ChatInterface: React.FC = () => {
  const {
    currentSession,
    messages,
    currentModel,
    isLoading,
    setLoading,
    addMessage,
    createNewSession,
    settings
  } = useChatStore();

  const [input, setInput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [input]);

  const handleSend = async () => {
    if (!currentModel) {
      setError('请先选择一个 AI 模型');
      return;
    }

    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setError(null);

    // 如果没有当前会话，创建一个新的
    if (!currentSession) {
      createNewSession();
    }

    // 添加用户消息
    addMessage({
      content: userMessage,
      role: 'user'
    });

    setLoading(true);

    try {
      // 准备历史消息
      const history = messages.slice(-10).map(msg => ({
        role: msg.role,
        content: msg.content
      }));

      // 获取 API 密钥
      const apiKey = settings.apiKeys[currentModel.provider];

      // 发送消息到 AI
      const response = await APIService.sendMessage(
        userMessage,
        currentModel,
        apiKey,
        history
      );

      // 添加 AI 回复
      addMessage({
        content: response,
        role: 'assistant',
        model: currentModel.name
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '发送消息失败';
      setError(errorMessage);
      
      // 添加错误消息
      addMessage({
        content: `抱歉，出现了错误：${errorMessage}`,
        role: 'assistant',
        model: currentModel.name
      });
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleStop = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    setLoading(false);
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden">
      {/* 聊天消息区域 */}
      <div className="flex-1 overflow-hidden relative">
        {currentSession ? (
          <MessageList messages={messages} />
        ) : (
          <div className="h-full flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center space-y-6 max-w-md mx-auto px-6"
            >
              <motion.div
                animate={{ 
                  rotate: [0, 360],
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  rotate: { duration: 10, repeat: Infinity, ease: "linear" },
                  scale: { duration: 2, repeat: Infinity }
                }}
                className="w-20 h-20 mx-auto bg-gradient-to-r from-cyber-blue to-cyber-purple rounded-full flex items-center justify-center"
              >
                <span className="text-2xl">🤖</span>
              </motion.div>
              
              <div>
                <h2 className="text-2xl font-cyber font-bold text-gradient mb-3">
                  欢迎使用 SestidAI
                </h2>
                <p className="text-cyber-blue/80 leading-relaxed">
                  这是一个赛博朋克风格的 AI 聊天助手，支持多种免费开源的大语言模型。
                  开始与 AI 对话，探索无限可能！
                </p>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="space-y-2 text-sm text-cyber-blue/60"
              >
                <p>💡 提示：按 Enter 发送消息，Shift+Enter 换行</p>
                <p>🤖 当前模型：{currentModel?.name || '未选择'}</p>
              </motion.div>
            </motion.div>
          </div>
        )}
      </div>

      {/* 错误提示 */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mx-4 mb-2 p-3 bg-red-500/10 border border-red-500/30 rounded-lg flex items-center space-x-2"
          >
            <ExclamationTriangleIcon className="w-5 h-5 text-red-400 flex-shrink-0" />
            <span className="text-sm text-red-400">{error}</span>
            <button
              onClick={() => setError(null)}
              className="ml-auto text-red-400 hover:text-red-300"
            >
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 输入区域 */}
      <div className="border-t border-cyber-blue/20 bg-cyber-gray/30 backdrop-blur-xl">
        <div className="p-4">
          <div className="relative">
            <div className="flex items-end space-x-4">
              <div className="flex-1 relative">
                <textarea
                  ref={textareaRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={
                    currentModel 
                      ? "输入消息..." 
                      : "请先选择一个 AI 模型..."
                  }
                  disabled={!currentModel || isLoading}
                  className="w-full min-h-[3rem] max-h-32 p-4 pr-12 bg-cyber-dark/50 border border-cyber-blue/30 rounded-xl text-cyber-blue placeholder-cyber-blue/50 resize-none focus:outline-none focus:border-cyber-blue focus:shadow-lg focus:shadow-cyber-blue/20 transition-all duration-200"
                  rows={1}
                />
                
                {/* 发送按钮 */}
                <div className="absolute right-2 bottom-2">
                  {isLoading ? (
                    <motion.button
                      onClick={handleStop}
                      className="p-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <StopIcon className="w-5 h-5" />
                    </motion.button>
                  ) : (
                    <motion.button
                      onClick={handleSend}
                      disabled={!input.trim() || !currentModel}
                      className={`p-2 rounded-lg transition-all duration-200 ${
                        input.trim() && currentModel
                          ? 'bg-gradient-to-r from-cyber-blue to-cyber-purple text-white hover:shadow-lg hover:shadow-cyber-blue/25'
                          : 'bg-cyber-blue/20 text-cyber-blue/40 cursor-not-allowed'
                      }`}
                      whileHover={input.trim() && currentModel ? { scale: 1.05 } : {}}
                      whileTap={input.trim() && currentModel ? { scale: 0.95 } : {}}
                    >
                      <PaperAirplaneIcon className="w-5 h-5" />
                    </motion.button>
                  )}
                </div>
              </div>
            </div>

            {/* 输入提示 */}
            <div className="flex items-center justify-between mt-2 text-xs text-cyber-blue/50">
              <span>
                {isLoading ? '正在生成回复...' : 'Enter 发送 • Shift+Enter 换行'}
              </span>
              <span>{input.length}/2000</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;