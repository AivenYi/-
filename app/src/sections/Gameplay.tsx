import { useEffect, useRef, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  GraduationCap, 
  Users, 
  Calendar, 
  MapPin, 
  Briefcase,
  UserPlus,
  Trophy,
  Award,
  Flame,
  AlertTriangle,
  Ban,
  ShieldAlert,
  CheckCircle2,
  Star,
  TrendingUp,
  Info
} from 'lucide-react';
import ExpandableCard from '@/components/ExpandableCard';

const gameplayItems = [
  {
    id: 'camp',
    icon: <GraduationCap className="w-8 h-8" />,
    title: '7天AI视频萌新训练营',
    description: '新人入驻后，免费参与7天零基础训练营，每日匹配对应入门任务，完成即可获得额外欢乐币奖励。',
    highlight: '7天完成全部任务，直接解锁视频创作者等级绿色通道',
    color: 'from-morandi-sage to-morandi-beige',
  },
  {
    id: 'team',
    icon: <Users className="w-8 h-8" />,
    title: 'AI视频共创小队机制',
    description: '支持3-10人组建共创小队，可跨身份组队，小队成员完成任务可获得10%额外欢乐币加成。',
    highlight: '每月评选星级共创小队，全队发放高额奖励与官方流量扶持',
    color: 'from-hajimi-lavender to-morandi-dusty',
  },
  {
    id: 'event',
    icon: <Calendar className="w-8 h-8" />,
    title: '固定官方创作活动',
    description: '每周三举办AI视频创作主题分享会，每周日举办线上实操营，每月举办1次主题创作挑战赛。',
    highlight: '参与即可获得欢乐币，夺冠获得高额奖励与流量扶持',
    color: 'from-hajimi-peach to-hajimi-pink',
  },
  {
    id: 'branch',
    icon: <MapPin className="w-8 h-8" />,
    title: '全场景分站运营体系',
    description: '支持按校园、城市、行业、企业开设专区创作分站，专区官方提供欢乐币扶持、运营指导。',
    highlight: '分站可自主举办对应场景的专属创作活动、校企合作',
    color: 'from-gold to-gold-light',
  },
  {
    id: 'business',
    icon: <Briefcase className="w-8 h-8" />,
    title: '商业变现对接体系',
    description: '专区官方统一对接企业商业推广、品牌定制、校企合作等项目，按创作者等级与能力匹配对应项目。',
    highlight: '项目完成即可获得对应欢乐币奖励与商业分成',
    color: 'from-morandi-mist to-morandi-beige',
  },
  {
    id: 'referral',
    icon: <UserPlus className="w-8 h-8" />,
    title: '长期伯乐激励机制',
    description: '成功邀请新人入驻专区的成员，新人后续每完成AI视频相关月度任务，邀请人均可获得5%的欢乐币分成。',
    highlight: '长期激励全人群参与专区推广，无身份场景限制',
    color: 'from-hajimi-mint to-morandi-sage',
  },
];

const rewards = [
  {
    icon: <Trophy className="w-6 h-6" />,
    title: '月度创作风云榜',
    description: '每月统计全专区欢乐币获取、作品播放量、创作贡献排名，前10名发放500-2000不等欢乐币奖励',
  },
  {
    icon: <Award className="w-6 h-6" />,
    title: '年度创作盛典',
    description: '每年举办全专区年度评选，评选年度最佳创作者、最佳导师、星级共创小队、最佳商业案例',
  },
  {
    icon: <Flame className="w-6 h-6" />,
    title: '爆款作品专项奖励',
    description: '单条播放量突破10万奖励500欢乐币，突破50万奖励2000欢乐币，突破100万奖励5000欢乐币',
  },
  {
    icon: <Star className="w-6 h-6" />,
    title: '特殊贡献奖励',
    description: '为专区发展提出建设性建议、落地优质共创项目、开发实用工具，可发放50-5000不等专项奖励',
  },
];

const penalties = [
  {
    icon: <AlertTriangle className="w-6 h-6" />,
    title: '抄袭、搬运、盗用',
    description: '一经核实，扣除本次任务对应欢乐币，情节严重者加倍扣除，累计3次违规直接降为视频萌新',
  },
  {
    icon: <ShieldAlert className="w-6 h-6" />,
    title: '版权争议、侵权行为',
    description: '一经核实，扣除对应奖励，作品下架，累计2次违规直接冻结所有权限1个月',
  },
  {
    icon: <Ban className="w-6 h-6" />,
    title: '违规、违法、低俗内容',
    description: '一经核实，直接清零所有欢乐币，永久清退出专区，永不录用',
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: '欢乐币买卖、现金交易',
    description: '一经核实，直接清零所有欢乐币，永久清退出专区',
  },
];

