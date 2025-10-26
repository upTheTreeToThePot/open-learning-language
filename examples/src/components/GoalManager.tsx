import { useState } from 'react';
import { StudyGoal } from '@/types/word';
import { GoalSetting } from './GoalSetting';
import { GoalCountdown } from './GoalCountdown';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Plus, Target, Trophy, Clock } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

interface GoalManagerProps {
  goals: StudyGoal[];
  onUpdateGoals: (goals: StudyGoal[]) => void;
}

export const GoalManager = ({ goals, onUpdateGoals }: GoalManagerProps) => {
  const [showGoalSetting, setShowGoalSetting] = useState(false);
  const [editingGoal, setEditingGoal] = useState<StudyGoal | null>(null);

  const handleAddGoal = (goalData: Omit<StudyGoal, 'id'>) => {
    const newGoal: StudyGoal = {
      ...goalData,
      id: `goal_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    };
    
    onUpdateGoals([...goals, newGoal]);
    setShowGoalSetting(false);
  };

  const handleCompleteGoal = (goalId: string) => {
    const updatedGoals = goals.map(goal => 
      goal.id === goalId 
        ? { ...goal, isActive: false }
        : goal
    );
    onUpdateGoals(updatedGoals);
    
    toast({
      title: "恭喜完成目标！🎉",
      description: "继续保持这种学习节奏！"
    });
  };

  const handleDeleteGoal = (goalId: string) => {
    const updatedGoals = goals.filter(goal => goal.id !== goalId);
    onUpdateGoals(updatedGoals);
    
    toast({
      title: "目标已删除",
      description: "目标已从列表中移除"
    });
  };

  const handleEditGoal = (goal: StudyGoal) => {
    setEditingGoal(goal);
    setShowGoalSetting(true);
  };

  const handleUpdateGoal = (goalData: Omit<StudyGoal, 'id'>) => {
    if (!editingGoal) return;
    
    const updatedGoals = goals.map(goal => 
      goal.id === editingGoal.id 
        ? { ...goalData, id: editingGoal.id }
        : goal
    );
    onUpdateGoals(updatedGoals);
    setEditingGoal(null);
    setShowGoalSetting(false);
    
    toast({
      title: "目标已更新",
      description: "目标信息已成功更新"
    });
  };

  const activeGoals = goals.filter(goal => goal.isActive);
  const completedGoals = goals.filter(goal => !goal.isActive);

  const getGoalStats = () => {
    const totalWords = activeGoals.reduce((sum, goal) => sum + goal.targetWords, 0);
    const studiedWords = activeGoals.reduce((sum, goal) => sum + goal.currentWords, 0);
    const overdue = activeGoals.filter(goal => goal.deadline < Date.now()).length;
    
    return { totalWords, studiedWords, overdue, completed: completedGoals.length };
  };

  const stats = getGoalStats();

  return (
    <div className="space-y-6">
      {/* 目标统计 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="text-center">
          <CardContent className="pt-4">
            <Target className="w-6 h-6 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold">{activeGoals.length}</div>
            <div className="text-sm text-muted-foreground">活跃目标</div>
          </CardContent>
        </Card>
        
        <Card className="text-center">
          <CardContent className="pt-4">
            <Trophy className="w-6 h-6 text-success mx-auto mb-2" />
            <div className="text-2xl font-bold text-success">{stats.completed}</div>
            <div className="text-sm text-muted-foreground">已完成</div>
          </CardContent>
        </Card>
        
        <Card className="text-center">
          <CardContent className="pt-4">
            <Clock className="w-6 h-6 text-warning mx-auto mb-2" />
            <div className="text-2xl font-bold text-warning">{stats.overdue}</div>
            <div className="text-sm text-muted-foreground">已过期</div>
          </CardContent>
        </Card>
        
        <Card className="text-center">
          <CardContent className="pt-4">
            <div className="text-primary text-lg font-semibold">
              {stats.totalWords > 0 ? Math.round((stats.studiedWords / stats.totalWords) * 100) : 0}%
            </div>
            <div className="text-sm text-muted-foreground">总体进度</div>
          </CardContent>
        </Card>
      </div>

      {/* 目标列表头部 */}
      <div className="flex justify-between items-center">
        <h3 className="text-2xl font-bold">我的学习目标</h3>
        <Button
          onClick={() => {
            setEditingGoal(null);
            setShowGoalSetting(true);
          }}
          className="btn-hero"
        >
          <Plus className="w-4 h-4 mr-2" />
          新建目标
        </Button>
      </div>

      {/* 活跃目标 */}
      {activeGoals.length > 0 && (
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-primary">进行中的目标</h4>
          <GoalCountdown
            goals={activeGoals}
            onCompleteGoal={handleCompleteGoal}
            onDeleteGoal={handleDeleteGoal}
            onEditGoal={handleEditGoal}
          />
        </div>
      )}

      {/* 已完成目标 */}
      {completedGoals.length > 0 && (
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-success">已完成的目标</h4>
          <GoalCountdown
            goals={completedGoals}
            onCompleteGoal={handleCompleteGoal}
            onDeleteGoal={handleDeleteGoal}
            onEditGoal={handleEditGoal}
          />
        </div>
      )}

      {/* 空状态 */}
      {goals.length === 0 && (
        <GoalCountdown
          goals={[]}
          onCompleteGoal={handleCompleteGoal}
          onDeleteGoal={handleDeleteGoal}
          onEditGoal={handleEditGoal}
        />
      )}

      {/* 目标设定弹窗 */}
      <Dialog open={showGoalSetting} onOpenChange={(open) => {
        setShowGoalSetting(open);
        if (!open) setEditingGoal(null);
      }}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              {editingGoal ? '编辑目标' : '新建学习目标'}
            </DialogTitle>
          </DialogHeader>
          <GoalSetting
            onAddGoal={editingGoal ? handleUpdateGoal : handleAddGoal}
            onClose={() => {
              setShowGoalSetting(false);
              setEditingGoal(null);
            }}
            initialData={editingGoal || undefined}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
};