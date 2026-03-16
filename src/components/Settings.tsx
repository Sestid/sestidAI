import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  XMarkIcon,
  KeyIcon,
  EyeIcon,
  EyeSlashIcon,
  CheckIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';
import { useChatStore } from '../store/chatStore';

interface SettingsProps {
  isOpen: boolean;
  onClose: () => void;
}

const Settings: React.FC<SettingsProps> = ({ isOpen, onClose }) => {
  const { settings, updateSettings, models } = useChatStore();
  const [apiKeys, setApiKeys] = useState(settings.apiKeys);
  const [showPasswords, setShowPasswords] = useState<Record<string, boolean>>({});
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    updateSettings({ apiKeys });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleApiKeyChange = (provider: string, value: string) => {
    setApiKeys(prev => ({
      ...prev,
      [provider]: value
    }));
  };

  const togglePasswordVisibility = (provider: string) => {
    setShowPasswords(prev => ({
      ...prev,
      [provider]: !prev[provider]
    }));
  };

  // 获取需要 API 密钥的模型提供商
  const providersNeedingKeys = Array.from(
    new Set(
      models
        .filter(model => !model.isLocal && !model.isFree)
        .map(model => model.provider)
    )
  );

  // 添加一些可选的 API 提供商
  const allProviders = [
    ...providersNeedingKeys,
    'OpenAI',
    'Anthropic',
    'Google',
    'Cohere',
    'DeepSeek'
  ].filter((provider, index, arr) => arr.indexOf(provider) === index);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="modal-overlay bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="modal-content bg-cyber-gray/95 backdrop-blur-xl border border-cyber-blue/30 rounded-xl p-6 overflow-y-auto cyber-glow shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* 标题栏 */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-cyber font-bold text-gradient flex items-center space-x-2">
                <KeyIcon className="w-6 h-6" />
                <span>API 设置</span>
              </h2>
              <motion.button
                onClick={onClose}
                className="p-2 hover:bg-cyber-blue/10 rounded-lg transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <XMarkIcon className="w-6 h-6 text-cyber-blue" />
              </motion.button>
            </div>

            {/* 说明 */}
            <div className="mb-6 p-4 bg-cyber-blue/10 border border-cyber-blue/20 rounded-lg">
              <div className="flex items-start space-x-3">
                <ExclamationTriangleIcon className="w-5 h-5 text-cyber-blue flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-medium text-cyber-blue mb-1">关于 API 密钥</h3>
                  <p className="text-xs text-cyber-blue/80 leading-relaxed">
                    API 密钥用于访问云端 AI 服务。所有密钥都会安全地存储在你的浏览器本地，不会上传到任何服务器。
                    推荐优先使用本地模型 (Ollama) 或免费的 Hugging Face 服务。
                  </p>
                </div>
              </div>
            </div>

            {/* API 密钥配置 */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-cyber-blue mb-4">API 密钥配置</h3>
              
              {allProviders.map((provider) => (
                <div key={provider} className="space-y-2">
                  <label className="block text-sm font-medium text-cyber-blue">
                    {provider} API Key
                    {!providersNeedingKeys.includes(provider) && (
                      <span className="text-cyber-blue/60 text-xs ml-2">(可选)</span>
                    )}
                  </label>
                  <div className="relative">
                    <input
                      type={showPasswords[provider] ? 'text' : 'password'}
                      value={apiKeys[provider] || ''}
                      onChange={(e) => handleApiKeyChange(provider, e.target.value)}
                      placeholder={`输入你的 ${provider} API 密钥...`}
                      className="w-full p-3 pr-12 bg-cyber-dark/50 border border-cyber-blue/30 rounded-lg text-cyber-blue placeholder-cyber-blue/50 focus:outline-none focus:border-cyber-blue focus:shadow-lg focus:shadow-cyber-blue/20 transition-all duration-200"
                    />
                    <button
                      type="button"
                      onClick={() => togglePasswordVisibility(provider)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 hover:bg-cyber-blue/10 rounded transition-colors"
                    >
                      {showPasswords[provider] ? (
                        <EyeSlashIcon className="w-5 h-5 text-cyber-blue/60" />
                      ) : (
                        <EyeIcon className="w-5 h-5 text-cyber-blue/60" />
                      )}
                    </button>
                  </div>
                  
                  {/* 获取密钥的提示 */}
                  {provider === 'OpenAI' && (
                    <p className="text-xs text-cyber-blue/60">
                      前往 <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer" className="text-cyber-blue hover:underline">OpenAI API Keys</a> 获取你的密钥
                    </p>
                  )}
                  {provider === 'DeepSeek' && (
                    <p className="text-xs text-cyber-blue/60">
                      前往 <a href="https://platform.deepseek.com/api_keys" target="_blank" rel="noopener noreferrer" className="text-cyber-blue hover:underline">DeepSeek API Keys</a> 获取免费密钥
                    </p>
                  )}
                  {provider === 'Anthropic' && (
                    <p className="text-xs text-cyber-blue/60">
                      前往 <a href="https://console.anthropic.com/" target="_blank" rel="noopener noreferrer" className="text-cyber-blue hover:underline">Anthropic Console</a> 获取你的密钥
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* 免费服务推荐 */}
            <div className="mt-8 p-4 bg-cyber-green/10 border border-cyber-green/20 rounded-lg">
              <h4 className="text-sm font-medium text-cyber-green mb-2">💡 免费服务推荐</h4>
              <ul className="text-xs text-cyber-green/80 space-y-1">
                <li>• <strong>Ollama (本地)</strong>: 完全免费，隐私保护，需要本地安装</li>
                <li>• <strong>Hugging Face</strong>: 免费额度，无需密钥，但有使用限制</li>
                <li>• <strong>DeepSeek</strong>: 提供免费额度，注册即可获得 API 密钥</li>
              </ul>
            </div>

            {/* 底部按钮 */}
            <div className="flex items-center justify-end space-x-4 mt-8 pt-6 border-t border-cyber-blue/20">
              <motion.button
                onClick={onClose}
                className="px-6 py-2 text-cyber-blue hover:bg-cyber-blue/10 rounded-lg transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                取消
              </motion.button>
              <motion.button
                onClick={handleSave}
                className="px-6 py-2 bg-gradient-to-r from-cyber-blue to-cyber-purple text-white rounded-lg hover:shadow-lg hover:shadow-cyber-blue/25 transition-all duration-200 flex items-center space-x-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {saved ? (
                  <>
                    <CheckIcon className="w-4 h-4" />
                    <span>已保存</span>
                  </>
                ) : (
                  <span>保存设置</span>
                )}
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Settings;