import { useEffect, useRef, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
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
import ExpandableCard from '@/components/ExpandableCard';
import { useUser } from '@/context/UserContext';
import { toast } from 'sonner';
import { taskCategories } from '@/data/tasks';

const getDifficultyStars = (difficulty: number) => {
  return Array.from({ length: 5 }, (_, i) => (
    <Star
      key={i}
      className={`w-3 h-3 ${
        i < difficulty ? 'text-gold fill-gold' : 'text-neutral-3'
      }`}
    />
  ));
};

const Tasks = () => {
  const { acceptTask, acceptedTasks, completedTasks } = useUser();
  const [, setActiveTab] = useState('daily');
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

  const handleAcceptTask = (taskId: string) => {
    acceptTask(taskId);
  };

  return (
    <section ref={sectionRef} className="py-24 w-full relative overflow-hidden bg-gradient-to-b from-cream to-white/50">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-40 left-10 w-72 h-72 bg-gradient-to-br from-hajimi-peach/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-40 right-10 w-96 h-96 bg-gradient-to-br from-gold/10 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="section-container relative z-10">
        {/* Section Header */}
        <div 
          className={`text-center mb-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <Badge variant="outline" className="mb-4 px-4 py-1 border-gold/30 text-gold">
            任务体系
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-6 mb-4">
            星梦欢乐币
            <span className="text-gradient">任务体系</span>
          </h2>
          <p className="text-lg text-neutral-5 max-w-2xl mx-auto">
            所有任务100%围绕AI视频创作、运营、开发、传播设计，全人群无差别开放
          </p>
        </div>

        {/* Task Tabs */}
        <div 
          className={`transition-all duration-700 delay-100 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <Tabs defaultValue="daily" className="w-full" onValueChange={setActiveTab}>
            <TabsList className="w-full max-w-lg mx-auto mb-8 grid grid-cols-3 bg-white/80 backdrop-blur-sm p-1.5 rounded-2xl shadow-skeuo">
              {taskCategories.map((category) => {
                const Icon = category.icon;
                return (
                <TabsTrigger
                  key={category.id}
                  value={category.id}
                  className="flex items-center justify-center gap-2 rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold data-[state=active]:to-gold-light data-[state=active]:text-white transition-all duration-300"
                >
                  <Icon className="w-5 h-5" />
                  <span className="hidden sm:inline">{category.name}</span>
                </TabsTrigger>
              )})}
            </TabsList>

            {taskCategories.map((category) => (
              <TabsContent key={category.id} value={category.id} className="mt-0">
                <div className="grid gap-4">
                  {category.tasks.map((task, index) => {
                    const isAccepted = acceptedTasks.includes(task.id);
                    const isCompleted = completedTasks.includes(task.id);
                    const TaskIcon = task.icon;

                    return (
                        <ExpandableCard
                        key={task.id}
                        id={task.id}
                        title={task.name}
                        subtitle={task.id}
                        icon={<TaskIcon className="w-6 h-6" />}
                        className={isCompleted ? 'opacity-70 grayscale' : ''}
                        content={
                            <div className="flex flex-col gap-2">
                            <p className="text-sm text-neutral-500 line-clamp-2 mb-2">
                                {task.description}
                            </p>
                            <div className="flex items-center justify-between mt-auto">
                                <div className="flex items-center gap-1">
                                    {getDifficultyStars(task.difficulty)}
                                </div>
                                <div className="flex items-center gap-1 text-gold font-semibold text-sm">
                                    <Zap className="w-4 h-4" />
                                    {task.reward}
                                </div>
                            </div>
                            {isAccepted && !isCompleted && (
                                <div className="mt-2 text-xs font-semibold text-blue-500 flex items-center gap-1">
                                    <Clock className="w-3 h-3" /> 进行中
                                </div>
                            )}
                            {isCompleted && (
                                <div className="mt-2 text-xs font-semibold text-green-500 flex items-center gap-1">
                                    <CheckCircle2 className="w-3 h-3" /> 已完成
                                </div>
                            )}
                            </div>
                        }
                        expandedContent={
                            <div className="space-y-6">
                            <div className="bg-neutral-50 p-4 rounded-2xl">
                                <h4 className="font-semibold text-neutral-700 mb-2 flex items-center gap-2">
                                    <Trophy className="w-4 h-4 text-gold" />
                                    任务奖励
                                </h4>
                                <div className="text-2xl font-bold text-gold flex items-center gap-2">
                                    {task.reward} <span className="text-sm font-normal text-neutral-500">星梦欢乐币</span>
                                </div>
                            </div>
                            
                            <div>
                                <h4 className="font-semibold text-neutral-700 mb-2">任务描述</h4>
                                <p className="text-neutral-600 leading-relaxed">{task.description}</p>
                            </div>

                            <div>
                                <h4 className="font-semibold text-neutral-700 mb-2">难度评级</h4>
                                <div className="flex items-center gap-1">
                                    {getDifficultyStars(task.difficulty)}
                                    <span className="text-sm text-neutral-500 ml-2">
                                    ({task.difficulty}/5)
                                    </span>
                                </div>
                            </div>

                            <button 
                                onClick={() => handleAcceptTask(task.id)}
                                disabled={isAccepted || isCompleted}
                                className={`w-full py-3 rounded-xl font-semibold shadow-lg transition-all ${
                                    isCompleted 
                                    ? 'bg-neutral-200 text-neutral-500 cursor-not-allowed'
                                    : isAccepted
                                    ? 'bg-blue-100 text-blue-600 cursor-default'
                                    : 'bg-gold text-white hover:shadow-gold/30 hover:-translate-y-1'
                                }`}
                            >
                                {isCompleted ? '已完成' : isAccepted ? '任务进行中' : '接受任务'}
                            </button>
                            </div>
                        }
                        />
                    );
                  })}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>

        {/* Task Tips */}
        <div 
          className={`mt-12 grid sm:grid-cols-3 gap-4 transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {[
            {
              icon: <Calendar className="w-5 h-5" />,
              title: '每日可做',
              desc: '日常任务每日可重复完成，即时验收',
            },
            {
              icon: <Clock className="w-5 h-5" />,
              title: '按质量评级',
              desc: '周常任务按质量评级发放奖励',
            },
            {
              icon: <Trophy className="w-5 h-5" />,
              title: '高额奖励',
              desc: '月度任务经管委会审核，奖励丰厚',
            },
          ].map((tip, i) => (
            <div
              key={i}
              className="flex items-center gap-4 p-4 rounded-2xl bg-white/60 backdrop-blur-sm"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold/20 to-gold-light/10 flex items-center justify-center text-gold">
                {tip.icon}
              </div>
              <div>
                <h4 className="font-semibold text-neutral-6 text-sm">{tip.title}</h4>
                <p className="text-xs text-neutral-5">{tip.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tasks;
