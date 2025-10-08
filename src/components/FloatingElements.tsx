import { Heart } from "lucide-react";

const FloatingElements = () => {
  const hearts = Array.from({ length: 12 }, (_, i) => i);
  const confetti = Array.from({ length: 20 }, (_, i) => i);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Floating Hearts */}
      {hearts.map((i) => (
        <Heart
          key={`heart-${i}`}
          className="absolute text-accent/20"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${20 + Math.random() * 30}px`,
            height: `${20 + Math.random() * 30}px`,
            animation: `float ${3 + Math.random() * 2}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 3}s`,
          }}
        />
      ))}
      
      {/* Floating Confetti */}
      {confetti.map((i) => (
        <div
          key={`confetti-${i}`}
          className="absolute rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${8 + Math.random() * 12}px`,
            height: `${8 + Math.random() * 12}px`,
            backgroundColor: `hsl(${Math.random() * 360}, 70%, 60%)`,
            opacity: 0.15,
            animation: `float-slow ${4 + Math.random() * 3}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 4}s`,
          }}
        />
      ))}
    </div>
  );
};

export default FloatingElements;
