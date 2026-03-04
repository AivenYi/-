import { 
  Calendar, 
  Clock, 
  Star, 
  Trophy, 
  Zap,
  CheckCircle2,
  Film,
  Mic,
  Wand2,
  Share2,
  Users,
  BookOpen,
  Code,
  Palette,
  Globe
} from 'lucide-react';
import React from 'react';

export interface Task {
  id: string;
  name: string;
  description: string;
  reward: number;
  difficulty: number;
  icon: any; // Using any to avoid complex ReactNode type issues in data file
  category: string;
}

export interface TaskCategory {
  id: string;
  name: string;
  icon: any;
  tasks: Task[];
}

export const taskCategories: TaskCategory[] = [
  {
    id: 'daily',
    name: '日常任务',
    icon: Calendar,
    tasks: [
      {
        id: 'R01',
        name: 'AI视频基础切片剪辑',
        description: '基于专区官方授权的直播/素材内容，使用AI剪辑工具完成切片剪辑',
        reward: 10,
        difficulty: 1,
        icon: Film,
        category: 'daily',
      },
      {
        id: 'R02',
        name: 'AI口播短视频创作',
        description: '使用AI工具完成口播短视频全流程制作，主题不限',
        reward: 10,
        difficulty: 1,
        icon: Mic,
        category: 'daily',
      },
      {
        id: 'R03',
        name: 'AI视频二次创作优化',
        description: '对自己已发布的AI视频，使用AI工具进行二次优化升级',
        reward: 5,
        difficulty: 1,
        icon: Wand2,
        category: 'daily',
      },
      {
        id: 'R04',
        name: 'AI视频创作打卡',
        description: '每日在专区社群分享自己的AI视频创作进度、心得',
        reward: 2,
        difficulty: 1,
        icon: CheckCircle2,
        category: 'daily',
      },
      {
        id: 'R05',
        name: 'AI视频传播推广',
        description: '转发专区官方优质AI视频作品、活动信息完成推广传播',
        reward: 5,
        difficulty: 1,
        icon: Share2,
        category: 'daily',
      },
    ],
  },
  {
    id: 'weekly',
    name: '周常任务',
    icon: Clock,
    tasks: [
      {
        id: 'W01',
        name: '系列AI口播短视频创作',
        description: '围绕固定主题，制作系列化AI口播短视频，形成完整内容矩阵',
        reward: 80,
        difficulty: 3,
        icon: Film,
        category: 'weekly',
      },
      {
        id: 'W02',
        name: 'AI剧情短视频/短剧创作',
        description: '使用AI工具完成原创剧情类短视频/竖屏短剧制作',
        reward: 100,
        difficulty: 3,
        icon: BookOpen,
        category: 'weekly',
      },
      {
        id: 'W03',
        name: 'AI数字人专属视频制作',
        description: '使用AI数字人工具，制作专属定制化数字人视频',
        reward: 120,
        difficulty: 3,
        icon: Users,
        category: 'weekly',
      },
      {
        id: 'W04',
        name: 'AI视频特效创意制作',
        description: '使用AI特效工具，为视频制作专属创意特效',
        reward: 60,
        difficulty: 2,
        icon: Zap,
        category: 'weekly',
      },
      {
        id: 'W05',
        name: 'AI视频创作教程输出',
        description: '基于实操经验，制作AI视频创作零基础图文/视频教程',
        reward: 150,
        difficulty: 3,
        icon: BookOpen,
        category: 'weekly',
      },
    ],
  },
  {
    id: 'monthly',
    name: '月度任务',
    icon: Star,
    tasks: [
      {
        id: 'M01',
        name: '系列AI竖屏短剧全案创作',
        description: '围绕固定IP/主题，制作完整系列化AI竖屏短剧',
        reward: 800,
        difficulty: 4,
        icon: Film,
        category: 'monthly',
      },
      {
        id: 'M02',
        name: 'AI视频工具开发/优化',
        description: '开发、优化AI视频创作相关工具、插件、脚本、模板',
        reward: 300,
        difficulty: 4,
        icon: Code,
        category: 'monthly',
      },
      {
        id: 'M03',
        name: 'AI视频素材库搭建',
        description: '制作AI视频创作专属素材库，包括数字人模型、场景素材等',
        reward: 300,
        difficulty: 3,
        icon: Palette,
        category: 'monthly',
      },
      {
        id: 'M04',
        name: '专区AI视频账号矩阵运维',
        description: '负责专区官方自媒体账号的AI视频内容更新、运营、维护',
        reward: 500,
        difficulty: 4,
        icon: Globe,
        category: 'monthly',
      },
      {
        id: 'M05',
        name: 'AI视频商业全案落地',
        description: '为合作企业/商家，制作完整的AI视频商业推广全案',
        reward: 1000,
        difficulty: 5,
        icon: Trophy,
        category: 'monthly',
      },
    ],
  },
];

export const getAllTasks = () => {
  return taskCategories.flatMap(c => c.tasks);
};

export const getTaskById = (id: string) => {
  return getAllTasks().find(t => t.id === id);
};
