import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { COLORS, NATIONAL_RELIGION_DATA } from '../data/mockData';

export function NationalSnapshot() {
  const [activeReligion, setActiveReligion] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.4 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const maxTotal = Math.max(...NATIONAL_RELIGION_DATA.map((d) => d.total));

  return (
    <section
      ref={sectionRef}
      className="min-h-screen relative py-20"
      style={{ backgroundColor: COLORS.night }}
    >
      <div className="container mx-auto px-4 md:px-8">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-3xl"
        >
          <h2 className="text-white mb-4">
            Women Across Religions
          </h2>
          <p className="text-white/70 text-xl">
            India&apos;s female population varies dramatically by religious community. Hover to explore education and workforce participation.
          </p>
        </motion.div>

        {/* Religion Clusters */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {NATIONAL_RELIGION_DATA.map((data, index) => {
            const isActive = activeReligion === data.religion;
            const workforceRate = (data.working / data.educated) * 100;
            const size = (data.total / maxTotal) * 100;

            return (
              <motion.div
                key={data.religion}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onMouseEnter={() => setActiveReligion(data.religion)}
                onMouseLeave={() => setActiveReligion(null)}
                className="relative p-6 rounded-lg cursor-pointer transition-all duration-300"
                style={{
                  backgroundColor: isActive ? COLORS.midnightGreen : COLORS.gunmetal,
                  border: `2px solid ${isActive ? COLORS.verdigris : 'transparent'}`,
                }}
              >
                {/* Visualization Circle */}
                <div className="flex items-center justify-center mb-6">
                  <div className="relative" style={{ width: `${size + 80}px`, height: `${size + 80}px` }}>
                    <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                      {/* Background circle */}
                      <circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        stroke={COLORS.teal}
                        strokeWidth="8"
                        opacity="0.2"
                      />
                      {/* Educated segment */}
                      <circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        stroke={COLORS.teal}
                        strokeWidth="8"
                        strokeDasharray={`${(data.educated / data.total) * 283} 283`}
                        opacity="0.6"
                      />
                      {/* Working segment */}
                      <circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        stroke={COLORS.verdigris}
                        strokeWidth="8"
                        strokeDasharray={`${(data.working / data.total) * 283} 283`}
                        opacity="1"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-white text-2xl">{data.total}M</span>
                    </div>
                  </div>
                </div>

                {/* Religion Name */}
                <h3 className="text-white text-center mb-3">{data.religion}</h3>

                {/* Stats */}
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-white/70">
                    <span>Educated</span>
                    <span className="text-white">{data.educated}M</span>
                  </div>
                  <div className="flex justify-between text-white/70">
                    <span>Working</span>
                    <span style={{ color: COLORS.verdigris }}>{data.working}M</span>
                  </div>
                  <div className="flex justify-between text-white/70">
                    <span>Workforce rate</span>
                    <span className="text-white">{workforceRate.toFixed(0)}%</span>
                  </div>
                </div>

                {/* Insight callout */}
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 p-3 rounded"
                    style={{ backgroundColor: COLORS.black }}
                  >
                    <p className="text-white/80 text-sm">
                      {data.religion === 'Hindu' &&
                        'Hindu women form the largest population block in most states.'}
                      {data.religion === 'Muslim' &&
                        'Muslim women show distinct workforce patterns across regions.'}
                      {data.religion === 'Christian' &&
                        'Christian women have higher workforce participation rates.'}
                      {data.religion === 'Jain' &&
                        'Jain women are few but highly concentrated in specific states.'}
                      {data.religion === 'Sikh' &&
                        'Sikh women show strong participation in agriculture and trade.'}
                      {data.religion === 'Buddhist' &&
                        'Buddhist women are concentrated in Maharashtra and northeast states.'}
                      {data.religion === 'Other' &&
                        'Tribal communities show unique workforce patterns.'}
                    </p>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-white/60 text-sm">
          <div className="flex items-center gap-2">
            <div
              className="w-4 h-4 rounded-full"
              style={{ backgroundColor: COLORS.teal, opacity: 0.6 }}
            />
            <span>Educated women</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: COLORS.verdigris }} />
            <span>Working women</span>
          </div>
        </div>
      </div>
    </section>
  );
}
