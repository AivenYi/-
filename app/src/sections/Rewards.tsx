import { useEffect, useRef, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Gift, 
  Zap, 
  BookOpen, 
  TrendingUp, 
  Briefcase,
  Users,
  Award,
  Settings,
  Crown,
  Star,
  Lock,
  Unlock,
  CheckCircle2,
  Coins
} from 'lucide-react';
import ExpandableCard from '@/components/ExpandableCard';
import { useUser, type UserLevel } from '@/context/UserContext';

interface RewardItem {
  id: string;
  name: string;
  description: string;
  cost: number;
  icon: React.ReactNode;
  restriction: string;
  minLevel: UserLevel;
}

interface RewardCategory {
  id: string;
  name: string;
  icon: React.ReactNode;
  items: RewardItem[];
}

const rewardCategories: RewardCategory[] = [
  {
    id: 'tools',
    name: '工具资源',
    icon: <Settings className="w-5 h-5" />,
    items: [
      {
        id: 'T01',
        name: '主流AI视频工具会员周卡',
        description: '剪映专业版、即梦AI、HeyGen、可灵AI等任选',
        cost: 100,
        icon: <Zap className="w-6 h-6" />,
        restriction: '全等级可兑换，每月最多4次',
        minLevel: 'seed',
      },
      {
        id: 'T02',
        name: '主流AI视频工具会员月卡',
        description: '剪映专业版、即梦AI、HeyGen、可灵AI等任选',
        cost: 300,
        icon: <Zap className="w-6 h-6" />,
        restriction: '视频创作者及以上可兑换，每月最多2次',
        minLevel: 'sprout',
      },
      {
        id: 'T03',
        name: '主流AI视频工具会员年卡',
        description: '剪映专业版、即梦AI、HeyGen、可灵AI等任选',
        cost: 3000,
        icon: <Zap className="w-6 h-6" />,
        restriction: '视频创作达人及以上可兑换，每年最多1次',
        minLevel: 'ear',
      },
      {
        id: 'T04',
        name: '专区官方AI视频素材库永久权限',
        description: '数字人模型、场景素材、特效模板、配音音色等',
        cost: 500,
        icon: <Gift className="w-6 h-6" />,
        restriction: '视频创作者及以上可兑换，永久有效',
        minLevel: 'sprout',
      },
    ],
  },
  {
    id: 'tutorial',
    name: '教程指导',
    icon: <BookOpen className="w-5 h-5" />,
    items: [
      {
        id: 'TU01',
        name: 'AI视频创作零基础一对一指导',
        description: '30分钟，入门工具使用、基础创作流程',
        cost: 200,
        icon: <Users className="w-6 h-6" />,
        restriction: '全等级可兑换，每月最多4次',
        minLevel: 'seed',
      },
      {
        id: 'TU02',
        name: 'AI视频进阶创作一对一指导',
        description: '60分钟，短剧创作、数字人定制、特效制作',
        cost: 500,
        icon: <Users className="w-6 h-6" />,
        restriction: '视频创作者及以上可兑换，每月最多2次',
        minLevel: 'sprout',
      },
      {
        id: 'TU03',
        name: 'AI视频商业落地一对一全案指导',
        description: '90分钟，商业变现、账号运营、企业全案',
        cost: 1000,
        icon: <Users className="w-6 h-6" />,
        restriction: '视频创作达人及以上可兑换，每月最多1次',
        minLevel: 'ear',
      },
    ],
  },
  {
    id: 'traffic',
    name: '流量扶持',
    icon: <TrendingUp className="w-5 h-5" />,
    items: [
      {
        id: 'TR01',
        name: '专区官方全渠道作品推广',
        description: '公众号、社群、官方账号转发推荐',
        cost: 200,
        icon: <TrendingUp className="w-6 h-6" />,
        restriction: '全等级可兑换，每月最多4次',
        minLevel: 'seed',
      },
      {
        id: 'TR02',
        name: '专区官方作品置顶推荐1周',
        description: '官方账号、社群、知识库首页置顶',
        cost: 500,
        icon: <TrendingUp className="w-6 h-6" />,
        restriction: '视频创作者及以上可兑换，每月最多2次',
        minLevel: 'sprout',
      },
      {
        id: 'TR03',
        name: '专区官方全渠道IP打造扶持1个月',
        description: '专属人设打造、内容策划、全渠道推广',
        cost: 3000,
        icon: <Crown className="w-6 h-6" />,
        restriction: '视频创作达人及以上可兑换，每年最多2次',
        minLevel: 'ear',
      },
    ],
  },
  {
    id: 'business',
    name: '商业对接',
    icon: <Briefcase className="w-5 h-5" />,
    items: [
      {
        id: 'B01',
        name: '专区官方商业合作项目对接优先权',
        description: '按项目需求匹配商业合作机会',
        cost: 1000,
        icon: <Briefcase className="w-6 h-6" />,
        restriction: '视频创作达人及以上可兑换',
        minLevel: 'ear',
      },
      {
        id: 'B02',
        name: '专区官方企业合作商入驻资格1年',
        description: '企业主体专属入驻资格',
        cost: 3000,
        icon: <Briefcase className="w-6 h-6" />,
        restriction: '企业主体/视频创作导师可兑换',
        minLevel: 'harvest',
      },
    ],
  },
  {
    id: 'honor',
    name: '荣誉定制',
    icon: <Award className="w-5 h-5" />,
    items: [
      {
        id: 'H01',
        name: '专区官方优质创作者认证证书',
        description: '官方认证，彰显创作实力',
        cost: 500,
        icon: <Award className="w-6 h-6" />,
        restriction: '视频创作者及以上可兑换',
        minLevel: 'sprout',
      },
      {
        id: 'H02',
        name: '专区官方全渠道个人/企业公示表彰',
        description: '全渠道公示表彰，提升影响力',
        cost: 200,
        icon: <Star className="w-6 h-6" />,
        restriction: '全等级可兑换',
        minLevel: 'seed',
      },
      {
        id: 'H03',
        name: '专区年度AI视频创作盛典提名资格',
        description: '年度盛典提名，角逐最高荣誉',
        cost: 1000,
        icon: <Crown className="w-6 h-6" />,
        restriction: '视频创作达人及以上可兑换',
        minLevel: 'ear',
      },
    ],
  },
];

