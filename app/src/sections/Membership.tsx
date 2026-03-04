import { useEffect, useRef, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { 
  Sprout, 
  Leaf, 
  Wheat, 
  Crown, 
  Star, 
  CheckCircle2,
  Lock,
  Unlock
} from 'lucide-react';
import ExpandableCard from '@/components/ExpandableCard';
import { useUser, type UserLevel } from '@/context/UserContext';

interface MembershipLevel {
  id: UserLevel;
  name: string;
  subName: string;
  icon: React.ReactNode;
  badgeClass: string;
  condition: string;
  benefits: string[];
  color: string;
  coins: number;
}

const membershipLevels: MembershipLevel[] = [
  {
    id: 'seed',
    name: '视频萌新',
    subName: '种子谷',
    icon: <Sprout className="w-6 h-6" />,
    badgeClass: 'badge-seed',
    condition: '完成专区入驻申请，提交1条≥15秒的原创AI视频作品',
    benefits: [
      '解锁全部基础入门级AI视频任务池',
      '进入专区官方萌新交流群',
      '获取AI视频入门工具包、零基础教程',
      '可兑换萌新级基础创作权益',
    ],
    color: 'from-morandi-sage to-morandi-beige',
    coins: 0,
  },
  {
    id: 'sprout',
    name: '视频创作者',
    subName: '嫩芽谷',
    icon: <Leaf className="w-6 h-6" />,
    badgeClass: 'badge-sprout',
    condition: '累计获取≥3000星梦欢乐币，产出≥10条合规原创AI视频',
    benefits: [
      '解锁进阶任务池，任务基础奖励提升50%',
      '进入创作者专属交流群',
      '解锁核心AI视频教程库、商用素材库',
      '可组建3-10人AI视频共创小队',
      '小队完成任务享10%额外欢乐币加成',
    ],
    color: 'from-hajimi-lavender to-morandi-dusty',
    coins: 3000,
  },
  {
    id: 'ear',
    name: '视频创作达人',
    subName: '穗谷',
    icon: <Wheat className="w-6 h-6" />,
    badgeClass: 'badge-ear',
    condition: '累计获取≥10000星梦欢乐币，产出≥30条合规原创AI视频',
    benefits: [
      '解锁高阶任务池，任务基础奖励翻倍',
      '参与专区玩法更新、赛事活动的投票与提案',
      '解锁一对一高阶定制指导、商业变现对接优先权',
      '获得专区所有AI视频赛事、共创计划的优先参与权',
      '作品可获得专区官方全渠道流量扶持',
    ],
    color: 'from-hajimi-peach to-hajimi-pink',
    coins: 10000,
  },
  {
    id: 'harvest',
    name: '视频创作导师',
    subName: '丰收谷',
    icon: <Crown className="w-6 h-6" />,
    badgeClass: 'badge-harvest',
    condition: '累计获取≥30000星梦欢乐币，连续3个月进入创作贡献榜前10%',
    benefits: [
      '拥有专区规则修订、违规内容审核、任务验收的投票权',
      '分管专区对应板块（新人指导、教程开发等）',
      '每月可领取固定欢乐币俸禄',
      '可开设专区专属创作分站，招收学员',
      '获得专区商业项目优先合作权、全渠道IP打造扶持',
    ],
    color: 'from-gold to-gold-light',
    coins: 30000,
  },
  {
    id: 'miracle',
    name: '专区管委会成员',
    subName: '奇迹谷',
    icon: <Star className="w-6 h-6" />,
    badgeClass: 'badge-miracle',
    condition: '由导师团推举，全专区全员投票选举产生，任期1年',
    benefits: [
      '拥有专区最高管理权，统筹专区整体发展规划',
      '拥有规则制定、赛事审批、专项奖励发放的最终权限',
      '解锁专区最高荣誉与全渠道定制化IP打造权益',
    ],
    color: 'from-morandi-mist to-morandi-beige',
    coins: 50000,
  },
];

const Membership = () => {
  const { level: currentLevel, coins: currentCoins } = useUser();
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
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const getLevelIndex = (lvl: string) => membershipLevels.findIndex(l => l.id === lvl);
  const currentLevelIndex = getLevelIndex(currentLevel);

  return (
    <section ref={sectionRef} className="py-24 w-full relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-gold/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-br from-hajimi-pink/10 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="section-container relative z-10">
        {/* Section Header */}
        <div 
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <Badge variant="outline" className="mb-4 px-4 py-1 border-gold/30 text-gold">
            会员体系
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-6 mb-4">
            五大会员等级，解锁
            <span className="text-gradient">无限可能</span>
          </h2>
          <p className="text-lg text-neutral-5 max-w-2xl mx-auto">
            当前等级：<span className="font-bold text-gold">{membershipLevels.find(l => l.id === currentLevel)?.name}</span> | 当前欢乐币：<span className="font-bold text-gold">{currentCoins}</span>
          </p>
        </div>

        {/* Membership Levels Grid */}
        <div 
          className={`grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12 transition-all duration-700 delay-100 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {membershipLevels.map((level, index) => {
            const isUnlocked = index <= currentLevelIndex;
            const isCurrent = level.id === currentLevel;
            const isNext = index === currentLevelIndex + 1;
            
            // Calculate progress to next level
            let progress = 100;
            if (isNext) {
               // Previous level coin requirement
               const prevCoins = membershipLevels[index-1]?.coins || 0;
               // Current level coin requirement
               const targetCoins = level.coins;
               // Progress = (current - prev) / (target - prev)
               // But wait, the coins are cumulative. 
               // Example: Sprout needs 3000. Seed starts at 0. User has 500.
               // Progress = 500 / 3000 = 16%
               progress = Math.min(100, Math.max(0, (currentCoins / targetCoins) * 100));
            } else if (index > currentLevelIndex) {
               progress = 0;
            }

            return (
            <ExpandableCard
              key={level.id}
              id={level.id}
              title={level.name}
              subtitle={level.subName}
              icon={level.icon}
              className={`bg-gradient-to-br ${level.color} bg-opacity-10 ${isCurrent ? 'ring-2 ring-gold shadow-lg shadow-gold/20' : ''}`}
              content={
                <div className="mt-2">
                   <div className="flex items-center gap-2 text-neutral-600 text-sm mb-4">
                     {isUnlocked ? <Unlock className="w-4 h-4 text-green-500" /> : <Lock className="w-4 h-4" />}
                     <span>
                        {isUnlocked ? '已解锁' : `需要 ${level.coins.toLocaleString()} 星梦欢乐币`}
                     </span>
                   </div>
                   {/* Progress Bar */}
                   <div className="h-1.5 w-full bg-black/5 rounded-full overflow-hidden relative">
                      <div 
                        className={`h-full rounded-full transition-all duration-1000 ${isUnlocked ? 'bg-green-500' : 'bg-gold'}`}
                        style={{ width: `${progress}%` }} 
                      />
                   </div>
                   {!isUnlocked && (
                     <p className="text-xs text-right mt-1 text-neutral-400">{progress.toFixed(0)}%</p>
                   )}
                </div>
              }
              expandedContent={
                <div className="space-y-6">
                   <div className={`p-6 rounded-2xl bg-gradient-to-r ${level.color} text-white`}>
                      <h4 className="font-bold text-lg mb-2">晋升条件</h4>
                      <p className="opacity-90">{level.condition}</p>
                   </div>
                   
                   <div>
                      <h4 className="font-semibold text-neutral-700 mb-4 uppercase tracking-wider text-sm">
                        专属权限
                      </h4>
                      <ul className="grid gap-3">
                        {level.benefits.map((benefit, i) => (
                          <li key={i} className="flex items-start gap-3 p-3 rounded-xl bg-neutral-50">
                            <CheckCircle2 className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                            <span className="text-neutral-600 text-sm">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                   </div>
                </div>
              }
            />
          )})}
        </div>
      </div>
    </section>
  );
};

export default Membership;
