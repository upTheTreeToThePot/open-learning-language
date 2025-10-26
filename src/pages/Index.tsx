import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLearnStore } from '@/store/useLearnStore';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { BookOpen, Target, TrendingUp, AlertCircle, ArrowRight } from 'lucide-react';

const Index = () => {
  const navigate = useNavigate();
  const { userPreference, studyProgress } = useLearnStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const hasPreference = userPreference && userPreference.categories.length > 0;

  const progressPercentage = studyProgress.totalWords > 0
    ? Math.round((studyProgress.masteredWords / studyProgress.totalWords) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">英语学习助手</h1>
          <p className="text-blue-100 text-base md:text-lg">个性化学习，智能推荐，高效记忆</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        {/* 学习进度卡片 */}
        {hasPreference && (
          <Card className="shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                  学习进度
                </h2>
                <span className="text-2xl font-bold text-blue-600">{progressPercentage}%</span>
              </div>
              
              <Progress value={progressPercentage} className="h-3 mb-4" />
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">{studyProgress.studiedWords}</div>
                  <div className="text-sm text-gray-600">已学习</div>
                </div>
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">{studyProgress.masteredWords}</div>
                  <div className="text-sm text-gray-600">已掌握</div>
                </div>
                <div className="text-center p-3 bg-red-50 rounded-lg">
                  <div className="text-2xl font-bold text-red-600">{studyProgress.wrongWords}</div>
                  <div className="text-sm text-gray-600">错词数</div>
                </div>
                <div className="text-center p-3 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">{studyProgress.streak}</div>
                  <div className="text-sm text-gray-600">连续天数</div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* 功能卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* 开始学习 */}
          <Card 
            className="shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
            onClick={() => navigate(hasPreference ? '/learn' : '/preferences')}
          >
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <BookOpen className="w-8 h-8 text-blue-600" />
                </div>
                <ArrowRight className="w-5 h-5 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold mb-2">开始学习</h3>
              <p className="text-gray-600 text-sm mb-4">
                {hasPreference ? '继续你的学习之旅' : '设置学习偏好，开始学习'}
              </p>
              <Button className="w-full" size="lg">
                {hasPreference ? '继续学习' : '设置偏好'}
              </Button>
            </CardContent>
          </Card>

          {/* 学习偏好 */}
          <Card 
            className="shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
            onClick={() => navigate('/preferences')}
          >
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-purple-100 rounded-lg">
                  <Target className="w-8 h-8 text-purple-600" />
                </div>
                <ArrowRight className="w-5 h-5 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold mb-2">学习偏好</h3>
              <p className="text-gray-600 text-sm mb-4">
                {hasPreference ? '调整你的学习领域和目标' : '选择感兴趣的学习领域'}
              </p>
              <Button variant="outline" className="w-full" size="lg">
                {hasPreference ? '修改偏好' : '设置偏好'}
              </Button>
            </CardContent>
          </Card>

          {/* 错词本 */}
          <Card 
            className="shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
            onClick={() => navigate('/mistakes')}
          >
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-red-100 rounded-lg">
                  <AlertCircle className="w-8 h-8 text-red-600" />
                </div>
                <ArrowRight className="w-5 h-5 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold mb-2">错词本</h3>
              <p className="text-gray-600 text-sm mb-4">
                复习你的错误单词，加强记忆
              </p>
              <Button 
                variant="outline" 
                className="w-full" 
                size="lg"
                disabled={studyProgress.wrongWords === 0}
              >
                {studyProgress.wrongWords > 0 ? `查看 ${studyProgress.wrongWords} 个错词` : '暂无错词'}
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* 欢迎提示 */}
        {!hasPreference && (
          <Card className="shadow-lg bg-gradient-to-r from-blue-500 to-indigo-500 text-white">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold mb-2">👋 欢迎使用英语学习助手！</h3>
              <p className="mb-4 text-blue-50">
                开始之前，请先设置你的学习偏好，我们将根据你的兴趣领域智能推荐相关单词。
              </p>
              <Button 
                onClick={() => navigate('/preferences')}
                className="bg-white text-blue-600 hover:bg-blue-50"
                size="lg"
              >
                立即设置
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Index;
