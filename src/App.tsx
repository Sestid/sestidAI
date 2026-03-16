import React from 'react';
import { motion } from 'framer-motion';
import ChatInterface from './components/ChatInterface';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ModelSelector from './components/ModelSelector';
import { useChatStore } from './store/chatStore';

function App() {
  const { sidebarOpen } = useChatStore();

  return (
    <div className="flex h-screen bg-cyber-dark text-cyber-blue overflow-hidden">
      {/* 背景动画效果 */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-cyber-dark via-cyber-gray to-cyber-dark"></div>
        <div className="absolute inset-0 opacity-20">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-cyber-blue rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      </div>

      {/* 侧边栏 */}
      <motion.div
        initial={false}
        animate={{
          width: sidebarOpen ? '320px' : '0px',
          opacity: sidebarOpen ? 1 : 0,
        }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="relative z-10 flex-shrink-0 overflow-hidden"
      >
        <Sidebar />
      </motion.div>

      {/* 主内容区域 */}
      <div className="flex-1 flex flex-col relative z-10">
        <Header />
        <div className="flex-1 flex flex-col">
          <ChatInterface />
        </div>
      </div>

      {/* 模型选择器 */}
      <ModelSelector />
    </div>
  );
}

export default App;