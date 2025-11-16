import { useState, useEffect, useRef } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card } from "./ui/card";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";

interface Message {
  text: string;
  isBot: boolean;
}

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { text: "Hi! I'm WebDesino's assistant. How can I help you today?", isBot: true }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage = { text: inputValue, isBot: false };
    setMessages(prev => [...prev, userMessage]);
    const currentInput = inputValue;
    setInputValue("");

    // Show typing indicator
    setIsTyping(true);

    // Simulate bot response with typing delay
    setTimeout(() => {
      setIsTyping(false);
      const botResponse = getBotResponse(currentInput.toLowerCase());
      setMessages(prev => [...prev, { text: botResponse, isBot: true }]);
    }, 1500);
  };

  const getBotResponse = (input: string): string => {
    if (input.includes("service") || input.includes("offer")) {
      return "We offer web development, mobile apps, digital marketing, and UI/UX design. Visit our Services page for more details!";
    } else if (input.includes("price") || input.includes("cost")) {
      return "Our pricing varies based on project scope. Contact us for a free consultation and custom quote!";
    } else if (input.includes("contact") || input.includes("reach")) {
      return "You can reach us via the Contact page or email us at info@webdesino.com. We'd love to hear from you!";
    } else if (input.includes("portfolio") || input.includes("work")) {
      return "Check out our Portfolio page to see our amazing projects and success stories!";
    } else {
      return "That's a great question! For detailed information, please visit our website pages or contact our team directly.";
    }
  };

  return (
    <>
      {/* Chat Button */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full hero-gradient shadow-elegant hover:shadow-hover transition-all hover:scale-110 animate-bounce-slow group"
        title="Chat with us"
      >
        {isOpen ? (
          <X size={24} className="group-hover:rotate-90 transition-transform" />
        ) : (
          <div className="relative">
            <MessageCircle size={24} className="group-hover:scale-110 transition-transform" />
            <Sparkles className="absolute -top-1 -right-1 w-3 h-3 animate-pulse" />
          </div>
        )}
      </Button>

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-24 right-6 z-50 w-96 max-w-[calc(100vw-3rem)] h-[500px] flex flex-col shadow-elegant animate-scale-in border-2 border-primary/20">
          <div className="hero-gradient text-primary-foreground p-4 rounded-t-lg relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse" />
            <h3 className="font-bold text-lg relative z-10">WebDesino Assistant</h3>
            <p className="text-sm opacity-90 relative z-10">We're here to help! 👋</p>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-background to-secondary/20">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.isBot ? "justify-start" : "justify-end"} animate-fade-in`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-lg transition-all hover:scale-[1.02] ${
                    message.isBot
                      ? "bg-secondary text-foreground shadow-sm hover:shadow-md"
                      : "hero-gradient text-primary-foreground shadow-elegant"
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start animate-fade-in">
                <div className="bg-secondary text-foreground p-3 rounded-lg shadow-sm">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 border-t bg-background">
            <div className="flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSend()}
                placeholder="Type your message..."
                className="flex-1 focus:ring-2 focus:ring-primary transition-all"
                disabled={isTyping}
              />
              <Button 
                onClick={handleSend} 
                size="icon" 
                className="hero-gradient hover:scale-110 transition-all"
                disabled={isTyping}
              >
                <Send size={18} className="hover:translate-x-0.5 transition-transform" />
              </Button>
            </div>
          </div>
        </Card>
      )}
    </>
  );
};

export default Chatbot;
