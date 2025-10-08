import { Heart, Sparkles } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-12 px-4 relative z-10">
      <div className="container max-w-4xl mx-auto text-center">
        <div className="observe-fade opacity-0 space-y-4">
          <div className="inline-flex items-center gap-2 text-lg md:text-xl text-foreground/80">
            <span>Made by</span>
            <Heart className="w-6 h-6 text-accent fill-accent animate-float" />
          </div>
          <p className="text-2xl md:text-3xl font-bold font-playfair text-gradient">
            Lucky
          </p>
          <div className="pt-6 flex justify-center gap-2">
            <Sparkles className="w-5 h-5 text-primary animate-float" />
            <Sparkles className="w-4 h-4 text-primary animate-float" style={{ animationDelay: "0.5s" }} />
            <Sparkles className="w-5 h-5 text-primary animate-float" style={{ animationDelay: "1s" }} />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
