import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLearnStore } from '@/store/useLearnStore';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Volume2, Trash2, BookOpen } from 'lucide-react';
import { Word } from '@/types/word';
import { WORD_CATEGORIES } from '@/data/words';

const Mistakes = () => {
  const navigate = useNavigate();
  const { wrongWords, removeWrongWord } = useLearnStore();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const playPronunciation = (word: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.lang = 'en-US';
      utterance.rate = 0.8;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleRemove = (wordId: string) => {
    removeWrongWord(wordId);
  };

  const toggleExpand = (wordId: string) => {
    setExpandedId(expandedId === wordId ? null : wordId);
  };

  if (wrongWords.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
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
            <h1 className="text-2xl md:text-3xl font-bold">错词本</h1>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 py-12">
          <Card className="shadow-lg">
            <CardContent className="p-12 text-center">
              <div className="text-6xl mb-4">🎉</div>
              <h2 className="text-2xl font-bold mb-2">太棒了！</h2>
              <p className="text-gray-600 mb-6">你还没有错词，继续保持！</p>
              <Button onClick={() => navigate('/learn')}>
                <BookOpen className="w-4 h-4 mr-2" />
                开始学习
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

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
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">错词本</h1>
              <p className="text-blue-100 mt-2">共 {wrongWords.length} 个错词</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6 space-y-4">
        {wrongWords.map((wrongWord) => {
          const word = wrongWord.word;
          const isExpanded = expandedId === word.id;

          return (
            <Card key={word.id} className="shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 
                        className="text-2xl font-bold cursor-pointer hover:text-blue-600"
                        onClick={() => toggleExpand(word.id)}
                      >
                        {word.word}
                      </h3>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => playPronunciation(word.word)}
                        className="hover:bg-blue-50"
                      >
                        <Volume2 className="w-5 h-5 text-blue-600" />
                      </Button>
                    </div>
                    
                    <p className="text-gray-600 mb-2">{word.pronunciation}</p>
                    
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant="secondary">
                        {WORD_CATEGORIES[word.category]}
                      </Badge>
                      <Badge variant="destructive">
                        错误 {wrongWord.wrongCount} 次
                      </Badge>
                    </div>
                  </div>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleRemove(word.id)}
                    className="hover:bg-red-50 text-red-600"
                  >
                    <Trash2 className="w-5 h-5" />
                  </Button>
                </div>

                {isExpanded && (
                  <div className="space-y-4 pt-4 border-t animate-in fade-in duration-300">
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <h4 className="font-semibold text-blue-900 mb-2">释义</h4>
                      <p className="text-lg text-gray-900 mb-2">{word.translation}</p>
                      <p className="text-sm text-gray-600">{word.definition}</p>
                    </div>

                    <div className="p-4 bg-green-50 rounded-lg">
                      <h4 className="font-semibold text-green-900 mb-2">例句</h4>
                      <p className="text-gray-900 mb-2">{word.example}</p>
                      <p className="text-sm text-gray-600">{word.exampleTranslation}</p>
                    </div>

                    {word.synonyms.length > 0 && (
                      <div className="p-4 bg-purple-50 rounded-lg">
                        <h4 className="font-semibold text-purple-900 mb-2">同义词</h4>
                        <p className="text-gray-900">{word.synonyms.join(', ')}</p>
                      </div>
                    )}
                  </div>
                )}

                {!isExpanded && (
                  <Button
                    variant="link"
                    onClick={() => toggleExpand(word.id)}
                    className="mt-2 p-0 h-auto"
                  >
                    查看详情
                  </Button>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default Mistakes;
