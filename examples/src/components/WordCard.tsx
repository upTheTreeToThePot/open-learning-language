import { Word } from '@/types/word';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Clock, Target, BookOpen } from 'lucide-react';
import { WORD_LEVELS } from '@/data/words';

interface WordCardProps {
  word: Word;
  showAnswer?: boolean;
  className?: string;
}

export const WordCard = ({ word, showAnswer = false, className = '' }: WordCardProps) => {
  const getFrequencyStars = (frequency: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star 
        key={i} 
        className={`w-4 h-4 ${i < frequency ? 'text-warning fill-warning' : 'text-muted'}`} 
      />
    ));
  };

  const getDifficultyColor = (difficulty: number) => {
    if (difficulty <= 2) return 'bg-success';
    if (difficulty <= 3) return 'bg-warning';
    return 'bg-error';
  };

  return (
    <Card className={`word-card-interactive ${className}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-2xl font-bold text-primary">
            {word.word}
          </CardTitle>
          <Badge variant="secondary" className="bg-accent/10 text-accent">
            {WORD_LEVELS[word.level]}
          </Badge>
        </div>
        <p className="text-lg text-muted-foreground font-medium">
          {word.pronunciation}
        </p>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <p className="text-base leading-relaxed">{word.definition}</p>
          {showAnswer && (
            <p className="text-base text-accent font-medium">{word.translation}</p>
          )}
        </div>

        <div className="bg-secondary/50 rounded-lg p-3 space-y-2">
          <p className="text-sm italic">"{word.example}"</p>
          {showAnswer && (
            <p className="text-sm text-muted-foreground">"{word.exampleTranslation}"</p>
          )}
        </div>

        {showAnswer && (
          <>
            {word.synonyms.length > 0 && (
              <div>
                <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  近义词
                </h4>
                <div className="flex flex-wrap gap-2">
                  {word.synonyms.map((synonym, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {synonym}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
                  <Target className="w-4 h-4" />
                  考试频率
                </h4>
                <div className="flex items-center gap-1">
                  {getFrequencyStars(word.frequency)}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  难度等级
                </h4>
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${getDifficultyColor(word.difficulty)}`} />
                  <span className="text-sm">{word.difficulty}/5</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold mb-2">使用环境</h4>
              <p className="text-sm text-muted-foreground">{word.usage}</p>
            </div>

            <div>
              <h4 className="text-sm font-semibold mb-2">考点详情</h4>
              <div className="flex flex-wrap gap-2">
                {word.examPoints.map((point, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {point}
                  </Badge>
                ))}
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};