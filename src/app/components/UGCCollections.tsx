import { motion } from 'motion/react';
import { MapPin, Heart, BadgeCheck, User, MoreVertical } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Photo {
  id: number;
  url: string;
  user: string;
  avatar?: string;
  likes: number;
  location: string;
  verified: boolean;
}

interface UGCCollectionsProps {
  photos: Photo[];
}

export function UGCCollections({ photos }: UGCCollectionsProps) {
  return (
    <div className="space-y-6">
      <div className="px-6">
        <h3 className="text-xl mb-1">Community Photos</h3>
        <p className="text-sm text-muted-foreground">
          Real food experiences from our community
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 px-6">
        {photos.map((photo, index) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="group relative aspect-[3/4] rounded-3xl overflow-hidden bg-gray-100 shadow-md"
          >
            {/* Photo */}
            <ImageWithFallback
              src={photo.url}
              alt={`Photo by ${photo.user}`}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/70" />

            {/* Verified Badge - Top */}
            {photo.verified && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.1 + 0.3 }}
                className="absolute top-3 left-3 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md flex items-center gap-1.5 shadow-lg"
              >
                <BadgeCheck className="w-4 h-4 text-secondary fill-secondary" />
                <span className="text-xs">Verified Location</span>
              </motion.div>
            )}

            {/* More Options */}
            <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <MoreVertical className="w-4 h-4 text-white" />
            </button>

            {/* User Info & Location - Bottom */}
            <div className="absolute bottom-0 left-0 right-0 p-4 space-y-2">
              {/* Location */}
              <div className="flex items-center gap-1.5 text-white/90 mb-2">
                <MapPin className="w-3.5 h-3.5" />
                <span className="text-xs">{photo.location}</span>
              </div>

              {/* User Info */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center overflow-hidden border-2 border-white">
                    {photo.avatar ? (
                      <img
                        src={photo.avatar}
                        alt={photo.user}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <User className="w-4 h-4 text-white" />
                    )}
                  </div>
                  <span className="text-xs text-white">{photo.user}</span>
                </div>

                {/* Likes */}
                <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-md">
                  <Heart className="w-3.5 h-3.5 text-white fill-white" />
                  <span className="text-xs text-white">{photo.likes}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Add Photo CTA */}
      <div className="px-6">
        <motion.button
          whileTap={{ scale: 0.98 }}
          className="w-full h-16 rounded-3xl border-2 border-dashed border-primary/30 bg-primary/5 flex items-center justify-center gap-2 text-primary"
        >
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-xl">📸</span>
          </div>
          <span>Share your food moment</span>
        </motion.button>
      </div>
    </div>
  );
}
