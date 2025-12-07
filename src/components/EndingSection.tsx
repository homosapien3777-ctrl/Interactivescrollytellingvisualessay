import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { COLORS } from '../data/mockData';
import { Download, ExternalLink, FileText } from 'lucide-react';

export function EndingSection() {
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

  // Generate dots for background animation
  const dots = Array.from({ length: 80 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 2,
    duration: 2 + Math.random() * 3,
  }));

  return (
    <section
      ref={sectionRef}
      className="min-h-screen relative py-20 overflow-hidden"
      style={{ backgroundColor: COLORS.night }}
    >
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-20">
        <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          {dots.map((dot) => (
            <motion.circle
              key={dot.id}
              cx={dot.x}
              cy={dot.y}
              r="0.3"
              fill={COLORS.verdigris}
              initial={{ opacity: 0 }}
              animate={
                isVisible
                  ? {
                      opacity: [0, 0.6, 0],
                      scale: [1, 1.5, 1],
                    }
                  : { opacity: 0 }
              }
              transition={{
                duration: dot.duration,
                delay: dot.delay,
                repeat: Infinity,
                repeatType: 'loop',
              }}
            />
          ))}
        </svg>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center mb-16"
        >
          <h2 className="text-white mb-6">What We Learned</h2>
          <p className="text-white/70 text-xl mb-12">
            The data reveals a complex landscape of opportunity, tradition, and structural barriers shaping women&apos;s participation in India&apos;s workforce.
          </p>
        </motion.div>

        {/* Key Takeaways */}
        <div className="grid md:grid-cols-3 gap-6 mb-16 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="p-6 rounded-lg border-t-4"
            style={{
              backgroundColor: COLORS.gunmetal,
              borderColor: COLORS.verdigris,
            }}
          >
            <div className="text-4xl mb-3" style={{ color: COLORS.verdigris }}>
              01
            </div>
            <h3 className="text-white mb-3">Geographic Variation</h3>
            <p className="text-white/70">
              Workforce participation varies dramatically across states, reflecting different economic structures and cultural norms.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="p-6 rounded-lg border-t-4"
            style={{
              backgroundColor: COLORS.gunmetal,
              borderColor: COLORS.verdigris,
            }}
          >
            <div className="text-4xl mb-3" style={{ color: COLORS.verdigris }}>
              02
            </div>
            <h3 className="text-white mb-3">Religious Patterns</h3>
            <p className="text-white/70">
              Women from different religious communities show distinct patterns in education, workforce entry, and industry choice.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="p-6 rounded-lg border-t-4"
            style={{
              backgroundColor: COLORS.gunmetal,
              borderColor: COLORS.verdigris,
            }}
          >
            <div className="text-4xl mb-3" style={{ color: COLORS.verdigris }}>
              03
            </div>
            <h3 className="text-white mb-3">Industry Concentration</h3>
            <p className="text-white/70">
              Agriculture dominates in rural areas, while urban women increasingly enter education, health, and service sectors.
            </p>
          </motion.div>
        </div>

        {/* Call to Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-16"
        >
          <button
            className="px-8 py-4 rounded-lg flex items-center gap-3 text-white transition-all hover:scale-105"
            style={{ backgroundColor: COLORS.verdigris }}
          >
            <Download className="w-5 h-5" />
            <span>Download Data</span>
          </button>

          <button
            className="px-8 py-4 rounded-lg flex items-center gap-3 text-white transition-all hover:scale-105 border-2"
            style={{
              backgroundColor: 'transparent',
              borderColor: COLORS.verdigris,
              color: COLORS.verdigris,
            }}
          >
            <ExternalLink className="w-5 h-5" />
            <span>Explore Interactive</span>
          </button>

          <button
            className="px-8 py-4 rounded-lg flex items-center gap-3 text-white transition-all hover:scale-105 border-2"
            style={{
              backgroundColor: 'transparent',
              borderColor: COLORS.teal,
              color: COLORS.teal,
            }}
          >
            <FileText className="w-5 h-5" />
            <span>See Full Report</span>
          </button>
        </motion.div>

        {/* Final Message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-center max-w-3xl mx-auto"
        >
          <p className="text-white/60 mb-4">
            This exploration is based on census data and aims to reveal structural patterns in women&apos;s workforce participation across India.
          </p>
          <p className="text-white/40 text-sm">
            Data visualization by Figma Make · 2025
          </p>

          {/* Decorative dots */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: COLORS.verdigris }}
                animate={{
                  opacity: [0.3, 1, 0.3],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 2,
                  delay: i * 0.3,
                  repeat: Infinity,
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
