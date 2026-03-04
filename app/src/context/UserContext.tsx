import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { toast } from 'sonner';

// Define types
export type UserLevel = 'seed' | 'sprout' | 'ear' | 'harvest' | 'miracle';

export interface UserState {
  coins: number;
  level: UserLevel;
  completedTasks: string[]; // Task IDs
  acceptedTasks: string[]; // Task IDs
  inventory: string[]; // Reward IDs
  creationCount: number;
}

interface UserContextType extends UserState {
  addCoins: (amount: number) => void;
  deductCoins: (amount: number) => boolean;
  acceptTask: (taskId: string) => void;
  completeTask: (taskId: string, reward: number) => void;
  redeemReward: (rewardId: string, cost: number, name: string) => boolean;
  incrementCreationCount: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

const INITIAL_STATE: UserState = {
  coins: 100, // Initial welcome bonus
  level: 'seed',
  completedTasks: [],
  acceptedTasks: [],
  inventory: [],
  creationCount: 0,
};

export const UserProvider = ({ children }: { children: ReactNode }) => {
  // Load from local storage or use initial state
  const [state, setState] = useState<UserState>(() => {
    try {
      const saved = localStorage.getItem('userState');
      return saved ? { ...INITIAL_STATE, ...JSON.parse(saved) } : INITIAL_STATE;
    } catch (error) {
      console.error('Failed to load user state:', error);
      return INITIAL_STATE;
    }
  });

  // Save to local storage whenever state changes
  useEffect(() => {
    localStorage.setItem('userState', JSON.stringify(state));
  }, [state]);

  // Calculate level based on coins and creation count
  useEffect(() => {
    let newLevel: UserLevel = 'seed';
    const { coins, creationCount } = state;

    if (coins >= 50000) newLevel = 'miracle';
    else if (coins >= 30000 && creationCount >= 50) newLevel = 'harvest';
    else if (coins >= 10000 && creationCount >= 30) newLevel = 'ear';
    else if (coins >= 3000 && creationCount >= 10) newLevel = 'sprout';
    else newLevel = 'seed';

    if (newLevel !== state.level) {
      setState(prev => ({ ...prev, level: newLevel }));
      if (['sprout', 'ear', 'harvest', 'miracle'].includes(newLevel)) {
        toast.success(`恭喜！您的等级提升为 ${getLevelName(newLevel)}！`, {
          description: '解锁了新的权益和任务。',
          duration: 5000,
        });
      }
    }
  }, [state.coins, state.creationCount]);

  const addCoins = (amount: number) => {
    setState(prev => ({ ...prev, coins: prev.coins + amount }));
  };

  const deductCoins = (amount: number): boolean => {
    if (state.coins >= amount) {
      setState(prev => ({ ...prev, coins: prev.coins - amount }));
      return true;
    }
    return false;
  };

  const acceptTask = (taskId: string) => {
    if (!state.acceptedTasks.includes(taskId) && !state.completedTasks.includes(taskId)) {
      setState(prev => ({ ...prev, acceptedTasks: [...prev.acceptedTasks, taskId] }));
      toast.success('任务已接受', { description: '请在“开始创作”中完成任务目标。' });
    }
  };

  const completeTask = (taskId: string, reward: number) => {
    if (!state.completedTasks.includes(taskId)) {
      setState(prev => ({
        ...prev,
        acceptedTasks: prev.acceptedTasks.filter(id => id !== taskId),
        completedTasks: [...prev.completedTasks, taskId],
        coins: prev.coins + reward
      }));
      toast.success(`任务完成！`, { description: `获得 ${reward} 星梦欢乐币` });
    }
  };

  const redeemReward = (rewardId: string, cost: number, name: string): boolean => {
    if (state.inventory.includes(rewardId)) {
      toast.error('您已经拥有该权益');
      return false;
    }

    if (deductCoins(cost)) {
      setState(prev => ({ ...prev, inventory: [...prev.inventory, rewardId] }));
      toast.success('兑换成功！', { description: `已获得 ${name}` });
      return true;
    } else {
      toast.error('欢乐币不足', { description: '快去完成任务获取更多欢乐币吧！' });
      return false;
    }
  };

  const incrementCreationCount = () => {
    setState(prev => ({ ...prev, creationCount: prev.creationCount + 1 }));
  };

  return (
    <UserContext.Provider value={{
      ...state,
      addCoins,
      deductCoins,
      acceptTask,
      completeTask,
      redeemReward,
      incrementCreationCount
    }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

// Helper
const getLevelName = (level: UserLevel) => {
  const names: Record<UserLevel, string> = {
    seed: '视频萌新',
    sprout: '视频创作者',
    ear: '视频创作达人',
    harvest: '视频创作导师',
    miracle: '专区管委会成员'
  };
  return names[level];
};
