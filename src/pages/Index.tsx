import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Heart, Sparkles, ImageIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import FloatingElements from "@/components/FloatingElements";
import MusicPlayer from "@/components/MusicPlayer";
import Footer from "@/components/Footer";
import IntroScreen from "@/components/IntroScreen";
import ShareButton from "@/components/ShareButton";

const Index = () => {
  const observerRef = useRef<IntersectionObserver | null>(null);
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll(".observe-fade");
    elements.forEach((el) => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, [showIntro]);

  if (showIntro) {
    return <IntroScreen onComplete={() => setShowIntro(false)} />;
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <FloatingElements />
      <MusicPlayer />
      <ShareButton />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/30 to-background z-0" />
        <div className="container max-w-5xl mx-auto text-center relative z-10">
          <div className="mb-8 inline-block">
            <Sparkles className="w-16 h-16 text-primary animate-float mx-auto" />
          </div>
          <h1 className="text-6xl md:text-8xl font-bold mb-6 font-playfair text-gradient">
            Happy Birthday, Dad!
          </h1>
          <div className="flex items-center justify-center gap-4 mb-8">
            <Heart className="w-8 h-8 text-accent fill-accent animate-float" />
            <Heart className="w-6 h-6 text-accent fill-accent animate-float" style={{ animationDelay: "0.5s" }} />
            <Heart className="w-8 h-8 text-accent fill-accent animate-float" style={{ animationDelay: "1s" }} />
          </div>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto font-light mb-12">
            Wishing you a day as amazing as you are. On behalf of your children, we celebrate you and all the love you give.
          </p>
          <Link to="/gallery">
            <Button 
              size="lg" 
              className="text-lg px-8 py-6 bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-all duration-300 hover:scale-105 shadow-lg"
            >
              <ImageIcon className="w-5 h-5 mr-2" />
              View Photos
            </Button>
          </Link>
        </div>
      </section>

      {/* Message Section */}
      <section className="py-20 px-4 relative z-10">
        <div className="container max-w-4xl mx-auto">
          <Card className="observe-fade opacity-0 p-8 md:p-12 backdrop-blur-sm bg-card/80 border-2 border-primary/20" style={{ boxShadow: "var(--shadow-warm)" }}>
            <div className="text-center space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold font-playfair text-secondary mb-6">
                Thank You for Everything
              </h2>
              <div className="space-y-4 text-lg md:text-xl text-foreground/90 leading-relaxed">
                <p>
                  Dad, you're not just our father, you're our hero, our mentor, and one of our greatest inspiration and motiavtion.
                </p>
                <p>
                  Every lesson you've taught us, every sacrifice you've made, and every moment we've shared
                  has shaped us into who we are today.
                </p>
                <p className="text-primary font-semibold text-2xl">
                  You're the best dad anyone could ask for.
                </p>
                <p>
                  Here's to your special day, and to many more years of laughter, love, and unforgettable memories together.
                </p>
                <p className="text-center text-lg font-semibold text-primary italic">
                  Precious, Nnamdi, Nneoma, Lucky and Prosper
                </p>
              </div>
              <div className="pt-6">
                <Heart className="w-12 h-12 text-accent fill-accent mx-auto animate-float" />
              </div>
            </div>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
