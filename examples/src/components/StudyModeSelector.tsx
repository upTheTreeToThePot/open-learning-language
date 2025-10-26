import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, Edit3, Keyboard } from 'lucide-react';
import { StudyMode } from '@/types/word';

interface StudyModeSelectorProps {
  onSelectMode: (mode: StudyMode) => void;
}

export const StudyModeSelector = ({ onSelectMode }: StudyModeSelectorProps) => {
  const modes = [
    {
      id: 'learn' as StudyMode,
      title: '单词学习',
      description: '查看单词详细信息，加深理解',
      icon: BookOpen,
      gradient: 'from-primary to-primary-glow'
    },
    {
      id: 'fill-blank' as StudyMode,
      title: '填空练习',
      description: '根据提示填写缺失字母',
      icon: Edit3,
      gradient: 'from-accent to-accent-glow'
    },
    {
      id: 'spelling' as StudyMode,
      title: '拼写练习',
      description: '根据释义和读音拼写单词',
      icon: Keyboard,
      gradient: 'from-warning to-yellow-400'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {modes.map((mode) => {
        const Icon = mode.icon;
        return (
          <Card 
            key={mode.id}
            className="word-card-interactive cursor-pointer group"
            onClick={() => onSelectMode(mode.id)}
          >
            <CardHeader className="text-center pb-3">
              <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br ${mode.gradient} flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform duration-300`}>
                <Icon className="w-8 h-8 text-white" />
              </div>
              <CardTitle className="text-xl">{mode.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-center">{mode.description}</p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};