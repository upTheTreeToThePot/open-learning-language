import { useState, useEffect } from 'react';
import { StudyGoal } from '@/types/word';
import { WORD_LEVELS } from '@/data/words';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Target, Clock, CheckCircle, X, Edit } from 'lucide-react';
import { cn } from '@/lib/utils';

interface GoalCountdownProps {
  goals: StudyGoal[];
  onCompleteGoal: (goalId: string) => void;
  onDeleteGoal: (goalId: string) => void;
  onEditGoal: (goal: StudyGoal) => void;
}

export const GoalCountdown = ({ goals, onCompleteGoal, onDeleteGoal, onEditGoal }: GoalCountdownProps) => {
  const [timeLeft, setTimeLeft] = useState<Record<string, string>>({});

  useEffect(() => {
    const updateCountdown = () => {
      const newTimeLeft: Record<string, string> = {};
      
      goals.forEach(goal => {
        if (goal.isActive) {
          const now = Date.now();
          const diff = goal.deadline - now;
          
          if (diff > 0) {
            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            
            if (days > 0) {
              newTimeLeft[goal.id] = `${days}天 ${hours}小时`;
            } else if (hours > 0) {
              newTimeLeft[goal.id] = `${hours}小时 ${minutes}分钟`;
            } else {
              newTimeLeft[goal.id] = `${minutes}分钟`;
            }
          } else {
            newTimeLeft[goal.id] = '已过期';
          }
        }
      });
      
      setTimeLeft(newTimeLeft);
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 60000); // 每分钟更新一次

    return () => clearInterval(interval);
  }, [goals]);

  const getProgressPercentage = (goal: StudyGoal) => {
    return Math.min((goal.currentWords / goal.targetWords) * 100, 100);
  };

  const isOverdue = (goal: StudyGoal) => {
    return goal.deadline < Date.now();
  };

  const isCompleted = (goal: StudyGoal) => {
    return goal.currentWords >= goal.targetWords;
  };

  if (goals.length === 0) {
    return (
      <Card className="word-card text-center">
        <CardContent className="pt-6">
          <Target className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">暂无学习目标</p>
          <p className="text-sm text-muted-foreground mt-2">设定一个目标开始你的学习之旅吧！</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {goals.map(goal => {
        const progress = getProgressPercentage(goal);
        const completed = isCompleted(goal);
        const overdue = isOverdue(goal);
        
        return (
          <Card 
            key={goal.id} 
            className={cn(
              "word-card transition-all",
              completed && "border-success bg-success/5",
              overdue && !completed && "border-error bg-error/5"
            )}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    {completed ? (
                      <CheckCircle className="w-5 h-5 text-success" />
                    ) : (
                      <Target className="w-5 h-5 text-primary" />
                    )}
                    {goal.title}
                  </CardTitle>
                  <div className="flex gap-2">
                    <Badge variant="secondary">
                      {WORD_LEVELS[goal.level]}
                    </Badge>
                    <Badge 
                      variant={completed ? "default" : overdue ? "destructive" : "outline"}
                      className={completed ? "bg-success text-success-foreground" : ""}
                    >
                      {completed ? "已完成" : overdue ? "已过期" : "进行中"}
                    </Badge>
                  </div>
                </div>
                
                <div className="flex gap-1">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onEditGoal(goal)}
                    className="h-8 w-8 p-0"
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onDeleteGoal(goal.id)}
                    className="h-8 w-8 p-0 text-error hover:text-error"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>进度: {goal.currentWords} / {goal.targetWords} 词</span>
                  <span className="font-medium">{progress.toFixed(1)}%</span>
                </div>
                <Progress 
                  value={progress} 
                  className={cn(
                    "h-2",
                    completed && "progress-success"
                  )} 
                />
              </div>
              
              {goal.isActive && !completed && (
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span className={cn(
                    "font-medium",
                    overdue ? "text-error" : "text-muted-foreground"
                  )}>
                    {overdue ? "已过期" : `剩余时间: ${timeLeft[goal.id] || '计算中...'}`}
                  </span>
                </div>
              )}
              
              {completed && (
                <div className="flex justify-end">
                  <Button
                    size="sm"
                    onClick={() => onCompleteGoal(goal.id)}
                    className="btn-success"
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    标记完成
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};