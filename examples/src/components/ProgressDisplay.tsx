import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { StudyProgress } from '@/types/word';
import { Trophy, Target, Calendar, Flame } from 'lucide-react';

interface ProgressDisplayProps {
  progress: StudyProgress;
}

export const ProgressDisplay = ({ progress }: ProgressDisplayProps) => {
  const studyPercentage = (progress.studiedWords / progress.totalWords) * 100;
  const masteryPercentage = (progress.masteredWords / progress.totalWords) * 100;

  return (
    <Card className="word-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-warning" />
          学习进度
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{progress.studiedWords}</div>
            <div className="text-sm text-muted-foreground">已学单词</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent">{progress.masteredWords}</div>
            <div className="text-sm text-muted-foreground">已掌握</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-warning flex items-center justify-center gap-1">
              <Flame className="w-6 h-6" />
              {progress.streak}
            </div>
            <div className="text-sm text-muted-foreground">连续天数</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-error">{progress.totalWords}</div>
            <div className="text-sm text-muted-foreground">总词汇量</div>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium">学习进度</span>
              <span className="text-sm text-muted-foreground">{studyPercentage.toFixed(1)}%</span>
            </div>
            <Progress value={studyPercentage} className="h-2 progress-glow" />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium">掌握程度</span>
              <span className="text-sm text-muted-foreground">{masteryPercentage.toFixed(1)}%</span>
            </div>
            <Progress value={masteryPercentage} className="h-2" />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <Badge variant="secondary" className="flex items-center gap-1">
            <Target className="w-3 h-3" />
            当前等级: {progress.level}
          </Badge>
          <Badge variant="outline" className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            最后学习: {new Date(progress.lastStudyDate).toLocaleDateString()}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
};