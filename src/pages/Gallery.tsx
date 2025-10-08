import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, PartyPopper } from "lucide-react";
import { Button } from "@/components/ui/button";
import FloatingElements from "@/components/FloatingElements";
import MusicPlayer from "@/components/MusicPlayer";
import ShareButton from "@/components/ShareButton";
import Footer from "@/components/Footer";
import Lightbox from "@/components/Lightbox";
const modules = import.meta.glob('../assets/*.{jpg,jpeg,png,webp}', { eager: true }) as Record<string, { default: string }>;
const photos: string[] = Object.keys(modules)
  .sort() 
  .map((key) => modules[key].default);


const Gallery = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const observerRef = useRef<IntersectionObserver | null>(null);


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
  }, []);

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % photos.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <FloatingElements />
      <MusicPlayer />
      <ShareButton />

      <section className="py-20 px-4 relative z-10">
        <div className="container max-w-6xl mx-auto">
          <div className="mb-12 flex items-center justify-between flex-wrap gap-4">
            <Link to="/">
              <Button variant="outline" size="lg" className="border-2 border-primary/30 hover:bg-primary/10">
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back Home
              </Button>
            </Link>
            <div className="flex items-center gap-3">
              <PartyPopper className="w-8 h-8 text-accent animate-float" />
              <h1 className="text-4xl md:text-5xl font-bold font-playfair text-secondary">
                Dad's Gallery 🎉
              </h1>
              <PartyPopper className="w-8 h-8 text-accent animate-float" style={{ animationDelay: "0.5s" }} />
            </div>
            <div className="w-[140px]" /> {/* Spacer for alignment */}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[200px]">
            {photos.map((photo, index) => (
              <div
                key={index}
                className={`observe-fade opacity-0 group relative overflow-hidden rounded-2xl cursor-pointer transition-all duration-300 hover:shadow-2xl hover:ring-4 hover:ring-primary/50`}
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => openLightbox(index)}
              >
                <img
                  src={photo}
                  alt={`Cherished memory ${index + 1}`}
                  className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110 group-hover:brightness-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                  <span className="text-primary-foreground text-lg font-semibold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">View Full</span>
                </div>
                <div className="absolute inset-0 ring-2 ring-primary/0 group-hover:ring-primary/60 transition-all duration-300 rounded-2xl" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />

      {lightboxOpen && (
        <Lightbox
          images={photos}
          currentIndex={currentImageIndex}
          onClose={closeLightbox}
          onNext={nextImage}
          onPrev={prevImage}
        />
      )}
    </div>
  );
};

export default Gallery;
