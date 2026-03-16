import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  PlusIcon, 
  ChatBubbleLeftIcon, 
  TrashIcon,
  PencilIcon 
} from '@heroicons/react/24/outline';
import { useChatStore } from '../store/chatStore';
import { formatDistanceToNow } from '../utils/dateUtils';

const Sidebar: React.FC = () => {
  const { 
    sessions, 
    currentSession, 
    createNewSession, 
    setCurrentSession,
    deleteSession,
    updateSessionTitle
  } = useChatStore();

  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [editTitle, setEditTitle] = React.useState('');

  const handleEditStart = (session: any) => {
    setEditingId(session.id);
    setEditTitle(session.title);
  };

  const handleEditSave = () => {
    if (editingId && editTitle.trim()) {
      updateSessionTitle(editingId, editTitle.trim());
    }
    setEditingId(null);
    setEditTitle('');
  };

  const handleEditCancel = () => {
    setEditingId(null);
    setEditTitle('');
  };

  return (
    <motion.div 
      className="h-full w-80 bg-cyber-gray/30 backdrop-blur-xl border-r border-cyber-blue/20 flex flex-col"
      initial={{ x: -320, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -320, opacity: 0 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
    >
      {/* 新建对话按钮 */}
      <div className="p-4 border-b border-cyber-blue/20">
        <motion.button
          onClick={() => createNewSession()}
          className="w-full flex items-center justify-center space-x-2 p-3 bg-gradient-to-r from-cyber-blue to-cyber-purple rounded-lg hover:shadow-lg hover:shadow-cyber-blue/25 transition-all duration-300"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <PlusIcon className="w-5 h-5 text-white" />
          <span className="text-white font-medium">新建对话</span>
        </motion.button>
      </div>

      {/* 对话列表 */}
      <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-cyber-blue/30">
        <div className="p-2 space-y-2">
          <AnimatePresence>
            {sessions.map((session) => (
              <motion.div
                key={session.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className={`group relative p-3 rounded-lg cursor-pointer transition-all duration-200 ${
                  currentSession?.id === session.id
                    ? 'bg-cyber-blue/20 border border-cyber-blue/40'
                    : 'hover:bg-cyber-blue/10 border border-transparent'
                }`}
                onClick={() => setCurrentSession(session)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      <ChatBubbleLeftIcon className="w-4 h-4 text-cyber-blue flex-shrink-0" />
                      {editingId === session.id ? (
                        <input
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          onBlur={handleEditSave}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') handleEditSave();
                            if (e.key === 'Escape') handleEditCancel();
                          }}
                          className="flex-1 bg-transparent border-b border-cyber-blue text-sm text-cyber-blue focus:outline-none"
                          autoFocus
                        />
                      ) : (
                        <h3 className="text-sm font-medium text-cyber-blue truncate">
                          {session.title}
                        </h3>
                      )}
                    </div>
                    <p className="text-xs text-cyber-blue/60 mt-1">
                      {formatDistanceToNow(session.updatedAt)} • {session.messages.length} 条消息
                    </p>
                  </div>
                  
                  <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <motion.button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleEditStart(session);
                      }}
                      className="p-1 hover:bg-cyber-blue/20 rounded"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <PencilIcon className="w-3 h-3 text-cyber-blue/60" />
                    </motion.button>
                    <motion.button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteSession(session.id);
                      }}
                      className="p-1 hover:bg-red-500/20 rounded"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <TrashIcon className="w-3 h-3 text-red-400" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* 底部信息 */}
      <div className="p-4 border-t border-cyber-blue/20">
        <div className="text-xs text-cyber-blue/60 text-center">
          <p>SestidAI v1.0.0</p>
          <p className="mt-1">赛博朋克风格 AI 聊天助手</p>
        </div>
      </div>
    </motion.div>
  );
};

export default Sidebar;