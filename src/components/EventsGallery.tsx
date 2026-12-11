import { useEffect, useRef, useState } from 'react';
import { X, Home, ExternalLink, Maximize2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/ui/section-heading';
import { Button } from '@/components/ui/button';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';
import eventImage1 from '@/assets/event-gallery-1.jpg';

const EventsGallery = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const sectionRef = useRef(null);
  const { scrollToTop: smoothScrollToTop } = useSmoothScroll();

  const galleryImages = [
    {
      src: eventImage1,
      alt: "AI/ML Workshop Session",
      title: "Deep Learning Workshop 2024"
    },
    {
      src: eventImage1, // Reusing for demo - in real app would have different images
      alt: "Computer Vision Project Demo",
      title: "Computer Vision Hackathon"
    },
    {
      src: eventImage1,
      alt: "Team Collaboration Session",
      title: "AI Ethics Symposium"
    },
    {
      src: eventImage1,
      alt: "Guest Speaker Presentation",
      title: "Industry Expert Talk"
    },
    {
      src: eventImage1,
      alt: "Student Project Showcase",
      title: "Project Exhibition Day"
    },
    {
      src: eventImage1,
      alt: "Coding Competition",
      title: "Neural Network Challenge"
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const openLightbox = (imageSrc: string) => {
    setLightboxImage(imageSrc);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxImage(null);
    document.body.style.overflow = 'unset';
  };

  const handleScrollToTop = () => {
    smoothScrollToTop();
  };

  const openMorePics = () => {
    window.open('https://photos.google.com/share/your-gallery-link', '_blank');
  };

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeLightbox();
      }
    };

    if (lightboxImage) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [lightboxImage]);

  return (
    <>
      <section id="gallery" ref={sectionRef} className="py-28 px-4 relative">
        <div className="max-w-6xl mx-auto relative z-10">
          <SectionHeading eyebrow="Moments" title="Events Gallery" subtitle="Capturing moments from our AI/ML journey." />

          <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[11rem] md:auto-rows-[13rem] gap-4">
            {galleryImages.map((image, index) => {
              const span = index === 0 ? 'md:col-span-2 md:row-span-2' : index === 3 ? 'md:col-span-2' : '';
              return (
                <motion.button
                  key={index}
                  type="button"
                  initial={{ opacity: 0, scale: 0.92 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, delay: index * 0.07 }}
                  onClick={() => openLightbox(image.src)}
                  className={`group relative overflow-hidden rounded-3xl border border-white/10 text-left ${span}`}
                >
                  <img src={image.src} alt={image.alt} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-70 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                    <p className="font-orbitron text-sm font-semibold text-white">{image.title}</p>
                    <Maximize2 className="h-4 w-4 text-white/70 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </motion.button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-12">
            <Button onClick={openMorePics} className="bg-primary text-white hover:opacity-90 font-jetbrains font-semibold px-8 py-6 rounded-xl flex items-center gap-3">
              <ExternalLink className="w-5 h-5" /> View More Pictures
            </Button>
            <Button onClick={handleScrollToTop} variant="outline" className="border-border bg-white text-foreground hover:bg-secondary font-jetbrains font-semibold px-8 py-6 rounded-xl flex items-center gap-3">
              <Home className="w-5 h-5" /> Back to Home
            </Button>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div 
          className="fixed inset-0 bg-deep-space/95 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
          onClick={closeLightbox}
        >
          <div className="relative max-w-4xl max-h-full">
            <button
              onClick={closeLightbox}
              className="absolute -top-12 right-0 text-white hover:text-cyber-blue transition-colors duration-200 z-10"
            >
              <X className="w-8 h-8" />
            </button>
            <img 
              src={lightboxImage} 
              alt="Gallery Image" 
              className="max-w-full max-h-[80vh] object-contain rounded-xl cyber-border animate-zoom-in"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default EventsGallery;