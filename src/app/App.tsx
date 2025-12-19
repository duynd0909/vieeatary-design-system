import { useState } from 'react';
import { VerticalCarousel } from './components/VerticalCarousel';
import { GamificationUI } from './components/GamificationUI';
import { UGCCollections } from './components/UGCCollections';
import { BottomNav } from './components/BottomNav';
import { SearchHeader } from './components/SearchHeader';
import { CategoryChips } from './components/CategoryChips';
import { ComponentLibrary } from './components/ComponentLibrary';
import { Library } from 'lucide-react';

const mockRestaurants = [
  {
    id: 1,
    name: 'Phở Hà Nội',
    image: 'https://images.unsplash.com/photo-1590420882553-4f9150b71f92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWV0bmFtZXNlJTIwcGhvJTIwbm9vZGxlc3xlbnwxfHx8fDE3NjYxMTA0NzV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.8,
    priceLevel: 1,
    category: 'Vietnamese Noodles',
    location: 'Old Quarter, Hanoi',
  },
  {
    id: 2,
    name: 'Bánh Mì 25',
    image: 'https://images.unsplash.com/photo-1599719455360-ff0be7c4dd06?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYW5oJTIwbWklMjBzYW5kd2ljaHxlbnwxfHx8fDE3NjYwNDUyOTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.9,
    priceLevel: 1,
    category: 'Street Food',
    location: 'District 1, Ho Chi Minh',
  },
  {
    id: 3,
    name: 'Gỏi Cuốn Station',
    image: 'https://images.unsplash.com/photo-1656945843375-207bb6e47750?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWV0bmFtZXNlJTIwc3ByaW5nJTIwcm9sbHN8ZW58MXx8fHwxNzY2MDUxOTE4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.7,
    priceLevel: 2,
    category: 'Fresh Rolls',
    location: 'Da Nang City',
  },
  {
    id: 4,
    name: 'Cà Phê Sài Gòn',
    image: 'https://images.unsplash.com/photo-1471922597728-92f81bfe2445?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWV0bmFtZXNlJTIwY29mZmVlfGVufDF8fHx8MTc2NjAyNjM0Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.6,
    priceLevel: 2,
    category: 'Coffee & Dessert',
    location: 'Nguyen Hue, HCMC',
  },
  {
    id: 5,
    name: 'Bún Chả Hương Liên',
    image: 'https://images.unsplash.com/photo-1763703544688-2ac7839b0659?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWV0bmFtZXNlJTIwYnVuJTIwY2hhfGVufDF8fHx8MTc2NjExMDQ3N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.9,
    priceLevel: 2,
    category: 'Grilled Specialties',
    location: 'Le Van Huu, Hanoi',
  },
];

const mockChallenges = [
  {
    id: 1,
    name: 'Phở Master',
    description: 'Try 10 different Phở restaurants',
    progress: 7,
    total: 10,
    reward: '50 points + Special Badge',
    icon: 'flame' as const,
  },
  {
    id: 2,
    name: 'Street Food Explorer',
    description: 'Discover 5 street food vendors',
    progress: 5,
    total: 5,
    reward: '100 points',
    icon: 'trophy' as const,
  },
  {
    id: 3,
    name: 'Coffee Connoisseur',
    description: 'Visit 8 different coffee shops',
    progress: 3,
    total: 8,
    reward: '75 points',
    icon: 'star' as const,
  },
];

const mockBadges = [
  { id: 1, name: 'Phở Master', description: 'Tried 10 Phở places', earned: true, level: 3 },
  { id: 2, name: 'Bánh Mì Pro', description: 'Tried 15 Bánh Mì', earned: true, level: 2 },
  { id: 3, name: 'Coffee Lover', description: 'Visited 10 cafes', earned: true, level: 1 },
  { id: 4, name: 'Spring Roll Expert', description: 'Tried 20 rolls', earned: false, level: 0 },
  { id: 5, name: 'Street Food King', description: 'Tried 50 vendors', earned: false, level: 0 },
  { id: 6, name: 'Bún Chả Boss', description: 'Tried 8 places', earned: false, level: 0 },
];

