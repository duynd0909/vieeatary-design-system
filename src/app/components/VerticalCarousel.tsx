import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Bookmark, MapPin, Star, DollarSign } from 'lucide-react';

interface Restaurant {
  id: number;
  name: string;
  image: string;
  rating: number;
  priceLevel: number;
  category: string;
  location: string;
  liked?: boolean;
  saved?: boolean;
}

interface VerticalCarouselProps {
  restaurants: Restaurant[];
}

export function VerticalCarousel({ restaurants }: VerticalCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const [likedStates, setLikedStates] = useState<Record<number, boolean>>({});
  const [savedStates, setSavedStates] = useState<Record<number, boolean>>({});

  const currentRestaurant = restaurants[currentIndex];

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % restaurants.length);
  };

  const handlePrevious = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + restaurants.length) % restaurants.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientY);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.touches[0].clientY);
  };

  const handleTouchEnd = () => {
    if (touchStart - touchEnd > 100) {
      handleNext();
    }
    if (touchStart - touchEnd < -100) {
      handlePrevious();
    }
  };

  const toggleLike = () => {
    setLikedStates((prev) => ({
      ...prev,
      [currentRestaurant.id]: !prev[currentRestaurant.id],
    }));
  };

  const toggleSave = () => {
    setSavedStates((prev) => ({
      ...prev,
      [currentRestaurant.id]: !prev[currentRestaurant.id],
    }));
  };

  const variants = {
    enter: (direction: number) => ({
      y: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      y: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      y: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  return (
    <div 
      className="relative w-full h-screen overflow-hidden rounded-[2rem] bg-black"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={currentIndex}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            y: { type: 'spring', stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 },
          }}
          className="absolute inset-0"
        >
          {/* Background Image */}
          <img
            src={currentRestaurant.image}
            alt={currentRestaurant.name}
            className="w-full h-full object-cover"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80" />

          {/* Bottom Text Overlay */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="absolute bottom-0 left-0 right-0 p-6 pb-8"
            style={{
              background: 'linear-gradient(to bottom, rgba(0,0,0,0), rgba(0,0,0,0.9))',
              backdropFilter: 'blur(10px)',
            }}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1 pr-4">
                <div className="inline-block px-3 py-1 rounded-full bg-accent/90 backdrop-blur-sm mb-2">
                  <span className="text-xs text-foreground">{currentRestaurant.category}</span>
                </div>
                <h2 className="text-white text-2xl mb-2">{currentRestaurant.name}</h2>
                <div className="flex items-center gap-1 text-white/80 mb-1">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{currentRestaurant.location}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* Rating */}
              <div className="flex items-center gap-1 bg-white/20 backdrop-blur-md px-3 py-2 rounded-2xl">
                <Star className="w-5 h-5 fill-accent text-accent" />
                <span className="text-white">{currentRestaurant.rating}</span>
              </div>

              {/* Price Level */}
              <div className="flex items-center gap-1 bg-white/20 backdrop-blur-md px-3 py-2 rounded-2xl">
                {[...Array(currentRestaurant.priceLevel)].map((_, i) => (
                  <DollarSign key={i} className="w-4 h-4 text-secondary" />
                ))}
                {[...Array(3 - currentRestaurant.priceLevel)].map((_, i) => (
                  <DollarSign key={i} className="w-4 h-4 text-white/30" />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Action Dock */}
          <div className="absolute right-4 bottom-32 flex flex-col gap-4">
            {/* Like Button */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={toggleLike}
              className={`w-14 h-14 rounded-full backdrop-blur-xl flex items-center justify-center transition-all ${
                likedStates[currentRestaurant.id]
                  ? 'bg-primary text-white shadow-lg shadow-primary/50'
                  : 'bg-white/25 text-white hover:bg-white/35'
              }`}
            >
              <Heart
                className={`w-6 h-6 ${likedStates[currentRestaurant.id] ? 'fill-current' : ''}`}
              />
            </motion.button>

            {/* Save Button */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={toggleSave}
              className={`w-14 h-14 rounded-full backdrop-blur-xl flex items-center justify-center transition-all ${
                savedStates[currentRestaurant.id]
                  ? 'bg-accent text-foreground shadow-lg shadow-accent/50'
                  : 'bg-white/25 text-white hover:bg-white/35'
              }`}
            >
              <Bookmark
                className={`w-6 h-6 ${savedStates[currentRestaurant.id] ? 'fill-current' : ''}`}
              />
            </motion.button>

            {/* Map Button */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="w-14 h-14 rounded-full bg-white/25 backdrop-blur-xl flex items-center justify-center text-white hover:bg-white/35 transition-all"
            >
              <MapPin className="w-6 h-6" />
            </motion.button>
          </div>

          {/* Progress Indicator */}
          <div className="absolute top-4 left-0 right-0 flex justify-center gap-1 px-4">
            {restaurants.map((_, index) => (
              <div
                key={index}
                className={`h-1 rounded-full flex-1 max-w-[40px] transition-all ${
                  index === currentIndex ? 'bg-white' : 'bg-white/30'
                }`}
              />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