const Gameplay = () => {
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

  return (
    <section ref={sectionRef} className="py-24 w-full relative overflow-hidden bg-gradient-to-b from-white/50 to-cream">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-br from-gold/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-40 right-20 w-96 h-96 bg-gradient-to-br from-hajimi-pink/10 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="section-container relative z-10">
        {/* Section Header */}
        <div 
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <Badge variant="outline" className="mb-4 px-4 py-1 border-gold/30 text-gold">
            运营玩法
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-6 mb-4">
            全场景落地
            <span className="text-gradient">运营玩法</span>
          </h2>
          <p className="text-lg text-neutral-5 max-w-2xl mx-auto">
            一套玩法完全覆盖社群、校园、社会从业人员、企业全场景，无场景限制，全人群均可参与
          </p>
        </div>

        {/* Gameplay Grid */}
        <div 
          className={`grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20 transition-all duration-700 delay-100 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {gameplayItems.map((item, index) => (
            <ExpandableCard
              key={item.id}
              id={item.id}
              title={item.title}
              icon={item.icon}
              className={`bg-gradient-to-br ${item.color} bg-opacity-10`}
              content={
                <div className="mt-4">
                  <p className="text-neutral-600 text-sm mb-4 line-clamp-3 leading-relaxed">
                    {item.description}
                  </p>
                  <div className="flex items-start gap-2 p-3 rounded-xl bg-white/50">
                    <CheckCircle2 className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                    <span className="text-xs text-neutral-700 font-medium">{item.highlight}</span>
                  </div>
                </div>
              }
              expandedContent={
                <div className="space-y-6">
                   <div className={`p-6 rounded-2xl bg-gradient-to-r ${item.color} text-white`}>
                      <h4 className="font-bold text-lg mb-2">玩法亮点</h4>
                      <p className="opacity-90">{item.highlight}</p>
                   </div>
                   
                   <div>
                      <h4 className="font-semibold text-neutral-700 mb-4 uppercase tracking-wider text-sm flex items-center gap-2">
                        <Info className="w-4 h-4" />
                        玩法详情
                      </h4>
                      <p className="text-neutral-600 leading-relaxed text-lg">
                        {item.description}
                      </p>
                      <p className="text-neutral-500 mt-4 leading-relaxed">
                        参与此玩法，您可以获得丰厚的奖励和官方流量扶持。我们鼓励所有创作者积极参与，共同构建活跃的创作社区。
                      </p>
                   </div>
                </div>
              }
            />
          ))}
        </div>

        {/* Rewards Section */}
        <div 
          className={`mb-16 transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="text-center mb-8">
            <Badge variant="outline" className="mb-4 px-4 py-1 border-gold/30 text-gold">
              专属奖励
            </Badge>
            <h3 className="text-2xl sm:text-3xl font-bold text-neutral-6">
              专属奖励机制
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {rewards.map((reward, index) => (
              <Card
                key={index}
                className="card-skeuo group hover:scale-[1.02] transition-all duration-300"
              >
                <CardContent className="p-5">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold/20 to-gold-light/10 flex items-center justify-center text-gold mb-4">
                    {reward.icon}
                  </div>
                  <h4 className="font-semibold text-neutral-6 mb-2 group-hover:text-gold transition-colors">
                    {reward.title}
                  </h4>
                  <p className="text-sm text-neutral-5 leading-relaxed">
                    {reward.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Penalties Section */}
        <div 
          className={`transition-all duration-700 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="text-center mb-8">
            <Badge variant="outline" className="mb-4 px-4 py-1 border-red-300 text-red-500">
              违规惩罚
            </Badge>
            <h3 className="text-2xl sm:text-3xl font-bold text-neutral-6">
              专属违规惩罚机制
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {penalties.map((penalty, index) => (
              <Card
                key={index}
                className="group hover:scale-[1.01] transition-all duration-300 border-red-100"
              >
                <CardContent className="p-5">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center text-red-500 flex-shrink-0">
                      {penalty.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-neutral-6 mb-1 group-hover:text-red-500 transition-colors">
                        {penalty.title}
                      </h4>
                      <p className="text-sm text-neutral-5 leading-relaxed">
                        {penalty.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gameplay;
