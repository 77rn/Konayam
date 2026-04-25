import React, { useState, useRef, useEffect, useContext } from 'react';
import axios from 'axios';
import ReactMarkdown from 'react-markdown';
import { ThemeContext } from '../contexts/ThemeContext';
import KonayamFabicon from '../static/KonayamFabicon.png';

const ChatbotWidget = () => {
  const { theme } = useContext(ThemeContext);
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const messagesEndRef = useRef(null);
  const sessionId = useRef(Date.now().toString());

  const defaultQuestions = [
    "What services does Konayam offer?",
    "How Konayam Help us to get insights of our business?"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (message = null) => {
    const userMessage = message || inputMessage.trim();
    if (!userMessage || isLoading) return;
    
    setInputMessage('');
    setMessages(prev => [...prev, { type: 'user', content: userMessage }]);
    setShowSuggestions(false);
    setIsLoading(true);

    try {
      const response = await axios.post('http://localhost:5000/api/chat', {
        message: userMessage,
        sessionId: sessionId.current,
        conversationHistory: messages.filter(msg => msg.type === 'user' || msg.type === 'ai').slice(-5)
      });

      if (response.data.success) {
        setMessages(prev => [...prev, { type: 'ai', content: response.data.reply }]);
      } else {
        setMessages(prev => [
          ...prev,
          { type: 'ai', content: 'Sorry, I encountered an error. Please try again later.' }
        ]);
      }
    } catch (error) {
      console.error('Error sending message:', error);
      setMessages(prev => [
        ...prev,
        { type: 'ai', content: 'Sorry, I encountered an error. Please try again later.' }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chatbot Toggle Button */}
      <div className="fixed bottom-6 right-6 z-50">
        {!isOpen && (
          <div className="absolute bottom-full right-0 mb-3 w-56 bg-gradient-to-br from-white to-blue-50 dark:from-gray-800 dark:to-gray-900 text-gray-800 dark:text-white p-4 rounded-2xl shadow-2xl border-2 border-konayam-blue dark:border-blue-600 animate-bounce hidden sm:block">
            <div className="flex items-start gap-2">
              <span className="text-2xl">👋</span>
              <div>
                <div className="text-sm font-bold text-konayam-blue dark:text-blue-400 mb-1">
                  Hey there!
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-300">
                  How can I help you today?
                </div>
              </div>
            </div>
            <div className="absolute -bottom-2 right-6 w-4 h-4 bg-gradient-to-br from-white to-blue-50 dark:from-gray-800 dark:to-gray-900 border-r-2 border-b-2 border-konayam-blue dark:border-blue-600 transform rotate-45"></div>
          </div>
        )}

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="group relative w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-konayam-blue to-purple-600 text-white rounded-full shadow-xl hover:shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 flex items-center justify-center transform hover:scale-110"
          aria-label="Open chatbot"
        >
          {isOpen ? (
            <svg className="w-7 h-7 sm:w-8 sm:h-8 transform transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-7 h-7 sm:w-8 sm:h-8 transform group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
              />
            </svg>
          )}
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-konayam-blue to-purple-600 opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-300"></div>
        </button>
      </div>

      {/* Chatbot Modal */}
      {isOpen && (
        <div
          className={`fixed bottom-24 right-3 sm:right-6 w-[95%] sm:w-[30rem] h-[75vh] sm:h-[32rem] bg-white dark:bg-gray-800 rounded-3xl shadow-2xl border-2 border-gray-200 dark:border-gray-700 flex flex-col z-50 overflow-hidden ${theme === 'dark' ? 'dark' : ''}`}
        >
          {/* Header */}
          <div className="relative bg-gradient-to-r from-konayam-blue to-purple-600 dark:from-blue-900 dark:to-purple-900 text-white p-4 sm:p-5">
            <div className="absolute inset-0 bg-black opacity-0 dark:opacity-10"></div>
            <div className="relative z-10 flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <div className="relative w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full flex items-center justify-center overflow-hidden shadow-lg ring-2 ring-white/30">
                  <img src={KonayamFabicon} alt="K" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="font-bold text-base sm:text-lg">Konayam AI Assistant</h3>
                  <p className="text-blue-100 dark:text-blue-200 text-xs sm:text-sm flex items-center">
                    <span className="relative flex h-2.5 w-2.5 mr-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                    </span>
                    Online
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="group w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm flex items-center justify-center transition-all duration-300"
                aria-label="Close chatbot"
              >
                <svg className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-konayam-blue to-purple-600 rounded-full flex items-center justify-center mb-4 shadow-lg">
                  <svg className="w-8 h-8 sm:w-10 sm:h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                  </svg>
                </div>
                <p className="text-gray-800 dark:text-gray-200 font-semibold text-lg mb-2">
                  Hi there! 👋
                </p>
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
                  I'm your AI assistant. How can I help you today?
                </p>
                {showSuggestions && (
                  <div className="w-full space-y-3">
                    <p className="text-xs text-gray-500 dark:text-gray-400 font-medium mb-3">
                      Quick questions to get started:
                    </p>
                    {defaultQuestions.map((question, index) => (
                      <button
                        key={index}
                        onClick={() => handleSendMessage(question)}
                        className="group block w-full text-left px-4 py-3 bg-white dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-xl hover:border-konayam-blue dark:hover:border-blue-500 hover:shadow-lg transition-all duration-300 text-sm text-gray-700 dark:text-gray-200 transform hover:scale-[1.02]"
                      >
                        <div className="flex items-center gap-2">
                          <svg className="w-4 h-4 text-konayam-blue opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                          <span>{question}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'} animate-fadeIn`}
                  >
                    <div
                      className={`max-w-[85%] sm:max-w-sm px-4 py-3 rounded-2xl shadow-md ${
                        message.type === 'user'
                          ? 'bg-gradient-to-br from-konayam-blue to-purple-600 dark:from-blue-700 dark:to-purple-700 text-white rounded-br-md'
                          : 'bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-600 rounded-bl-md'
                      }`}
                    >
                      <div className="text-sm prose prose-sm max-w-none dark:prose-invert">
                        <ReactMarkdown>{typeof message.content === 'string' ? message.content : JSON.stringify(message.content)}</ReactMarkdown>
                      </div>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start animate-fadeIn">
                    <div className="bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 px-5 py-3 rounded-2xl rounded-bl-md shadow-md">
                      <div className="flex space-x-2">
                        <div className="w-2.5 h-2.5 bg-konayam-blue rounded-full animate-bounce"></div>
                        <div
                          className="w-2.5 h-2.5 bg-konayam-blue rounded-full animate-bounce"
                          style={{ animationDelay: '0.1s' }}
                        ></div>
                        <div
                          className="w-2.5 h-2.5 bg-konayam-blue rounded-full animate-bounce"
                          style={{ animationDelay: '0.2s' }}
                        ></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 sm:p-4 border-t-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputMessage}
                onChange={e => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1 px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-full focus:outline-none focus:ring-2 focus:ring-konayam-blue focus:border-transparent dark:bg-gray-700 dark:text-white text-sm sm:text-base placeholder-gray-400 dark:placeholder-gray-500 transition-all duration-300"
                disabled={isLoading}
              />
              <button
                onClick={() => handleSendMessage()}
                disabled={isLoading || !inputMessage.trim()}
                className="bg-gradient-to-br from-konayam-blue to-purple-600 text-white p-3 sm:p-3.5 rounded-full hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-110 disabled:hover:scale-100"
                aria-label="Send message"
              >
                <svg className="w-5 h-5 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
            <p className="text-xs text-gray-400 dark:text-gray-500 text-center mt-2">
              Press Enter to send
            </p>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </>
  );
};

export default ChatbotWidget;