import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface LightboxProps {
  images: string[];
  currentIndex: number;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

const Lightbox = ({ images, currentIndex, onClose, onNext, onPrev }: LightboxProps) => {
  return (
    <div className="fixed inset-0 z-50 bg-secondary/95 backdrop-blur-sm flex items-center justify-center p-4">
      <Button
        onClick={onClose}
        size="icon"
        variant="ghost"
        className="absolute top-4 right-4 text-primary-foreground hover:bg-primary/20"
        aria-label="Close lightbox"
      >
        <X className="w-6 h-6" />
      </Button>

      <Button
        onClick={onPrev}
        size="icon"
        variant="ghost"
        className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-foreground hover:bg-primary/20"
        aria-label="Previous image"
        disabled={images.length <= 1}
      >
        <ChevronLeft className="w-8 h-8" />
      </Button>

      <div className="max-w-6xl max-h-[90vh] w-full h-full flex items-center justify-center">
        <img
          src={images[currentIndex]}
          alt={`Gallery image ${currentIndex + 1}`}
          className="max-w-full max-h-full object-contain rounded-lg shadow-2xl animate-fade-in-up"
        />
      </div>

      <Button
        onClick={onNext}
        size="icon"
        variant="ghost"
        className="absolute right-4 top-1/2 -translate-y-1/2 text-primary-foreground hover:bg-primary/20"
        aria-label="Next image"
        disabled={images.length <= 1}
      >
        <ChevronRight className="w-8 h-8" />
      </Button>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-primary-foreground text-sm">
        {currentIndex + 1} / {images.length}
      </div>
    </div>
  );
};

export default Lightbox;
