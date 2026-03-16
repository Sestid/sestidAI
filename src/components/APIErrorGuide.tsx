import React from 'react';
import { motion } from 'framer-motion';
import { 
  ExclamationTriangleIcon,
  KeyIcon,
  CheckCircleIcon,
  InformationCircleIcon 
} from '@heroicons/react/24/outline';

const APIErrorGuide: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto p-6 space-y-6"
    >
      {/* 401 错误说明 */}
      <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <ExclamationTriangleIcon className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-lg font-semibold text-red-400 mb-2">401 未授权错误</h3>
            <p className="text-red-300/90 leading-relaxed">
              这个错误表示你尝试调用的 API 服务需要有效的身份验证密钥，但当前没有提供有效的密钥或密钥已过期。
            </p>
          </div>
        </div>
      </div>

      {/* 解决方案 */}
      <div className="bg-cyber-blue/10 border border-cyber-blue/30 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <KeyIcon className="w-6 h-6 text-cyber-blue flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-lg font-semibold text-cyber-blue mb-3">解决方案</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-2">
                <span className="bg-cyber-blue text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">1</span>
                <div>
                  <p className="text-cyber-blue/90">
                    <strong>配置 API 密钥</strong>：点击右上角的设置按钮 <span className="inline-flex items-center mx-1"><KeyIcon className="w-4 h-4" /></span>，在弹出的设置页面中输入你的 API 密钥。
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-2">
                <span className="bg-cyber-blue text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">2</span>
                <div>
                  <p className="text-cyber-blue/90">
                    <strong>使用免费替代方案</strong>：如果你没有 API 密钥，可以选择以下免费服务：
                  </p>
                  <ul className="mt-2 space-y-1 text-sm text-cyber-blue/80">
                    <li>• <strong>Ollama (本地)</strong> - 完全免费，无需密钥</li>
                    <li>• <strong>Hugging Face</strong> - 有免费额度，无需密钥</li>
                    <li>• <strong>DeepSeek</strong> - 提供免费 API 密钥</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 免费服务详细说明 */}
      <div className="bg-cyber-green/10 border border-cyber-green/30 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <CheckCircleIcon className="w-6 h-6 text-cyber-green flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-lg font-semibold text-cyber-green mb-3">推荐的免费服务</h3>
            
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-cyber-green mb-2">🖥️ Ollama (最推荐)</h4>
                <p className="text-cyber-green/80 text-sm leading-relaxed mb-2">
                  在本地运行大语言模型，完全免费且保护隐私。
                </p>
                <div className="bg-cyber-dark/30 rounded p-2 text-xs text-cyber-green/70 font-mono">
                  # 安装 Ollama<br/>
                  brew install ollama<br/>
                  <br/>
                  # 启动服务<br/>
                  ollama serve<br/>
                  <br/>
                  # 下载模型<br/>
                  ollama pull llama2
                </div>
              </div>

              <div>
                <h4 className="font-medium text-cyber-green mb-2">🤗 Hugging Face</h4>
                <p className="text-cyber-green/80 text-sm leading-relaxed">
                  免费的模型推理服务，无需注册即可使用，但有每日调用次数限制。
                </p>
              </div>

              <div>
                <h4 className="font-medium text-cyber-green mb-2">🧠 DeepSeek</h4>
                <p className="text-cyber-green/80 text-sm leading-relaxed mb-2">
                  注册即可获得免费的 API 额度，兼容 OpenAI 格式。
                </p>
                <a 
                  href="https://platform.deepseek.com/api_keys" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-cyber-blue hover:underline text-sm"
                >
                  → 获取 DeepSeek API 密钥
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 注意事项 */}
      <div className="bg-cyber-purple/10 border border-cyber-purple/30 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <InformationCircleIcon className="w-6 h-6 text-cyber-purple flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-lg font-semibold text-cyber-purple mb-2">注意事项</h3>
            <ul className="space-y-2 text-cyber-purple/80 text-sm">
              <li>• API 密钥会安全地存储在你的浏览器本地，不会上传到任何服务器</li>
              <li>• 不同的 API 服务有不同的费率限制和使用条款</li>
              <li>• 建议优先使用本地模型 (Ollama) 以获得最佳隐私保护</li>
              <li>• 如果遇到其他错误，请检查网络连接和模型配置</li>
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default APIErrorGuide;