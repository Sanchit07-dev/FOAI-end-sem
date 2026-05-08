import { createContext, useContext, useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { askChatbot } from "../services/api";
import toast from "react-hot-toast";

const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const [messages, setMessages] = useLocalStorage("chat-messages", [
    { sender: "ai", text: "Hello! I am your ISS & News Dashboard Assistant. Ask me anything about the data on this dashboard." }
  ]);
  const [isOpen, setIsOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  const toggleChat = () => setIsOpen(prev => !prev);
  
  const clearChat = () => {
    setMessages([{ sender: "ai", text: "Chat history cleared. How can I help you with the dashboard data?" }]);
    toast.success("Chat cleared");
  };

  const sendMessage = async (userText, contextDataString) => {
    if (!userText.trim()) return;

    const newMessages = [...messages, { sender: "user", text: userText }];
    // Keep last 30 messages
    if (newMessages.length > 30) newMessages.splice(0, newMessages.length - 30);
    setMessages(newMessages);
    setIsTyping(true);

    try {
      const prompt = `[INST] You are an AI assistant for a Real-Time ISS & News Dashboard. You MUST answer ONLY using the following dashboard data. If the question is outside this data, return EXACTLY: "I can only answer questions related to ISS and dashboard news data." Do not guess or use outside knowledge. 

Dashboard Data:
${contextDataString}

User Question: ${userText} [/INST]`;

      const aiResponse = await askChatbot(prompt);
      
      setMessages(prev => {
        const updated = [...prev, { sender: "ai", text: aiResponse }];
        if (updated.length > 30) return updated.slice(updated.length - 30);
        return updated;
      });
    } catch (error) {
      setMessages(prev => [...prev, { sender: "ai", text: "Sorry, I am having trouble connecting right now." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <ChatContext.Provider
      value={{
        messages,
        isOpen,
        isTyping,
        toggleChat,
        clearChat,
        sendMessage
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => useContext(ChatContext);
