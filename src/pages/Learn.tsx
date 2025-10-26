import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLearnStore } from '@/store/useLearnStore';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, Volume2, Check, X, RotateCcw } from 'lucide-react';
import { Word } from '@/types/word';
import { getRandomWords } from '@/data/words';
import { useToast } from '@/hooks/use-toast';

const Learn = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { userPreference, studyProgress, updateStudyProgress, addWrongWord, setCurrentWords } = useLearnStore();
  
  const [words, setWords] = useState<Word[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    if (!userPreference || userPreference.categories.length === 0) {
      navigate('/preferences');
      return;
    }

    const randomCategory = userPreference.categories[
      Math.floor(Math.random() * userPreference.categories.length)
    ];
    
    const studyWords = getRandomWords(randomCategory, 10);
    setWords(studyWords);
    setCurrentWords(studyWords);
  }, [userPreference, navigate, setCurrentWords]);

  const currentWord = words[currentIndex];
  const progress = words.length > 0 ? ((currentIndex + 1) / words.length) * 100 : 0;

  const handleAnswer = (isCorrect: boolean) => {
    const newAnswers = [...answers, isCorrect];
    setAnswers(newAnswers);

    if (!isCorrect) {
      addWrongWord(currentWord);
    }

    if (currentIndex < words.length - 1) {
      setTimeout(() => {
        setCurrentIndex(currentIndex + 1);
        setShowAnswer(false);
      }, 500);
    } else {
      const correctCount = newAnswers.filter(a => a).length;
      updateStudyProgress({
        studiedWords: studyProgress.studiedWords + words.length,
        masteredWords: studyProgress.masteredWords + correctCount,
        totalWords: studyProgress.totalWords + words.length,
        lastStudyDate: Date.now()
      });
      
      setIsCompleted(true);
      
      toast({
        title: '学习完成！',
        description: `答对 ${correctCount}/${words.length} 个单词`
      });
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setShowAnswer(false);
    setAnswers([]);
    setIsCompleted(false);
  };

  const handleBackToHome = () => {
    navigate('/');
  };

  const playPronunciation = () => {
    if ('speechSynthesis' in window && currentWord) {
      const utterance = new SpeechSynthesisUtterance(currentWord.word);
      utterance.lang = 'en-US';
      utterance.rate = 0.8;
      window.speechSynthesis.speak(utterance);
    }
  };

  if (!currentWord && !isCompleted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">加载中...</p>
        </div>
      </div>
    );
  }

  if (isCompleted) {
    const correctCount = answers.filter(a => a).length;
    const accuracy = Math.round((correctCount / words.length) * 100);

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl shadow-2xl">
          <CardContent className="p-8 text-center">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-3xl font-bold mb-4">学习完成！</h2>
            
            <div className="grid grid-cols-3 gap-4 my-8">
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="text-3xl font-bold text-blue-600">{words.length}</div>
                <div className="text-sm text-gray-600">学习单词</div>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <div className="text-3xl font-bold text-green-600">{correctCount}</div>
                <div className="text-sm text-gray-600">答对</div>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <div className="text-3xl font-bold text-purple-600">{accuracy}%</div>
                <div className="text-sm text-gray-600">正确率</div>
              </div>
            </div>

            <div className="space-y-3">
              <Button onClick={handleRestart} className="w-full" size="lg">
                <RotateCcw className="w-4 h-4 mr-2" />
                再学一组
              </Button>
              <Button onClick={handleBackToHome} variant="outline" className="w-full" size="lg">
                返回首页
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <Button
              variant="ghost"
              className="text-white hover:bg-white/20"
              onClick={handleBackToHome}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              返回
            </Button>
            <span className="text-sm font-medium">
              {currentIndex + 1} / {words.length}
            </span>
          </div>
          <Progress value={progress} className="h-2 bg-white/20" />
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <Card className="shadow-2xl">
          <CardContent className="p-8 md:p-12">
            {/* 单词卡片 */}
            <div className="text-center mb-8">
              <div className="flex items-center justify-center gap-4 mb-4">
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                  {currentWord.word}
                </h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={playPronunciation}
                  className="hover:bg-blue-50"
                >
                  <Volume2 className="w-6 h-6 text-blue-600" />
                </Button>
              </div>
              
              <p className="text-lg text-gray-600 mb-6">{currentWord.pronunciation}</p>

              {!showAnswer && (
                <Button
                  onClick={() => setShowAnswer(true)}
                  variant="outline"
                  size="lg"
                  className="mb-6"
                >
                  显示答案
                </Button>
              )}

              {showAnswer && (
                <div className="space-y-6 animate-in fade-in duration-300">
                  <div className="p-6 bg-blue-50 rounded-lg text-left">
                    <h3 className="font-semibold text-blue-900 mb-2">释义</h3>
                    <p className="text-lg text-gray-900 mb-2">{currentWord.translation}</p>
                    <p className="text-sm text-gray-600">{currentWord.definition}</p>
                  </div>

                  <div className="p-6 bg-green-50 rounded-lg text-left">
                    <h3 className="font-semibold text-green-900 mb-2">例句</h3>
                    <p className="text-gray-900 mb-2">{currentWord.example}</p>
                    <p className="text-sm text-gray-600">{currentWord.exampleTranslation}</p>
                  </div>

                  {currentWord.synonyms.length > 0 && (
                    <div className="p-6 bg-purple-50 rounded-lg text-left">
                      <h3 className="font-semibold text-purple-900 mb-2">同义词</h3>
                      <p className="text-gray-900">{currentWord.synonyms.join(', ')}</p>
                    </div>
                  )}

                  <div className="flex gap-4 pt-4">
                    <Button
                      onClick={() => handleAnswer(false)}
                      variant="outline"
                      size="lg"
                      className="flex-1 h-14 border-red-200 hover:bg-red-50 hover:border-red-300"
                    >
                      <X className="w-5 h-5 mr-2 text-red-600" />
                      <span className="text-red-600">不认识</span>
                    </Button>
                    <Button
                      onClick={() => handleAnswer(true)}
                      size="lg"
                      className="flex-1 h-14 bg-green-600 hover:bg-green-700"
                    >
                      <Check className="w-5 h-5 mr-2" />
                      认识
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Learn;
