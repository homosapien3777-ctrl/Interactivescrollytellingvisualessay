import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { COLORS } from '../data/mockData';

export function ScrollProgress() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 z-50"
        style={{ backgroundColor: `${COLORS.verdigris}20` }}
      >
        <motion.div
          className="h-full"
          style={{
            backgroundColor: COLORS.verdigris,
            width: `${scrollProgress}%`,
          }}
          initial={{ width: 0 }}
          animate={{ width: `${scrollProgress}%` }}
          transition={{ duration: 0.1 }}
        />
      </motion.div>

      {/* Side Indicator - Desktop Only */}
      <div className="hidden lg:block fixed right-8 top-1/2 transform -translate-y-1/2 z-40">
        <div className="flex flex-col items-center gap-3">
          {[
            { label: 'Intro', progress: 0 },
            { label: 'National', progress: 14 },
            { label: 'Matrix', progress: 28 },
            { label: 'States', progress: 42 },
            { label: 'Industry', progress: 56 },
            { label: 'Insights', progress: 70 },
            { label: 'Compare', progress: 84 },
            { label: 'Summary', progress: 98 },
          ].map((section) => {
            const isActive = scrollProgress >= section.progress && scrollProgress < section.progress + 14;
            
            return (
              <div key={section.label} className="flex items-center gap-3 group">
                {/* Label */}
                <span
                  className={`text-xs transition-all ${
                    isActive ? 'text-white opacity-100' : 'text-white/40 opacity-0 group-hover:opacity-100'
                  }`}
                >
                  {section.label}
                </span>

                {/* Dot */}
                <motion.div
                  className="w-2 h-2 rounded-full cursor-pointer"
                  style={{
                    backgroundColor: isActive ? COLORS.verdigris : COLORS.teal,
                    opacity: isActive ? 1 : 0.3,
                  }}
                  whileHover={{ scale: 1.5 }}
                  onClick={() => {
                    const targetScroll = (section.progress / 100) * (document.documentElement.scrollHeight - window.innerHeight);
                    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile Progress Percentage */}
      <div className="lg:hidden fixed bottom-4 right-4 z-40">
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center shadow-lg"
          style={{ backgroundColor: COLORS.midnightGreen }}
        >
          <span className="text-white text-xs">{Math.round(scrollProgress)}%</span>
        </div>
      </div>
    </>
  );
}
