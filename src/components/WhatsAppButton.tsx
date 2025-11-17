import { MessageCircle } from "lucide-react";
import { useState } from "react";

const WhatsAppButton = () => {
  const [isHovered, setIsHovered] = useState(false);
  
  const handleClick = () => {
    // Replace with your actual WhatsApp number (format: country code + number, no + or spaces)
    const phoneNumber = "1234567890";
    const message = encodeURIComponent("Hi! I'm interested in your web design services.");
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <button
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="fixed bottom-24 right-6 z-[60] bg-[#25D366] text-white rounded-full p-4 shadow-2xl hover:shadow-[0_0_30px_rgba(37,211,102,0.5)] transition-all duration-300 hover:scale-110 animate-bounce-slow group"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-7 h-7 transition-transform duration-300 group-hover:rotate-12" />
      {isHovered && (
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-gray-900 text-white px-4 py-2 rounded-lg whitespace-nowrap text-sm font-medium animate-fade-in shadow-lg">
          Chat with us on WhatsApp
        </span>
      )}
      <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-ping"></span>
      <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full"></span>
    </button>
  );
};

export default WhatsAppButton;
