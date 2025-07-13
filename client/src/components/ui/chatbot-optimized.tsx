import { useState, useRef, useEffect, memo, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { MessageCircle, X, Send, Bot, User, Brain } from "lucide-react";

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

// Optimized chatbot with reduced animations and better performance
const ChatbotOptimized = memo(function ChatbotOptimized() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content: "Hey there! I'm Eleven 👋\n\nI help folks figure out the best approach for their website projects. Whether you're starting fresh or looking to upgrade what you have, I'm here to chat about it!\n\nWhat kind of business are you in? I'd love to hear what you're hoping to accomplish with your website.",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [showFormGeneration, setShowFormGeneration] = useState(false);
  const [formGenerating, setFormGenerating] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const sendMessage = useCallback(async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      role: 'user',
      content: inputValue.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: [...messages, userMessage].map(m => ({
            role: m.role,
            content: m.content
          }))
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      const data = await response.json();
      
      const assistantMessage: ChatMessage = {
        role: 'assistant',
        content: data.response,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Chat error:', error);
      const errorMessage: ChatMessage = {
        role: 'assistant',
        content: "I'm sorry, I'm having trouble responding right now. Please try again or contact our team directly through the contact form.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [inputValue, isLoading, messages]);

  const handleKeyPress = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }, [sendMessage]);

  const generateForm = async () => {
    if (messages.length < 3) {
      alert('Please have a longer conversation before generating a form.');
      return;
    }

    setFormGenerating(true);
    
    try {
      const response = await fetch('/api/generate-form', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: messages,
          userEmail: userEmail
        }),
      });

      const result = await response.json();
      
      if (result.success) {
        const successMessage: ChatMessage = {
          role: 'assistant',
          content: `Perfect! I've generated a detailed requirements form based on our conversation and sent it to our team. ${result.clientEmailSent ? 'I\'ve also sent you a copy via email.' : userEmail ? 'Since I have your email, I\'ve sent you a confirmation as well.' : ''}\n\n**What happens next:**\n• Our team will review your requirements within 24 hours\n• You'll receive a custom proposal with pricing and timeline\n• We can schedule a call to discuss your project in detail\n\nThank you for chatting with me! Is there anything else you'd like to know about your project?`,
          timestamp: new Date()
        };
        
        setMessages(prev => [...prev, successMessage]);
        setShowFormGeneration(false);
      } else {
        throw new Error(result.error || 'Failed to generate form');
      }
    } catch (error) {
      console.error('Form generation error:', error);
      const errorMessage: ChatMessage = {
        role: 'assistant',
        content: "I'm sorry, there was an issue generating your requirements form. Please try again, or feel free to contact our team directly through the contact form on our website.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setFormGenerating(false);
    }
  };

  // Show form generation option after a meaningful conversation
  const shouldShowFormGeneration = messages.length >= 5 && !showFormGeneration && 
    messages.some(msg => msg.role === 'user' && msg.content.length > 20);

  return (
    <>
      {/* Simplified Chat Button */}
      <div className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 transition-all duration-200 ${
        isOpen ? 'scale-0' : 'scale-100'
      }`}>
        {/* Enhanced online indicator */}
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full animate-pulse shadow-lg shadow-green-400/50"></div>
        <div className="absolute -top-2 -right-2 w-6 h-6 border-2 border-green-400/30 rounded-full animate-ping"></div>
        
        {/* Simplified main chat button */}
        <Button
          onClick={() => setIsOpen(true)}
          className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-400 hover:to-purple-400 shadow-lg hover:shadow-xl hover:shadow-cyan-500/25 transition-all duration-200 group relative transform hover:scale-105 active:scale-95"
          aria-label="Open AI Assistant Chat - Available 24/7"
        >
          {/* Simplified neural grid background */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_50%,rgba(255,255,255,0.1)_51%),linear-gradient(rgba(255,255,255,0.1)_50%,transparent_51%)] bg-[size:8px_8px]"></div>
          </div>
          
          {/* Main icon - simplified */}
          <Brain className="w-4 h-4 sm:w-5 sm:h-5 text-white relative z-10" />
        </Button>
      </div>

      {/* Chat Window - Fixed Layout */}
      <div className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 transition-all duration-200 ${
        isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
      }`}>
        <Card className="w-[90vw] max-w-sm sm:w-80 md:w-96 h-[70vh] max-h-[500px] sm:h-96 md:h-[28rem] bg-gray-900/95 border-gray-700/50 backdrop-blur-sm shadow-2xl flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-3 sm:p-4 border-b border-gray-700/50 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 flex-shrink-0">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 flex items-center justify-center">
                <Bot className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-white text-sm sm:text-base">Sarah from Primorpho</h3>
                <p className="text-xs text-gray-400">Project Coordinator • Online now</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-white hover:bg-gray-700/50 h-7 w-7 sm:h-8 sm:w-8 p-0"
            >
              <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </Button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 min-h-0 max-h-full">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex gap-3 ${
                  message.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {message.role === 'assistant' && (
                  <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 flex items-center justify-center flex-shrink-0 mt-1">
                    <Bot className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white" />
                  </div>
                )}
                
                <div
                  className={`max-w-[80%] p-2.5 sm:p-3 rounded-lg text-xs sm:text-sm leading-relaxed ${
                    message.role === 'user'
                      ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white'
                      : 'bg-gray-800/80 text-gray-100 border border-gray-700/50'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{message.content}</p>
                </div>

                {message.role === 'user' && (
                  <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gray-600 flex items-center justify-center flex-shrink-0 mt-1">
                    <User className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white" />
                  </div>
                )}
              </div>
            ))}
            
            {isLoading && (
              <div className="flex gap-2 sm:gap-3 justify-start">
                <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 flex items-center justify-center flex-shrink-0 mt-1">
                  <Bot className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white" />
                </div>
                <div className="bg-gray-800/80 text-gray-100 border border-gray-700/50 p-2.5 sm:p-3 rounded-lg">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Form Generation Feature */}
          {shouldShowFormGeneration && (
            <div className="p-3 sm:p-4 border-t border-gray-700/50 bg-gradient-to-r from-cyan-900/20 to-purple-900/20 flex-shrink-0">
              <div className="space-y-2 sm:space-y-3">
                <div className="text-center">
                  <h4 className="text-xs sm:text-sm font-semibold text-cyan-300 mb-1">🚀 Ready for Next Steps?</h4>
                  <p className="text-xs text-gray-300">I can generate a detailed requirements form based on our conversation and send it to our team.</p>
                </div>
                
                {!showFormGeneration ? (
                  <Button
                    onClick={() => setShowFormGeneration(true)}
                    className="w-full bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white text-xs sm:text-sm h-8 sm:h-9"
                  >
                    Generate Requirements Form
                  </Button>
                ) : (
                  <div className="space-y-2">
                    <Input
                      value={userEmail}
                      onChange={(e) => setUserEmail(e.target.value)}
                      placeholder="Your email (optional but recommended)"
                      className="bg-gray-800/50 border-gray-600/50 text-white placeholder-gray-400 focus:border-cyan-300/50 text-xs sm:text-sm h-8 sm:h-9"
                    />
                    <div className="flex gap-2">
                      <Button
                        onClick={generateForm}
                        disabled={formGenerating}
                        className="flex-1 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-500 hover:to-blue-500 text-white text-xs sm:text-sm h-8 sm:h-9"
                      >
                        {formGenerating ? 'Generating...' : 'Send to Our Team'}
                      </Button>
                      <Button
                        onClick={() => setShowFormGeneration(false)}
                        variant="outline"
                        className="text-gray-300 border-gray-600 hover:bg-gray-700 text-xs sm:text-sm h-8 sm:h-9"
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-3 sm:p-4 border-t border-gray-700/50 bg-gray-900/50 flex-shrink-0">
            <div className="flex gap-2 sm:gap-3">
              <Input
                ref={inputRef}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything..."
                className="flex-1 bg-gray-800/50 border-gray-600/50 text-white placeholder-gray-400 focus:border-cyan-300/50 h-9 sm:h-10 text-sm"
                disabled={isLoading}
              />
              <Button
                onClick={sendMessage}
                disabled={!inputValue.trim() || isLoading}
                className="glass-button bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-400 hover:to-purple-400 text-white h-9 w-9 sm:h-10 sm:w-10 p-0"
              >
                <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </>
  );
});

export default ChatbotOptimized;