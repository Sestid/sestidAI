import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  UserIcon, 
  SparklesIcon, 
  ClipboardDocumentIcon,
  CheckIcon
} from '@heroicons/react/24/outline';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Message } from '../types';
import { formatDistanceToNow } from '../utils/dateUtils';

interface MessageBubbleProps {
  message: Message;
  isFirst: boolean;
  isLast: boolean;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message, isFirst, isLast }) => {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === 'user';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text:', err);
    }
  };

  const customStyle = {
    ...atomDark,
    'pre[class*="language-"]': {
      ...atomDark['pre[class*="language-"]'],
      background: 'rgba(0, 212, 255, 0.1)',
      border: '1px solid rgba(0, 212, 255, 0.2)',
    },
    'code[class*="language-"]': {
      ...atomDark['code[class*="language-"]'],
      color: '#00d4ff',
    }
  };

  return (
    <motion.div
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} group`}
      whileHover={{ scale: 1.005 }}
      transition={{ duration: 0.2 }}
    >
      <div className={`flex max-w-[80%] ${isUser ? 'flex-row-reverse' : 'flex-row'} items-start space-x-3`}>
        {/* Avatar */}
        {isFirst && (
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
              isUser 
                ? 'bg-gradient-to-r from-cyber-blue to-cyber-purple'
                : 'bg-gradient-to-r from-cyber-green to-cyber-blue'
            } shadow-lg`}
          >
            {isUser ? (
              <UserIcon className="w-5 h-5 text-white" />
            ) : (
              <SparklesIcon className="w-5 h-5 text-white animate-pulse" />
            )}
          </motion.div>
        )}

        {!isFirst && <div className="w-10" />}

        {/* Message Content */}
        <div className={`flex-1 ${isUser ? 'mr-3' : 'ml-3'}`}>
          <motion.div
            className={`relative p-4 rounded-2xl ${
              isUser
                ? 'bg-gradient-to-r from-cyber-blue/20 to-cyber-purple/20 border border-cyber-blue/30 text-cyber-blue'
                : 'bg-cyber-gray/30 border border-cyber-blue/20 text-cyber-blue backdrop-blur-sm'
            } ${
              isFirst ? (isUser ? 'rounded-tr-md' : 'rounded-tl-md') : ''
            } ${
              isLast ? (isUser ? 'rounded-br-md' : 'rounded-bl-md') : ''
            }`}
            initial={{ opacity: 0, x: isUser ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Message content */}
            <div className="prose prose-sm max-w-none prose-invert">
              {isUser ? (
                <div className="whitespace-pre-wrap">{message.content}</div>
              ) : (
                <ReactMarkdown
                  components={{
                    code({ node, inline, className, children, ...props }) {
                      const match = /language-(\w+)/.exec(className || '');
                      return !inline && match ? (
                        <SyntaxHighlighter
                          style={customStyle}
                          language={match[1]}
                          PreTag="div"
                          {...props}
                        >
                          {String(children).replace(/\n$/, '')}
                        </SyntaxHighlighter>
                      ) : (
                        <code 
                          className="bg-cyber-blue/20 text-cyber-blue px-1 py-0.5 rounded text-sm" 
                          {...props}
                        >
                          {children}
                        </code>
                      );
                    },
                    pre({ children }) {
                      return <div>{children}</div>;
                    },
                    p({ children }) {
                      return <p className="mb-2 last:mb-0 text-cyber-blue/90">{children}</p>;
                    },
                    ul({ children }) {
                      return <ul className="list-disc pl-4 mb-2 text-cyber-blue/90">{children}</ul>;
                    },
                    ol({ children }) {
                      return <ol className="list-decimal pl-4 mb-2 text-cyber-blue/90">{children}</ol>;
                    },
                    h1({ children }) {
                      return <h1 className="text-lg font-bold mb-2 text-cyber-blue">{children}</h1>;
                    },
                    h2({ children }) {
                      return <h2 className="text-base font-bold mb-2 text-cyber-blue">{children}</h2>;
                    },
                    h3({ children }) {
                      return <h3 className="text-sm font-bold mb-2 text-cyber-blue">{children}</h3>;
                    },
                    blockquote({ children }) {
                      return (
                        <blockquote className="border-l-4 border-cyber-blue/50 pl-4 py-2 bg-cyber-blue/10 rounded-r">
                          {children}
                        </blockquote>
                      );
                    }
                  }}
                >
                  {message.content}
                </ReactMarkdown>
              )}
            </div>

            {/* Copy button */}
            <motion.button
              onClick={handleCopy}
              className="absolute top-2 right-2 p-1.5 rounded-lg bg-cyber-blue/10 hover:bg-cyber-blue/20 opacity-0 group-hover:opacity-100 transition-all duration-200"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              {copied ? (
                <CheckIcon className="w-4 h-4 text-cyber-green" />
              ) : (
                <ClipboardDocumentIcon className="w-4 h-4 text-cyber-blue/70" />
              )}
            </motion.button>

            {/* Glow effect for AI messages */}
            {!isUser && (
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyber-blue/5 to-cyber-green/5 -z-10 blur-sm" />
            )}
          </motion.div>

          {/* Message metadata */}
          {isLast && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className={`flex items-center space-x-2 mt-2 text-xs text-cyber-blue/50 ${
                isUser ? 'justify-end' : 'justify-start'
              }`}
            >
              <span>{formatDistanceToNow(message.timestamp)}</span>
              {message.model && (
                <>
                  <span>•</span>
                  <span>{message.model}</span>
                </>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default MessageBubble;