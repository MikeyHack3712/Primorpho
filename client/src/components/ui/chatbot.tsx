import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { MessageCircle, X, Send, Bot, User, Zap, Brain, Cpu } from "lucide-react";

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content: "Hi! I'm Eleven, your AI assistant at Primorpho! 🚀\n\nI help businesses figure out the best approach for their website projects. Whether you're starting from scratch or looking to improve what you have, I'm here to chat about it.\n\nWhat brings you here today? Are you exploring options for a new website, or do you have questions about our services?",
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

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const sendMessage = async () => {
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
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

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
      {/* Chat Button with Enhanced Visibility */}
      <div className={`fixed bottom-6 right-6 z-50 transition-all duration-300 ${
        isOpen ? 'scale-0' : 'scale-100'
      }`}>
        {/* Pulsing online indicator */}
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full animate-pulse shadow-lg shadow-green-400/50"></div>
        
        {/* Main chat button */}
        <Button
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-400 hover:to-purple-400 shadow-lg hover:shadow-xl hover:shadow-cyan-400/30 transition-all duration-300 group relative overflow-hidden"
          aria-label="Open AI Assistant Chat - Available 24/7"
        >
          {/* Neural grid background */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_24%,rgba(255,255,255,0.1)_25%,rgba(255,255,255,0.1)_26%,transparent_27%,transparent_74%,rgba(255,255,255,0.1)_75%,rgba(255,255,255,0.1)_76%,transparent_77%,transparent),linear-gradient(rgba(255,255,255,0.1)_24%,transparent_25%,transparent_26%,rgba(255,255,255,0.1)_27%,rgba(255,255,255,0.1)_74%,transparent_75%,transparent_76%,rgba(255,255,255,0.1)_77%,rgba(255,255,255,0.1))] bg-[size:8px_8px]"></div>
          </div>
          
          {/* Main icon with animated elements */}
          <div className="relative flex items-center justify-center">
            {/* Central brain/cpu icon */}
            <Brain className="w-5 h-5 text-white relative z-10" />
            
            {/* Animated electric arcs */}
            <div className="absolute inset-0 flex items-center justify-center">
              <Zap className="w-3 h-3 text-cyan-300 absolute -top-1 -left-1 animate-pulse opacity-70" style={{ animationDelay: '0.5s' }} />
              <Zap className="w-2 h-2 text-yellow-300 absolute -bottom-1 -right-1 animate-pulse opacity-60" style={{ animationDelay: '1s' }} />
            </div>
            
            {/* Orbiting dots */}
            <div className="absolute w-8 h-8 border border-white/20 rounded-full animate-spin" style={{ animationDuration: '3s' }}>
              <div className="absolute w-1 h-1 bg-cyan-300 rounded-full -top-0.5 left-1/2 transform -translate-x-1/2"></div>
              <div className="absolute w-1 h-1 bg-purple-300 rounded-full -bottom-0.5 left-1/2 transform -translate-x-1/2"></div>
            </div>
          </div>
          
          {/* Scanning line effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 animate-[scan_2s_ease-in-out_infinite] opacity-0 group-hover:opacity-100"></div>
        </Button>
        
        {/* Tooltip/hint on hover */}
        <div className="absolute bottom-16 right-0 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <div className="bg-gray-900/95 text-white text-xs px-3 py-2 rounded-lg border border-cyan-400/30 whitespace-nowrap backdrop-blur-sm shadow-xl">
            <div className="flex items-center gap-1 font-semibold">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              AI Assistant Available 24/7
            </div>
            <div className="text-gray-400 text-[10px] mt-1">Ask about pricing, services, or get help instantly</div>
          </div>
        </div>
      </div>

      {/* Chat Window */}
      <div className={`fixed bottom-6 right-6 z-50 transition-all duration-300 ${
        isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
      }`}>
        <Card className="w-80 h-96 bg-gray-900/95 border-gray-700/50 backdrop-blur-sm shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-700/50">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Primorpho Assistant</h3>
                <p className="text-xs text-gray-400">AI-powered help • Available 24/7</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-white hover:bg-gray-700/50"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 h-64">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex gap-2 ${
                  message.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {message.role === 'assistant' && (
                  <div className="w-6 h-6 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 flex items-center justify-center flex-shrink-0 mt-1">
                    <Bot className="w-3 h-3 text-white" />
                  </div>
                )}
                
                <div
                  className={`max-w-[75%] p-3 rounded-lg text-sm ${
                    message.role === 'user'
                      ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white'
                      : 'bg-gray-800/80 text-gray-100 border border-gray-700/50'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{message.content}</p>
                </div>

                {message.role === 'user' && (
                  <div className="w-6 h-6 rounded-full bg-gray-600 flex items-center justify-center flex-shrink-0 mt-1">
                    <User className="w-3 h-3 text-white" />
                  </div>
                )}
              </div>
            ))}
            
            {isLoading && (
              <div className="flex gap-2 justify-start">
                <div className="w-6 h-6 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 flex items-center justify-center flex-shrink-0 mt-1">
                  <Bot className="w-3 h-3 text-white" />
                </div>
                <div className="bg-gray-800/80 text-gray-100 border border-gray-700/50 p-3 rounded-lg">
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
            <div className="p-4 border-t border-gray-700/50 bg-gradient-to-r from-cyan-900/20 to-purple-900/20">
              <div className="space-y-3">
                <div className="text-center">
                  <h4 className="text-sm font-semibold text-cyan-300 mb-1">🚀 Ready for Next Steps?</h4>
                  <p className="text-xs text-gray-300">I can generate a detailed requirements form based on our conversation and send it to our team.</p>
                </div>
                
                {!showFormGeneration ? (
                  <Button
                    onClick={() => setShowFormGeneration(true)}
                    className="w-full bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white text-sm"
                  >
                    Generate Requirements Form
                  </Button>
                ) : (
                  <div className="space-y-2">
                    <Input
                      value={userEmail}
                      onChange={(e) => setUserEmail(e.target.value)}
                      placeholder="Your email (optional but recommended)"
                      className="bg-gray-800/50 border-gray-600/50 text-white placeholder-gray-400 focus:border-cyan-300/50 text-sm"
                    />
                    <div className="flex gap-2">
                      <Button
                        onClick={generateForm}
                        disabled={formGenerating}
                        className="flex-1 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-500 hover:to-blue-500 text-white text-sm"
                      >
                        {formGenerating ? 'Generating...' : 'Send to Our Team'}
                      </Button>
                      <Button
                        onClick={() => setShowFormGeneration(false)}
                        variant="outline"
                        className="text-gray-300 border-gray-600 hover:bg-gray-700 text-sm"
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
          <div className="p-4 border-t border-gray-700/50">
            <div className="flex gap-2">
              <Input
                ref={inputRef}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything..."
                className="flex-1 bg-gray-800/50 border-gray-600/50 text-white placeholder-gray-400 focus:border-cyan-300/50"
                disabled={isLoading}
              />
              <Button
                onClick={sendMessage}
                disabled={!inputValue.trim() || isLoading}
                className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-400 hover:to-purple-400 text-white"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </>
  );
}