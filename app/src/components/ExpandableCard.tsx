import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { createPortal } from 'react-dom';

interface ExpandableCardProps {
  id: string;
  title: string;
  subtitle?: string;
  content?: React.ReactNode;
  expandedContent?: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
}

const ExpandableCard = ({ id, title, subtitle, content, expandedContent, icon, className = '' }: ExpandableCardProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close on escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <motion.div
        layoutId={`card-container-${id}`}
        onClick={() => setIsOpen(true)}
        className={`relative cursor-pointer group rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow ${className}`}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <motion.div 
          className="bg-white/40 backdrop-blur-md p-6 h-full flex flex-col relative z-10"
        >
          <motion.div layoutId={`card-content-${id}`} className="flex items-start gap-4">
            {icon && (
              <motion.div 
                layoutId={`card-icon-${id}`}
                className="w-12 h-12 rounded-2xl bg-white/60 flex items-center justify-center text-gold shadow-inner shrink-0"
              >
                {icon}
              </motion.div>
            )}
            <div className="flex-1 min-w-0">
              <motion.h3 layoutId={`card-title-${id}`} className="font-bold text-neutral-800 text-lg truncate">
                {title}
              </motion.h3>
              {subtitle && (
                <motion.p layoutId={`card-subtitle-${id}`} className="text-neutral-600 text-sm mt-1 truncate">
                  {subtitle}
                </motion.p>
              )}
            </div>
          </motion.div>
          
          <div className="mt-4 flex-1">
            {content}
          </div>
        </motion.div>
      </motion.div>

      {createPortal(
        <AnimatePresence>
          {isOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-10">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsOpen(false)}
                className="absolute inset-0 bg-black/20 backdrop-blur-sm"
              />
              <motion.div
                layoutId={`card-container-${id}`}
                className={`w-full max-w-2xl bg-white rounded-[2rem] shadow-2xl overflow-hidden relative z-10 max-h-[90vh] flex flex-col ${className}`}
              >
                 <div className="absolute inset-0 bg-white/80 backdrop-blur-xl z-0" /> {/* Overlay for better text contrast if bg is colored */}
                 
                 <div className="relative z-10 p-8 overflow-y-auto custom-scrollbar h-full">
                   <button 
                    onClick={(e) => { e.stopPropagation(); setIsOpen(false); }}
                    className="absolute top-6 right-6 w-10 h-10 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center transition-colors z-20"
                  >
                    <X className="w-5 h-5 text-neutral-600" />
                  </button>

                  <motion.div layoutId={`card-content-${id}`} className="flex items-center gap-6 mb-8 pr-12">
                    {icon && (
                      <motion.div 
                        layoutId={`card-icon-${id}`}
                        className="w-16 h-16 rounded-3xl bg-white/60 flex items-center justify-center text-gold shadow-inner shrink-0"
                      >
                         <div className="transform scale-150">{icon}</div>
                      </motion.div>
                    )}
                    <div>
                      <motion.h3 layoutId={`card-title-${id}`} className="font-bold text-neutral-800 text-3xl">
                        {title}
                      </motion.h3>
                      {subtitle && (
                        <motion.p layoutId={`card-subtitle-${id}`} className="text-neutral-600 text-lg mt-1">
                          {subtitle}
                        </motion.p>
                      )}
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    {expandedContent || content}
                    
                    <div className="mt-8 pt-8 border-t border-black/5">
                      <h4 className="font-semibold text-neutral-700 mb-2">详细信息</h4>
                      <p className="text-neutral-600 leading-relaxed">
                        这里是关于 {title} 的更多详细信息。在这个展开的视图中，您可以展示更多的内容、数据可视化、或者操作按钮。
                        这是玻璃拟态风格的模态框，背景带有模糊效果，内容清晰可见。
                      </p>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
};

export default ExpandableCard;
