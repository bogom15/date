import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, X, ChevronLeft, ChevronRight } from "lucide-react";
import { RomanticButton } from "@/components/ui/RomanticButton";
import { dateContent } from "@/config/dateContent";
import { cn } from "@/lib/utils";

interface GallerySectionProps {
  onNext: () => void;
}

export function GallerySection({ onNext }: GallerySectionProps) {
  const { gallery } = dateContent;
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);

  const handlePrev = () => {
    if (selectedPhoto !== null) {
      setSelectedPhoto(
        selectedPhoto === 0 ? gallery.photos.length - 1 : selectedPhoto - 1
      );
    }
  };

  const handleNext = () => {
    if (selectedPhoto !== null) {
      setSelectedPhoto(
        selectedPhoto === gallery.photos.length - 1 ? 0 : selectedPhoto + 1
      );
    }
  };

  return (
    <div className="min-h-screen romantic-gradient flex flex-col items-center justify-center px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl w-full text-center"
      >
        <h2 className="text-4xl font-serif font-semibold text-foreground mb-3">
          {gallery.title}
        </h2>
        <p className="text-muted-foreground mb-10">{gallery.subtitle}</p>

        {/* Photo Grid */}
        <div className="grid grid-cols-2 gap-4 mb-10">
          {gallery.photos.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-card-romantic cursor-pointer group"
              onClick={() => setSelectedPhoto(index)}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <p className="absolute bottom-3 left-3 right-3 text-primary-foreground text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {photo.caption}
              </p>
            </motion.div>
          ))}
        </div>

        <RomanticButton variant="default" size="lg" onClick={onNext}>
          See the Plan
          <ArrowRight className="w-4 h-4" />
        </RomanticButton>
      </motion.div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-foreground/90 backdrop-blur-md flex items-center justify-center p-6"
            onClick={() => setSelectedPhoto(null)}
          >
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-card/20 backdrop-blur-sm flex items-center justify-center text-primary-foreground hover:bg-card/30 transition-colors"
              onClick={() => setSelectedPhoto(null)}
            >
              <X className="w-5 h-5" />
            </motion.button>

            <button
              className="absolute left-4 md:left-8 w-10 h-10 rounded-full bg-card/20 backdrop-blur-sm flex items-center justify-center text-primary-foreground hover:bg-card/30 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <motion.div
              key={selectedPhoto}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={gallery.photos[selectedPhoto].src}
                alt={gallery.photos[selectedPhoto].alt}
                className="w-full rounded-2xl shadow-2xl"
              />
              <p className="text-center text-primary-foreground mt-4 font-medium">
                {gallery.photos[selectedPhoto].caption}
              </p>
            </motion.div>

            <button
              className="absolute right-4 md:right-8 w-10 h-10 rounded-full bg-card/20 backdrop-blur-sm flex items-center justify-center text-primary-foreground hover:bg-card/30 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
