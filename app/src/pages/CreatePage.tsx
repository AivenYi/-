import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { PageTransition } from '@/components/PageTransition';
import { Sparkles, Loader2, Play, Wand2, RefreshCw } from 'lucide-react';
import { useUser } from '@/context/UserContext';
import { toast } from 'sonner';
import { getTaskById } from '@/data/tasks';

export default function CreatePage() {
  const { incrementCreationCount, addCoins, acceptedTasks, completeTask } = useUser();
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<string | null>(null);

  const handleGenerate = () => {
    if (!prompt.trim()) {
      toast.error('请输入创作提示词');
      return;
    }

    setIsGenerating(true);
    setProgress(0);
    setResult(null);

    // Simulate generation process
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          finishGeneration();
          return 100;
        }
        return prev + Math.random() * 10;
      });
    }, 300);
  };

  const finishGeneration = () => {
    setIsGenerating(false);
    setResult('https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2070&auto=format&fit=crop'); // Placeholder result
    incrementCreationCount();
    
    // Reward for creation
    const creationReward = 10;
    addCoins(creationReward);
    
    let taskMessage = '';
    
    // Check for active tasks completion
    if (acceptedTasks.length > 0) {
        // Find the first task and complete it
        const taskId = acceptedTasks[0];
        const task = getTaskById(taskId);
        
        if (task) {
          completeTask(taskId, task.reward);
          taskMessage = `并完成任务：${task.name} (+${task.reward}币)`;
        }
    }

    toast.success('视频生成完成！', { 
      description: `获得 ${creationReward} 欢乐币奖励${taskMessage ? '，' + taskMessage : ''}` 
    });
  };

  return (
    <PageTransition>
      <div className="pt-24 pb-20 px-4 min-h-screen">
        <div className="section-container max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-neutral-800 mb-4">AI 视频创作工作台</h1>
            <p className="text-neutral-500">输入您的创意，让 AI 为您生成震撼的视频内容</p>
          </div>

          <div className="bg-white/60 backdrop-blur-xl border border-white/50 rounded-3xl p-8 shadow-sm">
            {/* Input Area */}
            <div className="space-y-4 mb-8">
              <label className="block text-sm font-medium text-neutral-700">创意描述 (Prompt)</label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="例如：一只在太空中飞行的金色赛博朋克风格的猫..."
                className="w-full h-32 p-4 rounded-2xl bg-white/50 border border-neutral-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all resize-none text-neutral-700 placeholder:text-neutral-400"
                disabled={isGenerating}
              />
            </div>

            {/* Action Button */}
            <div className="flex justify-end mb-8">
              <Button
                onClick={handleGenerate}
                disabled={isGenerating}
                size="lg"
                className={`btn-skeuo min-w-[160px] ${isGenerating ? 'opacity-80' : ''}`}
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    生成中 {Math.floor(progress)}%
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" />
                    立即生成
                  </>
                )}
              </Button>
            </div>

            {/* Result Area */}
            {isGenerating && (
               <div className="w-full h-64 bg-neutral-100 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent w-full h-full animate-shimmer" />
                  <Wand2 className="w-10 h-10 text-gold mb-4 animate-bounce-soft" />
                  <p className="text-neutral-500 font-medium">AI 正在绘制您的梦境...</p>
                  <div className="w-64 h-2 bg-neutral-200 rounded-full mt-4 overflow-hidden">
                    <motion.div 
                        className="h-full bg-gold" 
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                    />
                  </div>
               </div>
            )}

            {result && !isGenerating && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="w-full aspect-video bg-black rounded-2xl overflow-hidden relative group cursor-pointer shadow-lg">
                  <img src={result} alt="Generated Video" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/50 group-hover:scale-110 transition-transform">
                        <Play className="w-6 h-6 text-white fill-current" />
                    </div>
                  </div>
                  <div className="absolute bottom-4 right-4 px-3 py-1 bg-black/50 backdrop-blur-md rounded-lg text-white text-xs">
                    00:15
                  </div>
                </div>

                <div className="flex justify-between items-center bg-green-50 p-4 rounded-xl border border-green-100">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                            <Sparkles className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                            <h4 className="font-semibold text-green-800">创作成功</h4>
                            <p className="text-sm text-green-600">欢乐币 +10，经验值 +15</p>
                        </div>
                    </div>
                    <Button variant="outline" onClick={() => {setResult(null); setPrompt('');}} className="border-green-200 text-green-700 hover:bg-green-100">
                        <RefreshCw className="w-4 h-4 mr-2" />
                        再来一次
                    </Button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
