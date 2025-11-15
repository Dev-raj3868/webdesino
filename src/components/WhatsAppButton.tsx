import { MessageCircle } from "lucide-react";
import { Button } from "./ui/button";

const WhatsAppButton = () => {
  const phoneNumber = "919999999999"; // Replace with actual WhatsApp number
  const message = "Hi! I'm interested in your services.";
  
  const handleWhatsAppClick = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <Button
      onClick={handleWhatsAppClick}
      className="fixed bottom-6 left-6 z-50 w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20BA5A] text-white shadow-elegant hover:shadow-hover transition-all ripple animate-bounce-attention"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle size={24} fill="currentColor" />
    </Button>
  );
};

export default WhatsAppButton;
