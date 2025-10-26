import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { WordLevel } from '@/types/word';
import { WORD_LEVELS, getWordsByLevel } from '@/data/words';
import { GraduationCap, BookOpen, Trophy, Target } from 'lucide-react';

interface LevelSelectorProps {
  selectedLevel: WordLevel | null;
  onSelectLevel: (level: WordLevel) => void;
}

export const LevelSelector = ({ selectedLevel, onSelectLevel }: LevelSelectorProps) => {
  const levelIcons = {
    elementary: BookOpen,
    middle: GraduationCap,
    high: Target,
    cet4: Trophy,
    cet6: Trophy,
    ielts: Trophy
  };

  const levelColors = {
    elementary: 'from-green-400 to-green-500',
    middle: 'from-blue-400 to-blue-500',
    high: 'from-purple-400 to-purple-500',
    cet4: 'from-orange-400 to-orange-500',
    cet6: 'from-red-400 to-red-500',
    ielts: 'from-indigo-400 to-indigo-500'
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {Object.entries(WORD_LEVELS).map(([level, label]) => {
        const levelKey = level as WordLevel;
        const Icon = levelIcons[levelKey];
        const wordCount = getWordsByLevel(levelKey).length;
        const isSelected = selectedLevel === levelKey;
        
        return (
          <Card 
            key={level}
            className={`word-card-interactive cursor-pointer transition-all duration-300 ${
              isSelected ? 'ring-2 ring-primary shadow-glow' : ''
            }`}
            onClick={() => onSelectLevel(levelKey)}
          >
            <CardHeader className="text-center pb-2">
              <div className={`w-12 h-12 mx-auto mb-2 rounded-full bg-gradient-to-br ${levelColors[levelKey]} flex items-center justify-center shadow-md`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <CardTitle className="text-sm font-semibold">{label}</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 text-center">
              <Badge variant="secondary" className="text-xs">
                {wordCount} 词
              </Badge>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};