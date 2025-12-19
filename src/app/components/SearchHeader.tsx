import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, MapPin, SlidersHorizontal } from 'lucide-react';

interface SearchHeaderProps {
  location?: string;
}

export function SearchHeader({ location = 'Hanoi, Vietnam' }: SearchHeaderProps) {
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  return (
    <div className="sticky top-0 bg-background/80 backdrop-blur-xl z-30 px-6 py-4 border-b border-gray-200/50">
      <div className="flex items-center gap-3 mb-3">
        {/* Location */}
        <div className="flex items-center gap-2 flex-1">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center">
            <MapPin className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Location</p>
            <p className="text-sm">{location}</p>
          </div>
        </div>

        {/* User Avatar */}
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-secondary to-secondary/70 flex items-center justify-center overflow-hidden border-2 border-white shadow-md">
          <span className="text-xl">👤</span>
        </div>
      </div>

      {/* Search Bar */}
      <div className="flex items-center gap-2">
        <motion.div
          animate={{
            scale: isSearchFocused ? 1.02 : 1,
          }}
          className="flex-1 relative"
        >
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search restaurants, dishes..."
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setIsSearchFocused(false)}
            className="w-full h-14 pl-12 pr-4 rounded-2xl bg-white border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
          />
        </motion.div>

        {/* Filter Button */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          className="w-14 h-14 rounded-2xl bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/30"
        >
          <SlidersHorizontal className="w-5 h-5" />
        </motion.button>
      </div>
    </div>
  );
}