const levelOrder: UserLevel[] = ['seed', 'sprout', 'ear', 'harvest', 'miracle'];

const Rewards = () => {
  const { coins, level, redeemReward, inventory } = useUser();
  const [, setActiveTab] = useState('tools');
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const checkLevel = (requiredLevel: UserLevel) => {
    const currentIndex = levelOrder.indexOf(level);
    const requiredIndex = levelOrder.indexOf(requiredLevel);
    return currentIndex >= requiredIndex;
  };

  return (
    <section ref={sectionRef} className="py-24 w-full relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-72 h-72 bg-gradient-to-br from-hajimi-lavender/20 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-br from-gold/10 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="section-container relative z-10">
        {/* Section Header */}
        <div 
          className={`text-center mb-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <Badge variant="outline" className="mb-4 px-4 py-1 border-gold/30 text-gold">
            兑换权益
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-6 mb-4">
            星梦欢乐币
            <span className="text-gradient">兑换权益</span>
          </h2>
          <p className="text-lg text-neutral-5 max-w-2xl mx-auto">
            所有兑换权益100%围绕AI视频创作配套，按会员等级设置对应兑换权限
          </p>
        </div>

        {/* User Balance Card */}
        <div 
          className={`mb-8 transition-all duration-700 delay-100 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <Card className="card-skeuo bg-gradient-to-r from-gold/10 to-gold-light/10">
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gold to-gold-light flex items-center justify-center">
                    <Coins className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-neutral-5">我的星梦欢乐币</p>
                    <p className="text-3xl font-bold text-gold">{coins}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-neutral-5">
                  <CheckCircle2 className="w-4 h-4 text-gold" />
                  <span>完成任务即可获取欢乐币</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Reward Tabs */}
        <div 
          className={`transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <Tabs defaultValue="tools" className="w-full" onValueChange={setActiveTab}>
            <TabsList className="w-full max-w-3xl mx-auto mb-8 flex flex-wrap justify-center gap-2 bg-transparent">
              {rewardCategories.map((category) => (
                <TabsTrigger
                  key={category.id}
                  value={category.id}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/80 shadow-skeuo data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold data-[state=active]:to-gold-light data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300"
                >
                  {category.icon}
                  <span className="text-sm font-medium">{category.name}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            {rewardCategories.map((category) => (
              <TabsContent key={category.id} value={category.id} className="mt-0">
                <div className="grid md:grid-cols-2 gap-4">
                  {category.items.map((item, index) => {
                    const isOwned = inventory.includes(item.id);
                    const canAfford = coins >= item.cost;
                    const levelMet = checkLevel(item.minLevel);
                    const canRedeem = !isOwned && canAfford && levelMet;

                    return (
                    <ExpandableCard
                      key={item.id}
                      id={item.id}
                      title={item.name}
                      icon={item.icon}
                      content={
                        <div className="flex flex-col gap-2">
                           <p className="text-sm text-neutral-500 line-clamp-2 mb-2">
                              {item.description}
                           </p>
                           <div className="flex flex-wrap items-center gap-2 mt-auto">
                              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gradient-to-r from-gold/10 to-gold-light/10">
                                <Zap className="w-3.5 h-3.5 text-gold" />
                                <span className="font-semibold text-gold text-sm">
                                  {item.cost}
                                </span>
                              </div>
                              <div className="flex items-center gap-1 text-xs text-neutral-4">
                                {levelMet ? <Unlock className="w-3 h-3 text-green-500" /> : <Lock className="w-3 h-3 text-red-500" />}
                                <span>{item.restriction}</span>
                              </div>
                           </div>
                           {isOwned && (
                             <div className="mt-2 text-xs text-green-600 flex items-center gap-1">
                               <CheckCircle2 className="w-3 h-3" /> 已拥有
                             </div>
                           )}
                        </div>
                      }
                      expandedContent={
                        <div className="space-y-6">
                           <div className="bg-neutral-50 p-4 rounded-2xl">
                              <h4 className="font-semibold text-neutral-700 mb-2 flex items-center gap-2">
                                <Coins className="w-4 h-4 text-gold" />
                                兑换消耗
                              </h4>
                              <div className="text-2xl font-bold text-gold flex items-center gap-2">
                                -{item.cost} <span className="text-sm font-normal text-neutral-500">星梦欢乐币</span>
                              </div>
                           </div>
                           
                           <div>
                              <h4 className="font-semibold text-neutral-700 mb-2">权益详情</h4>
                              <p className="text-neutral-600 leading-relaxed">{item.description}</p>
                           </div>

                           <div>
                              <h4 className="font-semibold text-neutral-700 mb-2">兑换限制</h4>
                              <div className="flex items-center gap-2 text-neutral-600">
                                {levelMet ? <Unlock className="w-4 h-4 text-green-500" /> : <Lock className="w-4 h-4 text-red-500" />}
                                {item.restriction}
                                {!levelMet && <span className="text-xs text-red-500">(等级不足)</span>}
                              </div>
                           </div>

                           <button 
                             className={`w-full py-3 rounded-xl font-semibold shadow-lg transition-all ${
                               canRedeem 
                                 ? 'bg-gradient-to-r from-gold to-gold-light text-white hover:shadow-gold/30 hover:-translate-y-1' 
                                 : 'bg-neutral-200 text-neutral-400 cursor-not-allowed'
                             }`}
                             onClick={() => {
                               if (canRedeem) {
                                 redeemReward(item.id, item.cost, item.name);
                               }
                             }}
                             disabled={!canRedeem}
                           >
                              {isOwned ? '已兑换' : !canAfford ? '欢乐币不足' : !levelMet ? '等级不足' : '立即兑换'}
                           </button>
                        </div>
                      }
                    />
                  )})}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </section>
  );
};

export default Rewards;
