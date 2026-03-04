import { useEffect, useRef, useState } from 'react';
import { Sparkles, Heart, Mail, MessageCircle } from 'lucide-react';

const footerLinks = {
  product: {
    title: '产品',
    links: ['功能介绍', '定价方案', '视频模板', 'API接口'],
  },
  company: {
    title: '公司',
    links: ['关于我们', '加入我们', '联系我们', '新闻动态'],
  },
  resources: {
    title: '资源',
    links: ['帮助中心', '视频教程', '博客文章', '社区论坛'],
  },
  legal: {
    title: '法律',
    links: ['隐私政策', '服务条款', 'Cookie政策', '版权声明'],
  },
};

const Footer = () => {
  const [isVisible, setIsVisible] = useState(false);
  const footerRef = useRef<HTMLDivElement>(null);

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

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <footer ref={footerRef} className="w-full bg-neutral-6 text-white">
      <div className="section-container py-16">
        {/* Main Footer Content */}
        <div 
          className={`grid grid-cols-2 md:grid-cols-6 gap-8 mb-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Brand Column */}
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold to-gold-light flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">星梦欢乐谷</span>
            </div>
            <p className="text-neutral-4 text-sm leading-relaxed mb-6 max-w-xs">
              强大的AI视频创作平台，让每个人都能在几分钟内将想法转化为专业品质的视频。
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-gold/20 flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-gold/20 flex items-center justify-center transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([key, section], index) => (
            <div
              key={key}
              className={`transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${(index + 1) * 100}ms` }}
            >
              <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider">
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link, i) => (
                  <li key={i}>
                    <a
                      href="#"
                      className="text-neutral-4 hover:text-gold text-sm transition-colors inline-flex items-center gap-1 group"
                    >
                      {link}
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity text-gold">
                        →
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          <div 
            className={`flex flex-col sm:flex-row items-center justify-between gap-4 transition-all duration-700 delay-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {/* Copyright */}
            <div className="flex items-center gap-1 text-sm text-neutral-4">
              <span>© 2024 星梦欢乐谷. 用</span>
              <Heart className="w-4 h-4 text-hajimi-pink fill-current" />
              <span>打造</span>
            </div>

            {/* Badges */}
            <div className="flex items-center gap-4">
              <span className="px-3 py-1 rounded-full bg-white/5 text-xs text-neutral-4">
                AI视频创作平台
              </span>
              <span className="px-3 py-1 rounded-full bg-gold/20 text-xs text-gold">
                哈基米配色
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
