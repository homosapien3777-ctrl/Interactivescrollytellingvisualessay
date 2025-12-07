import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { COLORS } from '../data/mockData';

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Generate dots for visualization
  const dots = Array.from({ length: 150 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 0.5,
  }));

  return (
    <section
      ref={sectionRef}
      className="min-h-screen relative flex items-center justify-center overflow-hidden"
      style={{
        background: `linear-gradient(180deg, ${COLORS.midnightGreen} 0%, ${COLORS.gunmetal} 100%)`,
      }}
    >
      <div className="container mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-8 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10"
        >
          <h1 className="text-white mb-6">
            The Invisible Workforce
          </h1>
          <p className="text-white/80 text-xl mb-4">
            A visual exploration of women, religion, and work across India
          </p>
          <p className="text-white/60 mb-8">
            Each dot represents thousands of women. Scroll to discover the patterns hidden in the data.
          </p>
          <div className="flex items-center gap-3 text-white/50">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS.verdigris }} />
            <span>Working women</span>
          </div>
        </motion.div>

        {/* Dot Visualization */}
        <div className="relative h-[400px] md:h-[500px]">
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full"
            preserveAspectRatio="xMidYMid meet"
          >
            {dots.map((dot) => (
              <motion.circle
                key={dot.id}
                cx={dot.x}
                cy={dot.y}
                r="0.5"
                fill={COLORS.verdigris}
                initial={{ opacity: 0, scale: 0 }}
                animate={
                  isVisible
                    ? { opacity: 0.6, scale: 1 }
                    : { opacity: 0, scale: 0 }
                }
                transition={{
                  duration: 0.6,
                  delay: dot.delay,
                  ease: 'easeOut',
                }}
                style={{ filter: 'blur(0.1px)' }}
              />
            ))}
          </svg>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8, repeat: Infinity, repeatType: 'reverse' }}
      >
        <div className="flex flex-col items-center gap-2 text-white/40">
          <span className="text-sm">Scroll to explore</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 5v14m0 0l-7-7m7 7l7-7"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </motion.div>
    </section>
  );
}
