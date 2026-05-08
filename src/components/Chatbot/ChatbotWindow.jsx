import { useState, useRef, useEffect } from "react";
import { FaRobot, FaTimes, FaPaperPlane, FaTrash, FaCommentDots } from "react-icons/fa";
import { useChat } from "../../context/ChatContext";
import { askChatbot } from "../../services/api";
import { motion, AnimatePresence } from "framer-motion";

const ChatbotWindow = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const { messages, addMessage, clearChat } = useChat();
  const [isTyping, setIsTyping] = useState(false);
  
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, isOpen]);

  const handleSend = async (e) => {
    e?.preventDefault();
    if (!input.trim()) return;

    const userMsg = input.trim();
    setInput("");
    addMessage({ role: "user", content: userMsg });
    setIsTyping(true);

    try {
      const response = await askChatbot(userMsg);
      addMessage({ role: "assistant", content: response });
    } catch (error) {
      addMessage({ 
        role: "assistant", 
        content: "I'm having trouble connecting to my neural network right now. Please try again later." 
      });
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 p-4 rounded-full shadow-2xl text-white transition-all z-50 flex items-center justify-center
          ${isOpen ? 'opacity-0 pointer-events-none scale-75' : 'opacity-100 scale-100 bg-gradient-to-r from-blue-600 to-indigo-600 hover:shadow-blue-500/50 hover:shadow-2xl'}
        `}
      >
        <FaCommentDots className="text-2xl" />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed bottom-6 right-6 w-[90vw] sm:w-[400px] h-[600px] max-h-[80vh] bg-[#f8f4ec]/95 dark:bg-[#14213d]/95 backdrop-blur-xl border border-[#d8cfc0] dark:border-slate-700 rounded-2xl shadow-2xl flex flex-col overflow-hidden z-50 transition-colors duration-300"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4 flex justify-between items-center shadow-md">
              <div className="flex items-center gap-3">
                <div className="bg-white/20 p-2 rounded-full">
                  <FaRobot className="text-xl" />
                </div>
                <div>
                  <h3 className="font-bold leading-none">Mission Control AI</h3>
                  <p className="text-[10px] text-blue-100 mt-1 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                    Online
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={clearChat}
                  className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors text-xs"
                  title="Clear Chat"
                >
                  <FaTrash />
                </button>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
                >
                  <FaTimes />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-5 bg-[#f5f1e8]/50 dark:bg-[#081028]/30 flex flex-col gap-4">
              {messages.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center text-[#6b7280] dark:text-slate-400 space-y-4">
                  <div className="w-16 h-16 bg-blue-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-2">
                    <FaRobot className="text-3xl text-blue-500" />
                  </div>
                  <p className="text-sm font-bold uppercase tracking-widest opacity-60 px-4">
                    Neural Link Established
                  </p>
                  <p className="text-xs px-6">
                    Ask me about the ISS speed, coordinates, or latest science briefings.
                  </p>
                </div>
              ) : (
                messages.map((msg, idx) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={idx} 
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div 
                      className={`max-w-[85%] p-3 rounded-2xl text-sm shadow-sm ${
                        msg.role === "user" 
                          ? "bg-blue-600 text-white rounded-tr-sm font-medium" 
                          : "bg-white dark:bg-[#14213d] text-[#1f2937] dark:text-slate-200 border border-[#d8cfc0] dark:border-slate-700 rounded-tl-sm"
                      }`}
                    >
                      {msg.content}
                    </div>
                  </motion.div>
                ))
              )}
              
              {isTyping && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-white dark:bg-[#14213d] border border-[#d8cfc0] dark:border-slate-700 p-4 rounded-2xl rounded-tl-sm shadow-sm flex items-center gap-1.5 w-16 h-10">
                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} className="w-2 h-2 bg-blue-500 rounded-full" />
                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-2 h-2 bg-blue-500 rounded-full" />
                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-2 h-2 bg-blue-500 rounded-full" />
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-[#f8f4ec] dark:bg-[#14213d] border-t border-[#d8cfc0] dark:border-slate-700 transition-colors duration-300">
              <form onSubmit={handleSend} className="relative flex items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about ISS or News..."
                  className="w-full pl-4 pr-12 py-3 bg-[#faf7f2] border border-[#d8cfc0] dark:bg-[#081028] dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 text-[#1f2937] dark:text-white placeholder-[#6b7280] dark:placeholder-slate-500 outline-none transition-all text-sm"
                  disabled={isTyping}
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className="absolute right-2 p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <FaPaperPlane className="text-xs" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatbotWindow;
