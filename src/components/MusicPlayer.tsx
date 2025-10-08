import { useState, useRef, useEffect } from "react";
import { Music, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        toast({
          title: "Music paused",
          description: "Click to resume the birthday music",
        });
      } else {
        audioRef.current.play();
        toast({
          title: "Music playing ♪",
          description: "Enjoy the birthday celebration",
        });
      }
      setIsPlaying(!isPlaying);
    }
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.3;
    }
  }, []);

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <Button
        onClick={togglePlay}
        size="lg"
        className="rounded-full w-16 h-16 shadow-2xl bg-gradient-to-br from-primary to-accent hover:scale-110 transition-all duration-300 border-2 border-primary-foreground/20"
        aria-label={isPlaying ? "Pause music" : "Play music"}
      >
        {isPlaying ? (
          <Volume2 className="w-7 h-7 animate-pulse" />
        ) : (
          <Music className="w-7 h-7" />
        )}
      </Button>
      <audio
        ref={audioRef}
        loop
        src="https://assets.mixkit.co/music/preview/mixkit-happy-ukulele-acoustic-guitar-background-music-28.mp3"
      />
    </div>
  );
};

export default MusicPlayer;
