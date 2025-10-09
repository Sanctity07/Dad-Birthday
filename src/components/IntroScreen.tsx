import { useEffect, useState } from "react";
import { PartyPopper } from "lucide-react";

interface IntroScreenProps {
  onComplete: () => void;
}

const IntroScreen = ({ onComplete }: IntroScreenProps) => {
  const [confetti, setConfetti] = useState<Array<{ id: number; left: number; delay: number; duration: number }>>([]);

  useEffect(() => {
    // Generate confetti
    const confettiArray = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 0.5,
      duration: 2 + Math.random() * 1,
    }));
    setConfetti(confettiArray);

    // Auto-transition after 3 seconds
    const timer = setTimeout(() => {
      onComplete();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-primary via-accent to-secondary flex items-center justify-center overflow-hidden">
      {/* Confetti */}
      {confetti.map((item) => (
        <div
          key={item.id}
          className="absolute w-3 h-3 rounded-full animate-fade-in-up"
          style={{
            left: `${item.left}%`,
            top: "-20px",
            backgroundColor: `hsl(${Math.random() * 360}, 70%, 60%)`,
            animation: `confetti-fall ${item.duration}s ease-in forwards`,
            animationDelay: `${item.delay}s`,
          }}
        />
      ))}

      {/* Main content */}
      <div className="text-center space-y-6 animate-fade-in-up px-4">
        <PartyPopper className="w-24 h-24 mx-auto text-primary-foreground animate-float" />
        <h1 className="text-5xl md:text-7xl font-bold font-playfair text-primary-foreground">
          🎉 Happy Birthday, Dad! 🎉
        </h1>
        <p className="mt-2 text-lg md:text-xl text-primary-foreground/90 font-medium">
          On behalf of your children, we celebrate you and all the love you give.
        </p>
        <div className="flex items-center justify-center gap-4">
          <div className="w-12 h-1 bg-primary-foreground/50 rounded-full animate-pulse" />
          <div className="w-16 h-1 bg-primary-foreground rounded-full animate-pulse" style={{ animationDelay: "0.2s" }} />
          <div className="w-12 h-1 bg-primary-foreground/50 rounded-full animate-pulse" style={{ animationDelay: "0.4s" }} />
        </div>
      </div>

      <style>{`
        @keyframes confetti-fall {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default IntroScreen;
