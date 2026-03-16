import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckIcon, 
  XMarkIcon,
  WifiIcon,
  ComputerDesktopIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline';
import { useChatStore } from '../store/chatStore';
import { ModelConfig } from '../types';

const ModelSelector: React.FC = () => {
  const { models, currentModel, setCurrentModel } = useChatStore();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedModel, setSelectedModel] = useState<ModelConfig | null>(null);

  const handleModelSelect = (model: ModelConfig) => {
    setSelectedModel(model);
  };

  const handleConfirm = () => {
    if (selectedModel) {
      setCurrentModel(selectedModel);
      setIsOpen(false);
      setSelectedModel(null);
    }
  };

  const handleCancel = () => {
    setIsOpen(false);
    setSelectedModel(null);
  };

  const getProviderIcon = (provider: string, isLocal: boolean) => {
    if (isLocal) {
      return <ComputerDesktopIcon className="w-5 h-5" />;
    } else if (provider.includes('Hugging Face')) {
      return <GlobeAltIcon className="w-5 h-5" />;
    } else {
      return <WifiIcon className="w-5 h-5" />;
    }
  };

  const getStatusColor = (model: ModelConfig) => {
    if (model.isLocal) {
      return 'text-cyber-green';
    } else if (model.isFree) {
      return 'text-cyber-blue';
    } else {
      return 'text-cyber-purple';
    }
  };

  return (
    <>
      {/* 触发按钮 */}
      <motion.button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 p-4 bg-gradient-to-r from-cyber-blue to-cyber-purple rounded-full shadow-lg hover:shadow-cyber-blue/25 transition-all duration-300"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        animate={{ 
          boxShadow: [
            '0 0 20px rgba(0, 212, 255, 0.3)',
            '0 0 30px rgba(179, 71, 217, 0.4)',
            '0 0 20px rgba(0, 212, 255, 0.3)'
          ]
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="flex items-center space-x-2">
          {getProviderIcon(currentModel?.provider || '', currentModel?.isLocal || false)}
          <span className="text-white font-medium hidden sm:block">
            {currentModel?.name || '选择模型'}
          </span>
        </div>
      </motion.button>

      {/* 模型选择弹窗 */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-overlay bg-black/60 backdrop-blur-sm"
            onClick={handleCancel}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="modal-content bg-cyber-gray/95 backdrop-blur-xl border border-cyber-blue/30 rounded-xl p-6 overflow-y-auto cyber-glow shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-cyber font-bold text-gradient">
                  选择 AI 模型
                </h2>
                <motion.button
                  onClick={handleCancel}
                  className="p-2 hover:bg-cyber-blue/10 rounded-lg transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <XMarkIcon className="w-6 h-6 text-cyber-blue" />
                </motion.button>
              </div>

              <div className="space-y-4">
                {models.map((model) => (
                  <motion.div
                    key={model.id}
                    className={`p-4 rounded-lg border cursor-pointer transition-all duration-200 ${
                      selectedModel?.id === model.id
                        ? 'border-cyber-blue bg-cyber-blue/10'
                        : currentModel?.id === model.id
                        ? 'border-cyber-green bg-cyber-green/10'
                        : 'border-cyber-blue/20 hover:border-cyber-blue/40 hover:bg-cyber-blue/5'
                    }`}
                    onClick={() => handleModelSelect(model)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3">
                        <div className={`p-2 rounded-lg ${getStatusColor(model)} bg-current/10`}>
                          {getProviderIcon(model.provider, model.isLocal)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2">
                            <h3 className="font-semibold text-cyber-blue">
                              {model.name}
                            </h3>
                            {model.isFree && (
                              <span className="px-2 py-1 text-xs bg-cyber-green/20 text-cyber-green rounded-full">
                                免费
                              </span>
                            )}
                            {model.isLocal && (
                              <span className="px-2 py-1 text-xs bg-cyber-purple/20 text-cyber-purple rounded-full">
                                本地
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-cyber-blue/80 mt-1">
                            {model.provider}
                          </p>
                          <p className="text-sm text-cyber-blue/60 mt-2">
                            {model.description}
                          </p>
                          <div className="flex items-center space-x-4 mt-2 text-xs text-cyber-blue/60">
                            <span>最大令牌: {model.maxTokens.toLocaleString()}</span>
                            <span>•</span>
                            <span>{model.isLocal ? '本地运行' : '云端服务'}</span>
                          </div>
                        </div>
                      </div>
                      {currentModel?.id === model.id && (
                        <div className="p-1 bg-cyber-green/20 rounded-full">
                          <CheckIcon className="w-4 h-4 text-cyber-green" />
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* 底部按钮 */}
              <div className="flex items-center justify-end space-x-4 mt-8 pt-6 border-t border-cyber-blue/20">
                <motion.button
                  onClick={handleCancel}
                  className="px-6 py-2 text-cyber-blue hover:bg-cyber-blue/10 rounded-lg transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  取消
                </motion.button>
                <motion.button
                  onClick={handleConfirm}
                  disabled={!selectedModel}
                  className={`px-6 py-2 rounded-lg transition-all duration-200 ${
                    selectedModel
                      ? 'bg-gradient-to-r from-cyber-blue to-cyber-purple text-white hover:shadow-lg hover:shadow-cyber-blue/25'
                      : 'bg-cyber-blue/20 text-cyber-blue/60 cursor-not-allowed'
                  }`}
                  whileHover={selectedModel ? { scale: 1.05 } : {}}
                  whileTap={selectedModel ? { scale: 0.95 } : {}}
                >
                  确认选择
                </motion.button>
              </div>

              {/* 提示信息 */}
              <div className="mt-6 p-4 bg-cyber-blue/10 border border-cyber-blue/20 rounded-lg">
                <h4 className="text-sm font-medium text-cyber-blue mb-2">使用说明:</h4>
                <ul className="text-xs text-cyber-blue/80 space-y-1">
                  <li>• <strong>本地模型</strong>: 需要安装 Ollama 并下载对应模型</li>
                  <li>• <strong>云端服务</strong>: 可能需要 API 密钥，部分服务免费</li>
                  <li>• <strong>免费标签</strong>: 表示该服务提供免费额度</li>
                </ul>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ModelSelector;