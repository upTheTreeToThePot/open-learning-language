import { useState, useEffect } from 'react';
import { WordLevel, StudyMode, StudyProgress, StudyGoal } from '@/types/word';
import { getRandomWords, WORD_LEVELS } from '@/data/words';
import { StudyModeSelector } from '@/components/StudyModeSelector';
import { LevelSelector } from '@/components/LevelSelector';
import { StudyGame } from '@/components/StudyGame';
import { ProgressDisplay } from '@/components/ProgressDisplay';
import { GoalManager } from '@/components/GoalManager';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BookOpen, Target, Calendar, Settings, Trophy } from 'lucide-react';

const Index = () => {
  const [selectedLevel, setSelectedLevel] = useState<WordLevel | null>(null);
  const [selectedMode, setSelectedMode] = useState<StudyMode | null>(null);
  const [studyWords, setStudyWords] = useState<any[]>([]);
  const [isStudying, setIsStudying] = useState(false);
  const [studyProgress, setStudyProgress] = useState<StudyProgress>({
    totalWords: 150,
    studiedWords: 45,
    masteredWords: 32,
    level: 'middle',
    streak: 7,
    lastStudyDate: Date.now() - 24 * 60 * 60 * 1000 // 昨天
  });
  const [studyGoals, setStudyGoals] = useState<StudyGoal[]>([]);

  const startStudy = () => {
    if (!selectedLevel || !selectedMode) return;
    
    const words = getRandomWords(selectedLevel, 10);
    setStudyWords(words);
    setIsStudying(true);
  };

  const handleStudyComplete = (results: { correct: number; total: number }) => {
    // 更新学习进度
    setStudyProgress(prev => ({
      ...prev,
      studiedWords: prev.studiedWords + results.total,
      masteredWords: prev.masteredWords + results.correct,
      lastStudyDate: Date.now()
    }));
    
    // 更新目标进度
    updateGoalProgress(results.correct, selectedLevel!);
    
    // 重置状态
    setIsStudying(false);
    setSelectedLevel(null);
    setSelectedMode(null);
  };

  const updateGoalProgress = (newWords: number, level: WordLevel) => {
    setStudyGoals(prev => prev.map(goal => 
      goal.level === level && goal.isActive
        ? { ...goal, currentWords: Math.min(goal.currentWords + newWords, goal.targetWords) }
        : goal
    ));
  };

  const backToMain = () => {
    setIsStudying(false);
    setSelectedLevel(null);
    setSelectedMode(null);
  };

  if (isStudying && studyWords.length > 0) {
    return (
      <div className="min-h-screen bg-background p-4">
        <div className="max-w-4xl mx-auto">
          <StudyGame
            words={studyWords}
            mode={selectedMode!}
            onComplete={handleStudyComplete}
            onBack={backToMain}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary/10 via-accent/5 to-background pt-12 pb-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center space-y-6 mb-12">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                智能单词学习
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                从小学到雅思，个性化学习路径，让背单词变得简单有趣
              </p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center gap-2 bg-card rounded-full px-4 py-2 shadow-sm">
                <BookOpen className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium">多种学习模式</span>
              </div>
              <div className="flex items-center gap-2 bg-card rounded-full px-4 py-2 shadow-sm">
                <Target className="w-5 h-5 text-accent" />
                <span className="text-sm font-medium">个性化进度</span>
              </div>
              <div className="flex items-center gap-2 bg-card rounded-full px-4 py-2 shadow-sm">
                <Calendar className="w-5 h-5 text-warning" />
                <span className="text-sm font-medium">每日目标</span>
              </div>
            </div>
          </div>

          <ProgressDisplay progress={studyProgress} />
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <Tabs defaultValue="study" className="space-y-8">
          <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto">
            <TabsTrigger value="study" className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              开始学习
            </TabsTrigger>
            <TabsTrigger value="goals" className="flex items-center gap-2">
              <Trophy className="w-4 h-4" />
              学习目标
            </TabsTrigger>
          </TabsList>

          <TabsContent value="study" className="space-y-12">
            {!selectedLevel && (
              <div className="space-y-8">
                <div className="text-center space-y-4">
                  <h2 className="text-3xl font-bold">选择学习等级</h2>
                  <p className="text-muted-foreground">根据你的水平选择合适的词汇等级</p>
                </div>
                <LevelSelector 
                  selectedLevel={selectedLevel} 
                  onSelectLevel={setSelectedLevel} 
                />
              </div>
            )}

            {selectedLevel && !selectedMode && (
              <div className="space-y-8 fade-in-up">
                <div className="text-center space-y-4">
                  <h2 className="text-3xl font-bold">
                    选择学习模式 - {WORD_LEVELS[selectedLevel]}
                  </h2>
                  <p className="text-muted-foreground">选择你喜欢的学习方式开始练习</p>
                </div>
                <StudyModeSelector onSelectMode={setSelectedMode} />
                <div className="text-center">
                  <Button 
                    onClick={() => setSelectedLevel(null)} 
                    variant="outline"
                  >
                    重新选择等级
                  </Button>
                </div>
              </div>
            )}

            {selectedLevel && selectedMode && (
              <div className="space-y-8 fade-in-up">
                <Card className="word-card text-center">
                  <CardHeader>
                    <CardTitle className="text-2xl">
                      准备开始学习
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                      <div>
                        <h4 className="font-semibold text-primary mb-2">学习等级</h4>
                        <p>{WORD_LEVELS[selectedLevel]}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-primary mb-2">学习模式</h4>
                        <p>
                          {selectedMode === 'learn' && '单词学习'}
                          {selectedMode === 'fill-blank' && '填空练习'}
                          {selectedMode === 'spelling' && '拼写练习'}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex gap-4 justify-center">
                      <Button 
                        onClick={() => setSelectedMode(null)} 
                        variant="outline"
                      >
                        重新选择模式
                      </Button>
                      <Button 
                        onClick={startStudy}
                        className="btn-hero"
                      >
                        开始学习
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>

          <TabsContent value="goals">
            <GoalManager goals={studyGoals} onUpdateGoals={setStudyGoals} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Index;
