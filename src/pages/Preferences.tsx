import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLearnStore } from '@/store/useLearnStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { ArrowLeft, Check } from 'lucide-react';
import { WordCategory, WordLevel } from '@/types/word';
import { WORD_CATEGORIES, WORD_LEVELS } from '@/data/words';
import { useToast } from '@/hooks/use-toast';

const Preferences = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { userPreference, setUserPreference } = useLearnStore();
  
  const [selectedCategories, setSelectedCategories] = useState<WordCategory[]>([]);
  const [selectedLevel, setSelectedLevel] = useState<WordLevel>('middle');
  const [dailyGoal, setDailyGoal] = useState(20);

  useEffect(() => {
    if (userPreference) {
      setSelectedCategories(userPreference.categories);
      setSelectedLevel(userPreference.level);
      setDailyGoal(userPreference.dailyGoal);
    }
  }, [userPreference]);

  const toggleCategory = (category: WordCategory) => {
    setSelectedCategories(prev => 
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const handleSave = () => {
    if (selectedCategories.length === 0) {
      toast({
        title: '请选择至少一个学习领域',
        variant: 'destructive'
      });
      return;
    }

    setUserPreference({
      categories: selectedCategories,
      level: selectedLevel,
      dailyGoal
    });

    toast({
      title: '保存成功',
      description: '学习偏好已更新'
    });

    navigate('/');
  };

  const categoryIcons: Record<WordCategory, string> = {
    business: '💼',
    travel: '✈️',
    technology: '💻',
    daily: '🏠',
    academic: '📚',
    medical: '⚕️'
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-6 px-4">
        <div className="max-w-4xl mx-auto">
          <Button
            variant="ghost"
            className="text-white hover:bg-white/20 mb-4"
            onClick={() => navigate('/')}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            返回
          </Button>
          <h1 className="text-2xl md:text-3xl font-bold">学习偏好设置</h1>
          <p className="text-blue-100 mt-2">选择你感兴趣的学习领域和目标</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        {/* 学习领域选择 */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>选择学习领域</CardTitle>
            <p className="text-sm text-gray-600">可以选择多个领域</p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {(Object.keys(WORD_CATEGORIES) as WordCategory[]).map((category) => (
                <div
                  key={category}
                  onClick={() => toggleCategory(category)}
                  className={`
                    relative p-4 rounded-lg border-2 cursor-pointer transition-all
                    ${selectedCategories.includes(category)
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                    }
                  `}
                >
                  {selectedCategories.includes(category) && (
                    <div className="absolute top-2 right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  )}
                  <div className="text-3xl mb-2">{categoryIcons[category]}</div>
                  <div className="font-semibold text-sm">{WORD_CATEGORIES[category]}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* 学习等级选择 */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>选择学习等级</CardTitle>
            <p className="text-sm text-gray-600">根据你的英语水平选择</p>
          </CardHeader>
          <CardContent>
            <RadioGroup value={selectedLevel} onValueChange={(value) => setSelectedLevel(value as WordLevel)}>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {(Object.keys(WORD_LEVELS) as WordLevel[]).map((level) => (
                  <div key={level} className="relative">
                    <RadioGroupItem
                      value={level}
                      id={level}
                      className="peer sr-only"
                    />
                    <Label
                      htmlFor={level}
                      className={`
                        flex items-center justify-center p-4 rounded-lg border-2 cursor-pointer transition-all
                        ${selectedLevel === level
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                        }
                      `}
                    >
                      <span className="font-semibold">{WORD_LEVELS[level]}</span>
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
          </CardContent>
        </Card>

        {/* 每日目标 */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>每日学习目标</CardTitle>
            <p className="text-sm text-gray-600">设置每天要学习的单词数量</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-lg font-semibold">每天学习</span>
                <Badge variant="secondary" className="text-lg px-4 py-2">
                  {dailyGoal} 个单词
                </Badge>
              </div>
              <div className="flex gap-2 flex-wrap">
                {[10, 20, 30, 50].map((goal) => (
                  <Button
                    key={goal}
                    variant={dailyGoal === goal ? 'default' : 'outline'}
                    onClick={() => setDailyGoal(goal)}
                    className="flex-1 min-w-[80px]"
                  >
                    {goal}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 保存按钮 */}
        <div className="sticky bottom-4">
          <Button 
            onClick={handleSave}
            className="w-full h-12 text-lg shadow-lg"
            size="lg"
          >
            保存设置
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Preferences;