const mockPhotos = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1590420882553-4f9150b71f92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWV0bmFtZXNlJTIwcGhvJTIwbm9vZGxlc3xlbnwxfHx8fDE3NjYxMTA0NzV8MA&ixlib=rb-4.1.0&q=80&w=400',
    user: 'Minh Nguyen',
    likes: 234,
    location: 'Phở Hà Nội, Hanoi',
    verified: true,
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1599719455360-ff0be7c4dd06?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYW5oJTIwbWklMjBzYW5kd2ljaHxlbnwxfHx8fDE3NjYwNDUyOTN8MA&ixlib=rb-4.1.0&q=80&w=400',
    user: 'Linh Tran',
    likes: 189,
    location: 'Bánh Mì 25, HCMC',
    verified: true,
  },
  {
    id: 3,
    url: 'https://images.unsplash.com/photo-1656945843375-207bb6e47750?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWV0bmFtZXNlJTIwc3ByaW5nJTIwcm9sbHN8ZW58MXx8fHwxNzY2MDUxOTE4fDA&ixlib=rb-4.1.0&q=80&w=400',
    user: 'Hùng Lê',
    likes: 156,
    location: 'Gỏi Cuốn Station, Da Nang',
    verified: false,
  },
  {
    id: 4,
    url: 'https://images.unsplash.com/photo-1471922597728-92f81bfe2445?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWV0bmFtZXNlJTIwY29mZmVlfGVufDF8fHx8MTc2NjAyNjM0Nnww&ixlib=rb-4.1.0&q=80&w=400',
    user: 'Anh Vo',
    likes: 302,
    location: 'Cà Phê Sài Gòn',
    verified: true,
  },
  {
    id: 5,
    url: 'https://images.unsplash.com/photo-1746003668321-d400319650ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMHJlc3RhdXJhbnQlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjYxMTA0NzZ8MA&ixlib=rb-4.1.0&q=80&w=400',
    user: 'Thu Pham',
    likes: 178,
    location: 'Saigon Downtown',
    verified: false,
  },
  {
    id: 6,
    url: 'https://images.unsplash.com/photo-1763703544688-2ac7839b0659?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWV0bmFtZXNlJTIwYnVuJTIwY2hhfGVufDF8fHx8MTc2NjExMDQ3N3ww&ixlib=rb-4.1.0&q=80&w=400',
    user: 'Quang Dao',
    likes: 267,
    location: 'Bún Chả Hương Liên',
    verified: true,
  },
];

const categories = [
  { id: 'all', name: 'All', emoji: '🍜' },
  { id: 'pho', name: 'Phở', emoji: '🥢' },
  { id: 'banh-mi', name: 'Bánh Mì', emoji: '🥖' },
  { id: 'street', name: 'Street Food', emoji: '🍢' },
  { id: 'coffee', name: 'Coffee', emoji: '☕' },
  { id: 'dessert', name: 'Desserts', emoji: '🍮' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Mobile Container */}
      <div className="max-w-md mx-auto bg-background min-h-screen relative">
        {/* Home - Vertical Carousel */}
        {activeTab === 'home' && (
          <div className="h-screen">
            <VerticalCarousel restaurants={mockRestaurants} />
          </div>
        )}

        {/* Search */}
        {activeTab === 'search' && (
          <div>
            <SearchHeader />
            <CategoryChips categories={categories} />
            <div className="px-6 py-8">
              <UGCCollections photos={mockPhotos} />
            </div>
          </div>
        )}

        {/* Camera - Placeholder */}
        {activeTab === 'camera' && (
          <div className="h-screen flex items-center justify-center px-6">
            <div className="text-center">
              <div className="w-32 h-32 mx-auto mb-6 rounded-[2rem] bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center">
                <span className="text-6xl">📸</span>
              </div>
              <h2 className="text-2xl mb-3">Capture Your Experience</h2>
              <p className="text-muted-foreground mb-6">
                Share amazing food moments with the community
              </p>
              <button className="px-8 py-4 rounded-2xl bg-gradient-to-r from-primary to-primary/80 text-white">
                Open Camera
              </button>
            </div>
          </div>
        )}

        {/* Challenges */}
        {activeTab === 'challenges' && (
          <div className="py-8">
            <div className="px-6 mb-8">
              <h1 className="text-3xl mb-2">Your Journey</h1>
              <p className="text-muted-foreground">
                Complete challenges and earn rewards
              </p>
            </div>
            <GamificationUI challenges={mockChallenges} badges={mockBadges} />
          </div>
        )}

        {/* Profile */}
        {activeTab === 'profile' && (
          <div className="py-8">
            <div className="px-6 mb-8 text-center">
              <div className="w-24 h-24 mx-auto mb-4 rounded-[2rem] bg-gradient-to-br from-secondary to-secondary/70 flex items-center justify-center shadow-xl">
                <span className="text-5xl">👤</span>
              </div>
              <h2 className="text-2xl mb-1">Food Explorer</h2>
              <p className="text-muted-foreground">Level 12 • 2,450 points</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 px-6 mb-8">
              <div className="bg-white rounded-3xl p-4 text-center shadow-sm">
                <p className="text-2xl mb-1">47</p>
                <p className="text-xs text-muted-foreground">Restaurants</p>
              </div>
              <div className="bg-white rounded-3xl p-4 text-center shadow-sm">
                <p className="text-2xl mb-1">23</p>
                <p className="text-xs text-muted-foreground">Photos</p>
              </div>
              <div className="bg-white rounded-3xl p-4 text-center shadow-sm">
                <p className="text-2xl mb-1">8</p>
                <p className="text-xs text-muted-foreground">Badges</p>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="px-6">
              <h3 className="text-xl mb-4">Recent Activity</h3>
              <div className="space-y-3">
                {mockPhotos.slice(0, 3).map((photo) => (
                  <div
                    key={photo.id}
                    className="bg-white rounded-2xl p-4 flex items-center gap-4 shadow-sm"
                  >
                    <img
                      src={photo.url}
                      alt={photo.location}
                      className="w-16 h-16 rounded-xl object-cover"
                    />
                    <div className="flex-1">
                      <p className="mb-1">{photo.location}</p>
                      <p className="text-sm text-muted-foreground">
                        {photo.likes} likes
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Component Library */}
        {activeTab === 'library' && (
          <ComponentLibrary />
        )}

        {/* Bottom Navigation */}
        <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </div>
  );
}