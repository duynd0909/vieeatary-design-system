import { useState } from 'react';
import { motion } from 'motion/react';

interface Category {
  id: string;
  name: string;
  emoji: string;
}

interface CategoryChipsProps {
  categories: Category[];
  onCategorySelect?: (categoryId: string) => void;
}

export function CategoryChips({ categories, onCategorySelect }: CategoryChipsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const handleSelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
    onCategorySelect?.(categoryId);
  };

  return (
    <div className="overflow-x-auto scrollbar-hide px-6 py-2">
      <div className="flex gap-3 pb-2">
        {categories.map((category) => {
          const isSelected = selectedCategory === category.id;

          return (
            <motion.button
              key={category.id}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleSelect(category.id)}
              className={`relative px-5 py-3 rounded-2xl whitespace-nowrap transition-all ${
                isSelected
                  ? 'bg-gradient-to-r from-primary to-primary/80 text-white shadow-lg shadow-primary/30'
                  : 'bg-white text-foreground border border-gray-200 hover:border-primary/30'
              }`}
            >
              <span className="mr-2">{category.emoji}</span>
              <span className="text-sm">{category.name}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
