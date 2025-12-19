import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, Bookmark, MapPin, Star, Trophy, Flame, Award, 
  Search, SlidersHorizontal, Camera, User, Home, DollarSign,
  BadgeCheck, Sparkles, ChevronDown, X
} from 'lucide-react';
import { VerticalCarousel } from './VerticalCarousel';
import { GamificationUI } from './GamificationUI';
import { UGCCollections } from './UGCCollections';
import { CategoryChips } from './CategoryChips';
import { Progress } from './ui/progress';

interface Section {
  id: string;
  title: string;
  description: string;
}

const sections: Section[] = [
  { id: 'colors', title: 'Colors', description: 'Brand color palette' },
  { id: 'typography', title: 'Typography', description: 'Text styles and hierarchy' },
  { id: 'buttons', title: 'Buttons', description: 'Interactive button styles' },
  { id: 'cards', title: 'Cards', description: 'Content containers' },
  { id: 'badges', title: 'Badges & Chips', description: 'Labels and tags' },
  { id: 'icons', title: 'Icons', description: 'Icon library' },
  { id: 'forms', title: 'Form Elements', description: 'Inputs and controls' },
  { id: 'overlays', title: 'Glassmorphism', description: 'Glass overlay effects' },
  { id: 'carousel', title: 'Vertical Carousel', description: 'Full-screen discovery' },
  { id: 'gamification', title: 'Gamification', description: 'Challenges and badges' },
  { id: 'ugc', title: 'UGC Collections', description: 'User photo galleries' },
  { id: 'navigation', title: 'Navigation', description: 'Category chips and filters' },
];

const mockRestaurants = [
  {
    id: 1,
    name: 'Phở Hà Nội',
    image: 'https://images.unsplash.com/photo-1590420882553-4f9150b71f92?w=400',
    rating: 4.8,
    priceLevel: 1,
    category: 'Vietnamese Noodles',
    location: 'Old Quarter, Hanoi',
  },
  {
    id: 2,
    name: 'Bánh Mì 25',
    image: 'https://images.unsplash.com/photo-1599719455360-ff0be7c4dd06?w=400',
    rating: 4.9,
    priceLevel: 1,
    category: 'Street Food',
    location: 'District 1, Ho Chi Minh',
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
];

const mockBadges = [
  { id: 1, name: 'Phở Master', description: 'Tried 10 Phở places', earned: true, level: 3 },
  { id: 2, name: 'Bánh Mì Pro', description: 'Tried 15 Bánh Mì', earned: false, level: 0 },
];

const mockPhotos = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1590420882553-4f9150b71f92?w=300',
    user: 'Minh Nguyen',
    likes: 234,
    location: 'Phở Hà Nội, Hanoi',
    verified: true,
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1599719455360-ff0be7c4dd06?w=300',
    user: 'Linh Tran',
    likes: 189,
    location: 'Bánh Mì 25, HCMC',
    verified: true,
  },
];

const categories = [
  { id: 'all', name: 'All', emoji: '🍜' },
  { id: 'pho', name: 'Phở', emoji: '🥢' },
  { id: 'banh-mi', name: 'Bánh Mì', emoji: '🥖' },
  { id: 'street', name: 'Street Food', emoji: '🍢' },
];

