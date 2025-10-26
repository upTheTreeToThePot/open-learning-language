import { useState, useEffect } from 'react';
import { WordLevel, StudyGoal } from '@/types/word';
import { WORD_LEVELS } from '@/data/words';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon, Target, Plus } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { toast } from '@/components/ui/use-toast';

interface GoalSettingProps {
  onAddGoal: (goal: Omit<StudyGoal, 'id'>) => void;
  onClose: () => void;
  initialData?: StudyGoal;
}

export const GoalSetting = ({ onAddGoal, onClose, initialData }: GoalSettingProps) => {
  const [title, setTitle] = useState('');
  const [targetWords, setTargetWords] = useState<number>(50);
  const [selectedLevel, setSelectedLevel] = useState<WordLevel>('middle');
  const [deadline, setDeadline] = useState<Date>();

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setTargetWords(initialData.targetWords);
      setSelectedLevel(initialData.level);
      setDeadline(new Date(initialData.deadline));
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim()) {
      toast({
        title: "请输入目标标题",
        variant: "destructive"
      });
      return;
    }
    
    if (!deadline) {
      toast({
        title: "请选择截止日期",
        variant: "destructive"
      });
      return;
    }
    
    if (deadline.getTime() <= Date.now()) {
      toast({
        title: "截止日期必须是未来时间",
        variant: "destructive"
      });
      return;
    }

    const newGoal: Omit<StudyGoal, 'id'> = {
      title,
      targetWords,
      currentWords: initialData?.currentWords || 0,
      deadline: deadline.getTime(),
      level: selectedLevel,
      isActive: initialData?.isActive ?? true
    };

    onAddGoal(newGoal);
    toast({
      title: "目标设定成功！",
      description: `已设定${targetWords}个${WORD_LEVELS[selectedLevel]}词汇的学习目标`
    });
    onClose();
  };

  return (
    <Card className="word-card max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Target className="w-5 h-5 text-primary" />
          设定学习目标
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">目标标题</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="例如：四级词汇突破"
              className="focus:ring-primary"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="level">学习等级</Label>
            <Select value={selectedLevel} onValueChange={(value: WordLevel) => setSelectedLevel(value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(WORD_LEVELS).map(([key, label]) => (
                  <SelectItem key={key} value={key}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="targetWords">目标词汇数量</Label>
            <Input
              id="targetWords"
              type="number"
              min="1"
              max="1000"
              value={targetWords}
              onChange={(e) => setTargetWords(parseInt(e.target.value) || 50)}
              className="focus:ring-primary"
            />
          </div>

          <div className="space-y-2">
            <Label>截止日期</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !deadline && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {deadline ? format(deadline, "yyyy年MM月dd日") : "选择截止日期"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={deadline}
                  onSelect={setDeadline}
                  disabled={(date) => date < new Date()}
                  initialFocus
                  className={cn("p-3 pointer-events-auto")}
                />
              </PopoverContent>
            </Popover>
          </div>

          <div className="flex gap-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose} className="flex-1">
              取消
            </Button>
            <Button type="submit" className="flex-1 btn-hero">
              <Plus className="w-4 h-4 mr-2" />
              设定目标
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};