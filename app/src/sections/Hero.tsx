import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Sparkles, Play, ArrowRight } from 'lucide-react';
import { motion, useSpring, useMotionValue, useTransform } from 'framer-motion';
import gsap from 'gsap';
import FluidBackground from '@/components/FluidBackground';
import { Link } from 'react-router-dom';

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  // Mouse parallax effect for the card
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 50, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 50, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      const width = rect.width;
      const height = rect.height;
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      const xPct = mouseX / width - 0.5;
      const yPct = mouseY / height - 0.5;
      x.set(xPct);
      y.set(yPct);
    }
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  useEffect(() => {
    // GSAP Intro Animation
    const tl = gsap.timeline();

    tl.fromTo(
      titleRef.current?.children || [],
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.1, duration: 1, ease: "power3.out" }
    )
    .fromTo(
      ".hero-element",
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.1, duration: 0.8, ease: "power2.out" },
      "-=0.5"
    );

  }, []);

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen w-full overflow-hidden flex items-center justify-center bg-cream"
    >
      {/* <FluidBackground /> */}
      
      <div className="section-container relative z-10 py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left space-y-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="hero-element inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/40 backdrop-blur-md border border-white/50 shadow-sm"
            >
              <Sparkles className="w-4 h-4 text-gold" />
              <span className="text-sm font-medium text-neutral-6">AI驱动的视频创作平台</span>
            </motion.div>

            <h1 ref={titleRef} className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight tracking-tight text-neutral-800">
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-neutral-700 to-neutral-500">用AI创造</span>
              <span className="block text-gold drop-shadow-sm">惊艳视频</span>
              <span className="block text-neutral-600 text-4xl sm:text-5xl mt-2 font-medium">让创意栩栩如生</span>
            </h1>

            <p className="hero-element text-lg text-neutral-500 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              强大的AI视频创作平台，让每个人都能在几分钟内将想法转化为专业品质的视频。
              加入星梦欢乐谷，开启你的创作之旅！
            </p>

            <div className="hero-element flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/create">
                <Button 
                  size="lg" 
                  className="relative overflow-hidden bg-gold hover:bg-gold-dark text-white rounded-2xl px-8 py-6 text-lg shadow-lg hover:shadow-gold/30 transition-all duration-300 group w-full sm:w-auto"
                >
                  <span className="relative z-10 flex items-center gap-2 justify-center">
                    <Play className="w-5 h-5 fill-current" />
                    开始创作
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                </Button>
              </Link>
              
              <Link to="/membership">
                <Button 
                  variant="outline" 
                  size="lg"
                  className="rounded-2xl border-2 border-neutral-300 bg-white/30 backdrop-blur-sm hover:bg-white/50 px-8 py-6 text-lg text-neutral-700 transition-all duration-300 w-full sm:w-auto"
                >
                  了解更多
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="hero-element flex gap-10 justify-center lg:justify-start pt-8">
              {[
                { value: '10K+', label: '创作者' },
                { value: '50K+', label: '视频作品' },
                { value: '99%', label: '满意度' },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl font-bold text-neutral-700">{stat.value}</div>
                  <div className="text-sm text-neutral-500 font-medium mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - 3D Card */}
          <div className="relative flex justify-center perspective-1000">
            <motion.div
              ref={cardRef}
              style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }}
              className="relative w-full max-w-lg aspect-[4/5] sm:aspect-square"
            >
              {/* Glassmorphism Card */}
              <div className="absolute inset-0 bg-white/10 backdrop-blur-xl border border-white/40 rounded-[2.5rem] shadow-2xl overflow-hidden z-20 flex flex-col">
                <div className="h-2/3 relative overflow-hidden">
                   <img 
                    src="/images/hero-card-1.jpg" 
                    alt="AI Video"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                     <div className="bg-white/20 backdrop-blur-md rounded-xl p-3 flex items-center gap-3 border border-white/30">
                        <div className="w-10 h-10 rounded-full bg-gold/90 flex items-center justify-center">
                          <Play className="w-4 h-4 text-white fill-current" />
                        </div>
                        <div>
                          <div className="text-white text-sm font-medium">生成中...</div>
                          <div className="text-white/80 text-xs">AI 正在渲染场景</div>
                        </div>
                     </div>
                  </div>
                </div>
                
                <div className="h-1/3 p-6 bg-white/60 flex flex-col justify-between">
                   <div className="space-y-2">
                     <div className="h-4 w-2/3 bg-neutral-200/50 rounded-full animate-pulse" />
                     <div className="h-4 w-1/2 bg-neutral-200/50 rounded-full animate-pulse" />
                   </div>
                   <div className="flex items-center justify-between mt-4">
                      <div className="flex -space-x-2">
                        {[1,2,3].map(i => (
                          <div key={i} className="w-8 h-8 rounded-full bg-neutral-300 border-2 border-white" />
                        ))}
                      </div>
                      <span className="text-sm text-neutral-500">1k+ 喜欢</span>
                   </div>
                </div>
              </div>

              {/* Floating Elements */}
              <motion.div 
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-10 -right-10 w-32 h-32 bg-morandi-sage/30 rounded-full blur-2xl z-10"
              />
              <motion.div 
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-10 -left-10 w-40 h-40 bg-morandi-blush/30 rounded-full blur-2xl z-10"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
