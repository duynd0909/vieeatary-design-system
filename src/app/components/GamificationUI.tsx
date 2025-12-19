import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Star, Flame, Award, X, Sparkles } from 'lucide-react';
import { Progress } from './ui/progress';

interface Challenge {
  id: number;
  name: string;
  description: string;
  progress: number;
  total: number;
  reward: string;
  icon: 'trophy' | 'star' | 'flame';
}

interface Badge {
  id: number;
  name: string;
  description: string;
  earned: boolean;
  level: number;
}

interface GamificationUIProps {
  challenges?: Challenge[];
  badges?: Badge[];
}

const iconMap = {
  trophy: Trophy,
  star: Star,
  flame: Flame,
};

export function GamificationUI({ challenges = [], badges = [] }: GamificationUIProps) {
  const [showCompletionPopup, setShowCompletionPopup] = useState(false);
  const [completedChallenge, setCompletedChallenge] = useState<Challenge | null>(null);

  const handleChallengeComplete = (challenge: Challenge) => {
    setCompletedChallenge(challenge);
    setShowCompletionPopup(true);
  };

  return (
    <div className="space-y-6">
      {/* Challenges Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 px-6">
          <Flame className="w-6 h-6 text-primary" />
          <h3 className="text-xl">Food Challenges</h3>
        </div>

        <div className="space-y-3 px-6">
          {challenges.map((challenge) => {
            const Icon = iconMap[challenge.icon];
            const progressPercent = (challenge.progress / challenge.total) * 100;
            const isComplete = challenge.progress >= challenge.total;

            return (
              <motion.div
                key={challenge.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                      isComplete
                        ? 'bg-gradient-to-br from-accent to-accent/70'
                        : 'bg-gradient-to-br from-primary to-primary/70'
                    }`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="mb-1">{challenge.name}</h4>
                    <p className="text-sm text-muted-foreground">{challenge.description}</p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="relative h-3 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${progressPercent}%` }}
                      transition={{ duration: 0.6, ease: 'easeOut' }}
                      className={`h-full rounded-full ${
                        isComplete
                          ? 'bg-gradient-to-r from-secondary to-secondary/80'
                          : 'bg-gradient-to-r from-primary to-primary/80'
                      }`}
                    />
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-muted-foreground">
                      {challenge.progress}/{challenge.total} completed
                    </span>
                    <span className="text-xs bg-accent/20 text-accent-foreground px-2 py-1 rounded-full">
                      {challenge.reward}
                    </span>
                  </div>
                </div>

                {isComplete && (
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleChallengeComplete(challenge)}
                    className="w-full mt-3 bg-gradient-to-r from-secondary to-secondary/80 text-white py-3 rounded-2xl flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-5 h-5" />
                    <span>Claim Reward</span>
                  </motion.button>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Badges Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 px-6">
          <Award className="w-6 h-6 text-secondary" />
          <h3 className="text-xl">Your Achievements</h3>
        </div>

        <div className="grid grid-cols-3 gap-4 px-6">
          {badges.map((badge) => (
            <motion.div
              key={badge.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              whileTap={{ scale: 0.95 }}
              className={`relative aspect-square rounded-3xl p-4 flex flex-col items-center justify-center ${
                badge.earned
                  ? 'bg-gradient-to-br from-accent to-accent/60 shadow-lg shadow-accent/30'
                  : 'bg-gray-100'
              }`}
            >
              {/* 3D Badge Effect */}
              <div
                className={`w-16 h-16 rounded-full flex items-center justify-center mb-2 ${
                  badge.earned
                    ? 'bg-white shadow-xl'
                    : 'bg-gray-200'
                }`}
                style={{
                  transform: badge.earned ? 'translateZ(20px)' : 'none',
                  boxShadow: badge.earned
                    ? '0 10px 30px rgba(0,0,0,0.2), inset 0 -2px 10px rgba(0,0,0,0.1)'
                    : 'none',
                }}
              >
                <Trophy
                  className={`w-8 h-8 ${
                    badge.earned ? 'text-accent' : 'text-gray-400'
                  }`}
                />
              </div>

              <p
                className={`text-xs text-center ${
                  badge.earned ? 'text-foreground' : 'text-gray-400'
                }`}
              >
                {badge.name}
              </p>

              {badge.earned && (
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs">
                  {badge.level}
                </div>
              )}

              {!badge.earned && (
                <div className="absolute inset-0 bg-white/50 rounded-3xl flex items-center justify-center backdrop-blur-sm">
                  <span className="text-2xl">🔒</span>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Completion Popup */}
      <AnimatePresence>
        {showCompletionPopup && completedChallenge && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-6"
            onClick={() => setShowCompletionPopup(false)}
          >
            <motion.div
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              transition={{ type: 'spring', damping: 20 }}
              className="bg-white rounded-[2rem] p-8 max-w-sm w-full relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Confetti Animation */}
              <div className="absolute inset-0 overflow-hidden rounded-[2rem] pointer-events-none">
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ y: -20, x: Math.random() * 300, opacity: 1 }}
                    animate={{
                      y: 400,
                      x: Math.random() * 300,
                      rotate: Math.random() * 360,
                      opacity: 0,
                    }}
                    transition={{ duration: 2, delay: Math.random() * 0.5 }}
                    className="absolute w-3 h-3 rounded-full"
                    style={{
                      backgroundColor: ['#EF4444', '#10B981', '#FBBF24'][i % 3],
                    }}
                  />
                ))}
              </div>

              {/* Close Button */}
              <button
                onClick={() => setShowCompletionPopup(false)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Content */}
              <div className="text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring', damping: 10 }}
                  className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-accent to-accent/60 flex items-center justify-center shadow-2xl"
                >
                  <Sparkles className="w-12 h-12 text-white" />
                </motion.div>

                <h3 className="text-2xl mb-2">Challenge Complete! 🎉</h3>
                <p className="text-muted-foreground mb-6">
                  You've completed "{completedChallenge.name}"
                </p>

                <div className="bg-gradient-to-r from-secondary/10 to-accent/10 rounded-2xl p-4 mb-6">
                  <p className="text-sm text-muted-foreground mb-1">You earned:</p>
                  <p className="text-xl text-secondary">{completedChallenge.reward}</p>
                </div>

                <button
                  onClick={() => setShowCompletionPopup(false)}
                  className="w-full bg-gradient-to-r from-primary to-primary/80 text-white py-4 rounded-2xl"
                >
                  Awesome!
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
