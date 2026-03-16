import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Bars3Icon, 
  SparklesIcon, 
  CogIcon,
  ChevronDownIcon 
} from '@heroicons/react/24/outline';
import { useChatStore } from '../store/chatStore';
import Settings from './Settings';

const Header: React.FC = () => {
  const { toggleSidebar, currentModel, sidebarOpen } = useChatStore();
  const [showSettings, setShowSettings] = useState(false);

  return (
    <motion.header 
      className="h-16 border-b border-cyber-blue/20 bg-cyber-gray/50 backdrop-blur-xl relative z-20"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="h-full px-4 flex items-center justify-between">
        {/* 左侧 */}
        <div className="flex items-center space-x-4">
          <motion.button
            onClick={toggleSidebar}
            className="p-2 rounded-lg hover:bg-cyber-blue/10 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Bars3Icon className="w-6 h-6 text-cyber-blue" />
          </motion.button>
          
          <div className="flex items-center space-x-2">
            <SparklesIcon className="w-8 h-8 text-cyber-blue animate-pulse" />
            <h1 className="text-xl font-cyber font-bold text-gradient">
              SestidAI
            </h1>
          </div>
        </div>

        {/* 中间 - 当前模型显示 */}
        <div className="flex items-center space-x-2 bg-cyber-blue/10 px-4 py-2 rounded-lg border border-cyber-blue/20">
          <div className="w-2 h-2 bg-cyber-green rounded-full animate-pulse"></div>
          <span className="text-sm text-cyber-blue">
            {currentModel?.name || '未选择模型'}
          </span>
          <ChevronDownIcon className="w-4 h-4 text-cyber-blue/60" />
        </div>

        {/* 右侧 */}
        <div className="flex items-center space-x-2">
          <motion.button
            onClick={() => setShowSettings(true)}
            className="p-2 rounded-lg hover:bg-cyber-blue/10 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <CogIcon className="w-6 h-6 text-cyber-blue" />
          </motion.button>
        </div>
      </div>

      {/* 底部发光线条 */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber-blue to-transparent opacity-50"></div>
      
      {/* 设置弹窗 */}
      <Settings isOpen={showSettings} onClose={() => setShowSettings(false)} />
    </motion.header>
  );
};

export default Header;