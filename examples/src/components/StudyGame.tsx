import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Word, StudyMode } from '@/types/word';
import { WordCard } from './WordCard';
import { CheckCircle, XCircle, RotateCcw, ArrowRight } from 'lucide-react';

interface StudyGameProps {
  words: Word[];
  mode: StudyMode;
  onComplete: (results: { correct: number; total: number }) => void;
  onBack: () => void;
}

export const StudyGame = ({ words, mode, onComplete, onBack }: StudyGameProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [showAnswer, setShowAnswer] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [gameFinished, setGameFinished] = useState(false);

  const currentWord = words[currentIndex];
  const progress = ((currentIndex + 1) / words.length) * 100;

  const generateFillBlankWord = (word: string) => {
    const length = word.length;
    const blanksCount = Math.ceil(length * 0.3); // 30% 的字母变成空白
    const positions = new Set<number>();
    
    while (positions.size < blanksCount) {
      positions.add(Math.floor(Math.random() * length));
    }
    
    return word.split('').map((char, index) => 
      positions.has(index) ? '_' : char
    ).join(' ');
  };

  const checkAnswer = () => {
    const correct = userAnswer.toLowerCase().trim() === currentWord.word.toLowerCase();
    setIsCorrect(correct);
    setShowAnswer(true);
    
    if (correct) {
      setCorrectCount(prev => prev + 1);
    }
  };

  const nextWord = () => {
    if (currentIndex < words.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setUserAnswer('');
      setShowAnswer(false);
      setIsCorrect(null);
    } else {
      setGameFinished(true);
    }
  };

  const renderGameContent = () => {
    switch (mode) {
      case 'learn':
        return (
          <div className="space-y-6">
            <WordCard word={currentWord} showAnswer={true} />
            <div className="flex justify-center">
              <Button onClick={nextWord} className="btn-hero">
                {currentIndex < words.length - 1 ? '下一个' : '完成学习'}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        );

      case 'fill-blank':
        return (
          <div className="space-y-6">
            <WordCard word={currentWord} showAnswer={showAnswer} />
            <Card className="word-card">
              <CardContent className="pt-6">
                <div className="text-center space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold mb-2">填写缺失的字母</h3>
                    <div className="text-2xl font-mono tracking-wider text-primary">
                      {generateFillBlankWord(currentWord.word)}
                    </div>
                  </div>
                  
                  {!showAnswer && (
                    <div className="space-y-4">
                      <Input
                        value={userAnswer}
                        onChange={(e) => setUserAnswer(e.target.value)}
                        placeholder="输入完整单词"
                        className="text-center text-lg"
                        onKeyPress={(e) => e.key === 'Enter' && checkAnswer()}
                      />
                      <Button onClick={checkAnswer} disabled={!userAnswer.trim()}>
                        提交答案
                      </Button>
                    </div>
                  )}

                  {showAnswer && (
                    <div className="space-y-4">
                      <div className={`flex items-center justify-center gap-2 text-lg font-semibold ${
                        isCorrect ? 'text-success' : 'text-error'
                      }`}>
                        {isCorrect ? <CheckCircle className="w-6 h-6" /> : <XCircle className="w-6 h-6" />}
                        {isCorrect ? '正确！' : '错误'}
                      </div>
                      <Button onClick={nextWord} className="btn-hero">
                        {currentIndex < words.length - 1 ? '下一个' : '完成练习'}
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'spelling':
        return (
          <div className="space-y-6">
            <Card className="word-card">
              <CardContent className="pt-6 text-center space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2">根据释义拼写单词</h3>
                  <p className="text-base text-muted-foreground mb-2">{currentWord.pronunciation}</p>
                  <p className="text-lg">{currentWord.definition}</p>
                  <p className="text-base text-accent font-medium">{currentWord.translation}</p>
                </div>

                {!showAnswer && (
                  <div className="space-y-4">
                    <Input
                      value={userAnswer}
                      onChange={(e) => setUserAnswer(e.target.value)}
                      placeholder="拼写单词"
                      className="text-center text-lg"
                      onKeyPress={(e) => e.key === 'Enter' && checkAnswer()}
                    />
                    <Button onClick={checkAnswer} disabled={!userAnswer.trim()}>
                      提交答案
                    </Button>
                  </div>
                )}

                {showAnswer && (
                  <div className="space-y-4">
                    <div className={`flex items-center justify-center gap-2 text-lg font-semibold ${
                      isCorrect ? 'text-success' : 'text-error'
                    }`}>
                      {isCorrect ? <CheckCircle className="w-6 h-6" /> : <XCircle className="w-6 h-6" />}
                      {isCorrect ? '正确！' : `错误，正确答案是: ${currentWord.word}`}
                    </div>
                    <Button onClick={nextWord} className="btn-hero">
                      {currentIndex < words.length - 1 ? '下一个' : '完成练习'}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {showAnswer && (
              <WordCard word={currentWord} showAnswer={true} />
            )}
          </div>
        );

      default:
        return null;
    }
  };

  useEffect(() => {
    if (gameFinished) {
      onComplete({ correct: correctCount, total: words.length });
    }
  }, [gameFinished, correctCount, words.length, onComplete]);

  if (gameFinished) {
    return (
      <Card className="word-card text-center">
        <CardContent className="pt-6 space-y-6">
          <div className="space-y-4">
            <div className="text-6xl">🎉</div>
            <h2 className="text-2xl font-bold">练习完成！</h2>
            <div className="text-lg">
              正确率: <span className="text-primary font-bold">
                {((correctCount / words.length) * 100).toFixed(1)}%
              </span>
            </div>
            <div className="text-muted-foreground">
              答对 {correctCount} 题，共 {words.length} 题
            </div>
          </div>
          
          <div className="flex gap-4 justify-center">
            <Button onClick={onBack} variant="outline">
              返回主页
            </Button>
            <Button onClick={() => window.location.reload()} className="btn-hero">
              <RotateCcw className="w-4 h-4 mr-2" />
              再练一次
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button onClick={onBack} variant="outline">返回</Button>
        <div className="text-sm text-muted-foreground">
          {currentIndex + 1} / {words.length}
        </div>
      </div>

      <div className="space-y-2">
        <Progress value={progress} className="h-2 progress-glow" />
        <div className="text-center text-sm text-muted-foreground">
          进度: {progress.toFixed(0)}%
        </div>
      </div>

      {renderGameContent()}
    </div>
  );
};