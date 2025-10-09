import { Share2, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";

const ShareButton = () => {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const url = window.location.origin;
    
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast({
        title: "Link copied!",
        description: "Share this special birthday message on behalf of his children",
      });
      
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast({
        title: "Failed to copy",
        description: "Please try again",
        variant: "destructive",
      });
    }
  };

  return (
    <Button
      onClick={handleShare}
      size="lg"
      variant="outline"
      className="fixed top-8 right-8 z-40 border-2 border-primary/30 hover:bg-primary/10 backdrop-blur-sm bg-background/80"
    >
      {copied ? (
        <>
          <Check className="w-5 h-5 mr-2" />
          Copied!
        </>
      ) : (
        <>
          <Share2 className="w-5 h-5 mr-2" />
          Share
        </>
      )}
    </Button>
  );
};

export default ShareButton;