export function ComponentLibrary() {
  const [expandedSection, setExpandedSection] = useState<string>('colors');

  const toggleSection = (sectionId: string) => {
    setExpandedSection(expandedSection === sectionId ? '' : sectionId);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="sticky top-0 bg-background/95 backdrop-blur-xl z-50 border-b border-gray-200 px-6 py-6">
          <h1 className="text-3xl mb-2">Vietnamese Food Discovery</h1>
          <p className="text-muted-foreground">Design System & Component Library</p>
        </div>

        <div className="p-6 space-y-4">
          {/* Table of Contents */}
          <div className="bg-white rounded-3xl p-6 shadow-sm">
            <h2 className="text-xl mb-4">Component Index</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => {
                    toggleSection(section.id);
                    document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-left p-3 rounded-2xl bg-background hover:bg-primary/5 transition-colors"
                >
                  <p className="text-sm mb-1">{section.title}</p>
                  <p className="text-xs text-muted-foreground">{section.description}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Colors */}
          <ComponentSection
            id="colors"
            title="Colors"
            description="Vibrant color palette inspired by Vietnamese cuisine"
            expanded={expandedSection === 'colors'}
            onToggle={() => toggleSection('colors')}
          >
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <ColorSwatch
                name="Sriracha Red (Primary)"
                color="#EF4444"
                textColor="white"
                description="Main brand color, CTAs"
              />
              <ColorSwatch
                name="Calamansi Green (Secondary)"
                color="#10B981"
                textColor="white"
                description="Success, achievements"
              />
              <ColorSwatch
                name="Golden Turmeric (Accent)"
                color="#FBBF24"
                textColor="black"
                description="Highlights, rewards"
              />
              <ColorSwatch
                name="Cream Background"
                color="#FFFBF5"
                textColor="black"
                description="App background"
              />
              <ColorSwatch
                name="Pure White"
                color="#FFFFFF"
                textColor="black"
                description="Cards, overlays"
              />
              <ColorSwatch
                name="Muted Gray"
                color="#717182"
                textColor="white"
                description="Secondary text"
              />
            </div>
          </ComponentSection>

          {/* Typography */}
          <ComponentSection
            id="typography"
            title="Typography"
            description="Nunito font family with bold, rounded style"
            expanded={expandedSection === 'typography'}
            onToggle={() => toggleSection('typography')}
          >
            <div className="space-y-6">
              <div>
                <h1 className="mb-2">Heading 1 - Display Large</h1>
                <code className="text-sm bg-gray-100 px-2 py-1 rounded">text-2xl, font-weight: 600</code>
              </div>
              <div>
                <h2 className="mb-2">Heading 2 - Display Medium</h2>
                <code className="text-sm bg-gray-100 px-2 py-1 rounded">text-xl, font-weight: 600</code>
              </div>
              <div>
                <h3 className="mb-2">Heading 3 - Display Small</h3>
                <code className="text-sm bg-gray-100 px-2 py-1 rounded">text-lg, font-weight: 600</code>
              </div>
              <div>
                <h4 className="mb-2">Heading 4 - Title</h4>
                <code className="text-sm bg-gray-100 px-2 py-1 rounded">text-base, font-weight: 600</code>
              </div>
              <div>
                <p className="mb-2">Body Text - Regular paragraph text for content and descriptions</p>
                <code className="text-sm bg-gray-100 px-2 py-1 rounded">text-base, font-weight: 500</code>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Small Text - Secondary information and captions</p>
                <code className="text-sm bg-gray-100 px-2 py-1 rounded">text-sm, color: muted-foreground</code>
              </div>
            </div>
          </ComponentSection>

          {/* Buttons */}
          <ComponentSection
            id="buttons"
            title="Buttons"
            description="Interactive elements with thumb-friendly sizing"
            expanded={expandedSection === 'buttons'}
            onToggle={() => toggleSection('buttons')}
          >
            <div className="space-y-6">
              <div>
                <p className="text-sm text-muted-foreground mb-3">Primary Buttons</p>
                <div className="flex flex-wrap gap-3">
                  <button className="px-6 py-3 rounded-2xl bg-gradient-to-r from-primary to-primary/80 text-white shadow-lg shadow-primary/30">
                    Primary Large
                  </button>
                  <button className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary to-primary/80 text-white">
                    Primary Medium
                  </button>
                  <button className="px-4 py-2 rounded-xl bg-primary text-white text-sm">
                    Primary Small
                  </button>
                </div>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-3">Secondary Buttons</p>
                <div className="flex flex-wrap gap-3">
                  <button className="px-6 py-3 rounded-2xl bg-gradient-to-r from-secondary to-secondary/80 text-white shadow-lg shadow-secondary/30">
                    Secondary Large
                  </button>
                  <button className="px-5 py-2.5 rounded-xl bg-secondary text-white">
                    Secondary Medium
                  </button>
                </div>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-3">Outline Buttons</p>
                <div className="flex flex-wrap gap-3">
                  <button className="px-6 py-3 rounded-2xl border-2 border-primary text-primary bg-white hover:bg-primary/5">
                    Outline Large
                  </button>
                  <button className="px-5 py-2.5 rounded-xl border border-gray-300 text-foreground bg-white hover:border-primary/30">
                    Outline Medium
                  </button>
                </div>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-3">Icon Buttons (Round)</p>
                <div className="flex flex-wrap gap-3">
                  <button className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center text-white shadow-lg shadow-primary/30">
                    <Heart className="w-6 h-6" />
                  </button>
                  <button className="w-12 h-12 rounded-full bg-white/25 backdrop-blur-xl flex items-center justify-center text-foreground border border-gray-200">
                    <Bookmark className="w-5 h-5" />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-secondary text-white flex items-center justify-center">
                    <Star className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-3">Glassmorphic Buttons</p>
                <div className="flex flex-wrap gap-3 bg-gradient-to-br from-primary/20 to-secondary/20 p-6 rounded-2xl">
                  <button className="px-6 py-3 rounded-2xl bg-white/20 backdrop-blur-xl text-white border border-white/30 shadow-lg">
                    Glass Button
                  </button>
                  <button className="w-14 h-14 rounded-full bg-white/25 backdrop-blur-xl flex items-center justify-center text-white">
                    <MapPin className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </div>
          </ComponentSection>

          {/* Cards */}
          <ComponentSection
            id="cards"
            title="Cards"
            description="Content containers with rounded corners (24px+)"
            expanded={expandedSection === 'cards'}
            onToggle={() => toggleSection('cards')}
          >
            <div className="grid md:grid-cols-2 gap-4">
              {/* Basic Card */}
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                <h4 className="mb-2">Basic Card</h4>
                <p className="text-sm text-muted-foreground">
                  Standard content card with 24px rounded corners
                </p>
              </div>

              {/* Elevated Card */}
              <div className="bg-white rounded-3xl p-6 shadow-lg">
                <h4 className="mb-2">Elevated Card</h4>
                <p className="text-sm text-muted-foreground">
                  Card with enhanced shadow for emphasis
                </p>
              </div>

              {/* Restaurant Card */}
              <div className="bg-white rounded-3xl overflow-hidden shadow-md">
                <img
                  src="https://images.unsplash.com/photo-1590420882553-4f9150b71f92?w=400"
                  alt="Restaurant"
                  className="w-full h-32 object-cover"
                />
                <div className="p-4">
                  <h4 className="mb-2">Restaurant Card</h4>
                  <div className="flex items-center gap-2 mb-2">
                    <Star className="w-4 h-4 fill-accent text-accent" />
                    <span className="text-sm">4.8</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Old Quarter, Hanoi</p>
                </div>
              </div>

              {/* Gradient Card */}
              <div className="bg-gradient-to-br from-primary to-primary/70 rounded-3xl p-6 text-white shadow-xl shadow-primary/30">
                <h4 className="mb-2">Gradient Card</h4>
                <p className="text-sm opacity-90">
                  Card with gradient background for CTAs
                </p>
              </div>
            </div>
          </ComponentSection>

          {/* Badges & Chips */}
          <ComponentSection
            id="badges"
            title="Badges & Chips"
            description="Labels, tags, and category filters"
            expanded={expandedSection === 'badges'}
            onToggle={() => toggleSection('badges')}
          >
            <div className="space-y-6">
              <div>
                <p className="text-sm text-muted-foreground mb-3">Status Badges</p>
                <div className="flex flex-wrap gap-3">
                  <div className="px-3 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm">
                    Verified
                  </div>
                  <div className="px-3 py-1.5 rounded-full bg-accent/20 text-accent-foreground text-sm">
                    Popular
                  </div>
                  <div className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm">
                    New
                  </div>
                </div>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-3">Icon Badges</p>
                <div className="flex flex-wrap gap-3">
                  <div className="px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md flex items-center gap-1.5 shadow-md">
                    <BadgeCheck className="w-4 h-4 text-secondary fill-secondary" />
                    <span className="text-xs">Verified Location</span>
                  </div>
                  <div className="px-3 py-2 rounded-2xl bg-white/20 backdrop-blur-md flex items-center gap-1">
                    <Star className="w-4 h-4 fill-accent text-accent" />
                    <span className="text-sm">4.8</span>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-3">Category Chips</p>
                <div className="flex flex-wrap gap-3">
                  <button className="px-5 py-3 rounded-2xl bg-gradient-to-r from-primary to-primary/80 text-white shadow-lg shadow-primary/30">
                    <span className="mr-2">🍜</span>
                    <span className="text-sm">All</span>
                  </button>
                  <button className="px-5 py-3 rounded-2xl bg-white text-foreground border border-gray-200">
                    <span className="mr-2">🥢</span>
                    <span className="text-sm">Phở</span>
                  </button>
                  <button className="px-5 py-3 rounded-2xl bg-white text-foreground border border-gray-200">
                    <span className="mr-2">🥖</span>
                    <span className="text-sm">Bánh Mì</span>
                  </button>
                </div>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-3">Achievement Badges</p>
                <div className="grid grid-cols-3 gap-4">
                  <div className="relative aspect-square rounded-3xl bg-gradient-to-br from-accent to-accent/60 shadow-lg shadow-accent/30 p-4 flex flex-col items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white shadow-xl flex items-center justify-center mb-2">
                      <Trophy className="w-6 h-6 text-accent" />
                    </div>
                    <p className="text-xs text-center text-foreground">Phở Master</p>
                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs">
                      3
                    </div>
                  </div>
                  <div className="relative aspect-square rounded-3xl bg-gray-100 p-4 flex flex-col items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center mb-2">
                      <Trophy className="w-6 h-6 text-gray-400" />
                    </div>
                    <p className="text-xs text-center text-gray-400">Locked</p>
                    <div className="absolute inset-0 bg-white/50 rounded-3xl flex items-center justify-center backdrop-blur-sm">
                      <span className="text-2xl">🔒</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ComponentSection>

          {/* Icons */}
          <ComponentSection
            id="icons"
            title="Icons"
            description="Lucide React icon library"
            expanded={expandedSection === 'icons'}
            onToggle={() => toggleSection('icons')}
          >
            <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
              {[
                { icon: Heart, name: 'Heart' },
                { icon: Bookmark, name: 'Bookmark' },
                { icon: MapPin, name: 'MapPin' },
                { icon: Star, name: 'Star' },
                { icon: Trophy, name: 'Trophy' },
                { icon: Flame, name: 'Flame' },
                { icon: Award, name: 'Award' },
                { icon: Search, name: 'Search' },
                { icon: SlidersHorizontal, name: 'Sliders' },
                { icon: Camera, name: 'Camera' },
                { icon: User, name: 'User' },
                { icon: Home, name: 'Home' },
                { icon: DollarSign, name: 'Dollar' },
                { icon: BadgeCheck, name: 'Badge' },
                { icon: Sparkles, name: 'Sparkles' },
                { icon: X, name: 'Close' },
              ].map(({ icon: Icon, name }) => (
                <div key={name} className="flex flex-col items-center gap-2 p-3 rounded-2xl hover:bg-gray-50">
                  <Icon className="w-6 h-6 text-primary" />
                  <span className="text-xs text-center">{name}</span>
                </div>
              ))}
            </div>
          </ComponentSection>

          {/* Form Elements */}
          <ComponentSection
            id="forms"
            title="Form Elements"
            description="Inputs, search bars, and controls"
            expanded={expandedSection === 'forms'}
            onToggle={() => toggleSection('forms')}
          >
            <div className="space-y-6">
              <div>
                <p className="text-sm text-muted-foreground mb-3">Search Input</p>
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search restaurants, dishes..."
                    className="w-full h-14 pl-12 pr-4 rounded-2xl bg-white border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-3">Text Input</p>
                <input
                  type="text"
                  placeholder="Enter text..."
                  className="w-full h-12 px-4 rounded-2xl bg-white border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                />
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-3">Progress Bar</p>
                <div className="space-y-3">
                  <div className="relative h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full w-[70%] rounded-full bg-gradient-to-r from-primary to-primary/80" />
                  </div>
                  <div className="relative h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full w-[40%] rounded-full bg-gradient-to-r from-secondary to-secondary/80" />
                  </div>
                </div>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-3">Filter Chips (Multiple Select)</p>
                <div className="flex flex-wrap gap-2">
                  <button className="px-4 py-2 rounded-full bg-primary text-white text-sm">
                    Selected
                  </button>
                  <button className="px-4 py-2 rounded-full bg-white border border-gray-200 text-foreground text-sm">
                    Unselected
                  </button>
                  <button className="px-4 py-2 rounded-full bg-white border border-gray-200 text-foreground text-sm">
                    Option 3
                  </button>
                </div>
              </div>
            </div>
          </ComponentSection>

          {/* Glassmorphism */}
          <ComponentSection
            id="overlays"
            title="Glassmorphism Effects"
            description="Frosted glass overlays with backdrop blur"
            expanded={expandedSection === 'overlays'}
            onToggle={() => toggleSection('overlays')}
          >
            <div className="space-y-4">
              <div className="relative h-64 rounded-3xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1590420882553-4f9150b71f92?w=600"
                  alt="Background"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-white/20 backdrop-blur-xl rounded-2xl p-4 border border-white/30">
                    <h4 className="text-white mb-2">Glassmorphic Card</h4>
                    <p className="text-sm text-white/80">
                      Semi-transparent overlay with backdrop blur effect
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl p-6">
                <div className="flex gap-3">
                  <div className="px-4 py-2 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30">
                    <span className="text-sm">Light Glass</span>
                  </div>
                  <div className="px-4 py-2 rounded-2xl bg-white/30 backdrop-blur-xl border border-white/40">
                    <span className="text-sm">Medium Glass</span>
                  </div>
                  <div className="px-4 py-2 rounded-2xl bg-white/40 backdrop-blur-xl border border-white/50">
                    <span className="text-sm">Heavy Glass</span>
                  </div>
                </div>
              </div>
            </div>
          </ComponentSection>

          {/* Vertical Carousel */}
          <ComponentSection
            id="carousel"
            title="Vertical Carousel"
            description="Full-screen 9:16 discovery experience"
            expanded={expandedSection === 'carousel'}
            onToggle={() => toggleSection('carousel')}
          >
            <div className="max-w-sm mx-auto">
              <div className="h-[600px]">
                <VerticalCarousel restaurants={mockRestaurants} />
              </div>
              <div className="mt-4 p-4 bg-gray-50 rounded-2xl">
                <h4 className="mb-2">Features:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Swipeable full-screen cards</li>
                  <li>• Glassmorphic bottom overlay</li>
                  <li>• Right-side action dock (Like, Save, Map)</li>
                  <li>• Progress indicators</li>
                  <li>• Touch gesture support</li>
                </ul>
              </div>
            </div>
          </ComponentSection>

          {/* Gamification */}
          <ComponentSection
            id="gamification"
            title="Gamification UI"
            description="Challenges, progress, and achievements"
            expanded={expandedSection === 'gamification'}
            onToggle={() => toggleSection('gamification')}
          >
            <div className="max-w-2xl mx-auto">
              <GamificationUI challenges={mockChallenges} badges={mockBadges} />
              <div className="mt-6 p-4 bg-gray-50 rounded-2xl">
                <h4 className="mb-2">Components:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Animated progress bars</li>
                  <li>• 3D circular badges with levels</li>
                  <li>• Completion pop-ups with confetti</li>
                  <li>• Point rewards and achievements</li>
                  <li>• Locked/unlocked states</li>
                </ul>
              </div>
            </div>
          </ComponentSection>

          {/* UGC Collections */}
          <ComponentSection
            id="ugc"
            title="UGC Collections"
            description="User-generated photo galleries"
            expanded={expandedSection === 'ugc'}
            onToggle={() => toggleSection('ugc')}
          >
            <div className="max-w-2xl mx-auto">
              <UGCCollections photos={mockPhotos} />
              <div className="mt-6 p-4 bg-gray-50 rounded-2xl">
                <h4 className="mb-2">Features:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Card-based photo layout (3:4 ratio)</li>
                  <li>• Verified location badges</li>
                  <li>• User info with avatars</li>
                  <li>• Like counts</li>
                  <li>• Gradient overlays</li>
                  <li>• Upload CTA button</li>
                </ul>
              </div>
            </div>
          </ComponentSection>

          {/* Navigation */}
          <ComponentSection
            id="navigation"
            title="Navigation Components"
            description="Category chips and filters"
            expanded={expandedSection === 'navigation'}
            onToggle={() => toggleSection('navigation')}
          >
            <div>
              <CategoryChips categories={categories} />
              <div className="mt-6 p-4 bg-gray-50 rounded-2xl mx-6">
                <h4 className="mb-2">Features:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Horizontal scrollable chips</li>
                  <li>• Emoji + text labels</li>
                  <li>• Active state with gradient</li>
                  <li>• Smooth animations</li>
                  <li>• One-handed thumb navigation</li>
                </ul>
              </div>
            </div>
          </ComponentSection>

          {/* Design Principles */}
          <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-3xl p-8">
            <h2 className="text-2xl mb-4">Design Principles</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="mb-2 flex items-center gap-2">
                  <span>🎨</span> Visual Style
                </h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Vibrant, energetic colors</li>
                  <li>• Bold rounded typography (Nunito)</li>
                  <li>• Generous rounded corners (24px+)</li>
                  <li>• Glassmorphism for overlays</li>
                  <li>• Gradient accents</li>
                </ul>
              </div>
              <div>
                <h4 className="mb-2 flex items-center gap-2">
                  <span>👍</span> Mobile-First UX
                </h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• One-handed thumb operation</li>
                  <li>• Bottom navigation in thumb zone</li>
                  <li>• Large touch targets (44px+)</li>
                  <li>• Swipe gestures</li>
                  <li>• Optimized for 9:16 screens</li>
                </ul>
              </div>
              <div>
                <h4 className="mb-2 flex items-center gap-2">
                  <span>⚡</span> Animation
                </h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Spring-based transitions</li>
                  <li>• Micro-interactions</li>
                  <li>• Confetti celebrations</li>
                  <li>• Smooth page transitions</li>
                  <li>• Stagger animations</li>
                </ul>
              </div>
              <div>
                <h4 className="mb-2 flex items-center gap-2">
                  <span>🎯</span> Accessibility
                </h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• High contrast ratios</li>
                  <li>• Clear visual hierarchy</li>
                  <li>• Icon + text labels</li>
                  <li>• Focus states</li>
                  <li>• Touch-friendly sizing</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ComponentSectionProps {
  id: string;
  title: string;
  description: string;
  expanded: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

function ComponentSection({ id, title, description, expanded, onToggle, children }: ComponentSectionProps) {
  return (
    <div id={id} className="bg-white rounded-3xl shadow-sm overflow-hidden scroll-mt-24">
      <button
        onClick={onToggle}
        className="w-full px-6 py-5 flex items-center justify-between hover:bg-gray-50 transition-colors"
      >
        <div className="text-left">
          <h3 className="text-xl mb-1">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        <motion.div
          animate={{ rotate: expanded ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <ChevronDown className="w-5 h-5 text-muted-foreground" />
        </motion.div>
      </button>
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 border-t border-gray-100">
              <div className="pt-6">{children}</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface ColorSwatchProps {
  name: string;
  color: string;
  textColor: string;
  description: string;
}

function ColorSwatch({ name, color, textColor, description }: ColorSwatchProps) {
  return (
    <div className="space-y-2">
      <div
        className="h-24 rounded-2xl flex items-center justify-center shadow-md"
        style={{ backgroundColor: color, color: textColor }}
      >
        <span className="text-sm">{color}</span>
      </div>
      <div>
        <p className="text-sm mb-1">{name}</p>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}