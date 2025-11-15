import { useState, useEffect, useRef } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card } from "./ui/card";
import { MessageCircle, X, Send } from "lucide-react";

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
  }, [messages]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage = { text: inputValue, isBot: false };
    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate bot typing and response
    setTimeout(() => {
      const botResponse = getBotResponse(inputValue.toLowerCase());
      setMessages(prev => [...prev, { text: botResponse, isBot: true }]);
      setIsTyping(false);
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
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full hero-gradient shadow-elegant hover:shadow-hover transition-all ripple animate-bounce-attention hover:animate-pulse-glow"
        aria-label="Open chat"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </Button>

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-24 right-6 z-50 w-96 max-w-[calc(100vw-3rem)] h-[500px] md:h-[600px] flex flex-col shadow-elegant animate-scale-in">
          <div className="hero-gradient text-primary-foreground p-4 rounded-t-lg">
            <h3 className="font-bold text-lg">WebDesino Assistant</h3>
            <p className="text-sm opacity-90">We're here to help!</p>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.isBot ? "justify-start" : "justify-end"} animate-slide-up`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-lg transition-all duration-300 ${
                    message.isBot
                      ? "bg-secondary text-foreground shadow-md"
                      : "hero-gradient text-primary-foreground shadow-md"
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start animate-slide-up">
                <div className="bg-secondary text-foreground p-3 rounded-lg shadow-md">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full animate-typing" style={{ animationDelay: "0s" }}></div>
                    <div className="w-2 h-2 bg-primary rounded-full animate-typing" style={{ animationDelay: "0.2s" }}></div>
                    <div className="w-2 h-2 bg-primary rounded-full animate-typing" style={{ animationDelay: "0.4s" }}></div>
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
                className="flex-1 transition-all focus:ring-2 focus:ring-primary"
                disabled={isTyping}
              />
              <Button 
                onClick={handleSend} 
                size="icon" 
                className="hero-gradient ripple hover:scale-110 transition-transform"
                disabled={isTyping}
                aria-label="Send message"
              >
                <Send size={18} />
              </Button>
            </div>
          </div>
        </Card>
      )}
    </>
  );
};

export default Chatbot;
