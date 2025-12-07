import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { COLORS, STATE_RELIGION_DATA, INDUSTRIES } from '../data/mockData';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

type ViewMode = 'bubble' | 'bar' | 'flow';

export function IndustryDistribution() {
  const [viewMode, setViewMode] = useState<ViewMode>('bubble');
  const [activeIndustry, setActiveIndustry] = useState<string | null>(null);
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

  // Aggregate industry data
  const industryData = Object.entries(INDUSTRIES).map(([code, name]) => {
    const total = STATE_RELIGION_DATA.reduce((sum, item) => {
      return sum + (item.industries[code] || 0);
    }, 0);
    return { code, name, total };
  }).filter(d => d.total > 0).sort((a, b) => b.total - a.total);

  const maxTotal = Math.max(...industryData.map(d => d.total));

  // Top industries
  const topIndustries = industryData.slice(0, 8);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen py-20 relative"
      style={{ backgroundColor: COLORS.gunmetal }}
    >
      <div className="container mx-auto px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-white mb-4">
            Industry Distribution
          </h2>
          <p className="text-white/70 text-xl mb-8">
            Where do working women actually work? The industry landscape reveals sharp contrasts between urban and rural, traditional and modern economies.
          </p>

          {/* View Mode Selector */}
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setViewMode('bubble')}
              className="px-6 py-3 rounded-lg transition-all text-white"
              style={{
                backgroundColor: viewMode === 'bubble' ? COLORS.verdigris : COLORS.midnightGreen,
              }}
            >
              Bubble View
            </button>
            <button
              onClick={() => setViewMode('bar')}
              className="px-6 py-3 rounded-lg transition-all text-white"
              style={{
                backgroundColor: viewMode === 'bar' ? COLORS.verdigris : COLORS.midnightGreen,
              }}
            >
              Bar Chart
            </button>
            <button
              onClick={() => setViewMode('flow')}
              className="px-6 py-3 rounded-lg transition-all text-white"
              style={{
                backgroundColor: viewMode === 'flow' ? COLORS.verdigris : COLORS.midnightGreen,
              }}
            >
              Flow View
            </button>
          </div>
        </motion.div>

        {/* Bubble View */}
        {viewMode === 'bubble' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative h-[600px] mb-12"
          >
            <div className="absolute inset-0 flex flex-wrap items-center justify-center gap-4 p-8">
              {industryData.map((industry, index) => {
                const size = Math.max(60, (industry.total / maxTotal) * 300);
                const isActive = activeIndustry === industry.code;

                return (
                  <motion.div
                    key={industry.code}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    className="relative cursor-pointer group"
                    style={{ width: size, height: size }}
                    onMouseEnter={() => setActiveIndustry(industry.code)}
                    onMouseLeave={() => setActiveIndustry(null)}
                  >
                    <motion.div
                      className="w-full h-full rounded-full flex items-center justify-center transition-all"
                      style={{
                        backgroundColor: isActive ? COLORS.verdigris : COLORS.teal,
                        opacity: isActive ? 1 : 0.6,
                      }}
                      whileHover={{ scale: 1.1 }}
                    >
                      <div className="text-center px-2">
                        <div className="text-white text-lg md:text-2xl mb-1">{industry.code}</div>
                        <div className="text-white/80 text-xs md:text-sm hidden md:block">
                          {industry.name}
                        </div>
                      </div>
                    </motion.div>

                    {/* Tooltip */}
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 p-3 rounded shadow-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-10 whitespace-nowrap"
                      style={{ backgroundColor: COLORS.midnightGreen }}
                    >
                      <div className="text-white text-sm">
                        <div>{industry.name}</div>
                        <div style={{ color: COLORS.verdigris }}>
                          {industry.total.toLocaleString()} workers
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Bar Chart View */}
        {viewMode === 'bar' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            {topIndustries.length > 0 ? (
              <>
                <div className="hidden md:block h-[500px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={topIndustries} layout="vertical">
                      <XAxis type="number" stroke={`${COLORS.verdigris}80`} />
                      <YAxis dataKey="name" type="category" stroke={`${COLORS.verdigris}80`} width={150} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: COLORS.midnightGreen,
                          border: 'none',
                          borderRadius: '8px',
                          color: 'white',
                        }}
                        cursor={{ fill: `${COLORS.verdigris}20` }}
                      />
                      <Bar dataKey="total" radius={[0, 4, 4, 0]}>
                        {topIndustries.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={activeIndustry === entry.code ? COLORS.verdigris : COLORS.teal}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Mobile bars */}
                <div className="md:hidden space-y-4">
                  {topIndustries.map((industry, index) => (
                    <motion.div
                      key={industry.code}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      className="space-y-2"
                    >
                      <div className="flex items-center justify-between text-white">
                        <span className="text-sm">{industry.name}</span>
                        <span className="text-xs text-white/60">{industry.total.toLocaleString()}</span>
                      </div>
                      <div className="h-8 rounded overflow-hidden" style={{ backgroundColor: COLORS.black }}>
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(industry.total / maxTotal) * 100}%` }}
                          transition={{ duration: 0.8, delay: index * 0.05 }}
                          className="h-full"
                          style={{ backgroundColor: COLORS.verdigris }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </>
            ) : (
              <div className="text-white/60 text-center py-12">
                No industry data available
              </div>
            )}
          </motion.div>
        )}

        {/* Flow View */}
        {viewMode === 'flow' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <div className="grid md:grid-cols-3 gap-8 items-center">
              {/* Educated */}
              <div className="space-y-4">
                <h4 className="text-white text-center mb-4">Educated Women</h4>
                <div className="p-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: COLORS.teal }}>
                  <div className="text-white text-center">
                    <div className="text-4xl mb-2">
                      {STATE_RELIGION_DATA.reduce((sum, d) => sum + d.educated, 0).toLocaleString()}
                    </div>
                    <div className="text-white/80">Total</div>
                  </div>
                </div>
              </div>

              {/* Arrow */}
              <div className="flex items-center justify-center">
                <svg width="100" height="40" viewBox="0 0 100 40" className="hidden md:block">
                  <defs>
                    <linearGradient id="flowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor={COLORS.teal} />
                      <stop offset="100%" stopColor={COLORS.verdigris} />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 10 20 L 70 20 L 70 10 L 90 20 L 70 30 L 70 20"
                    fill="url(#flowGradient)"
                    stroke="none"
                  />
                </svg>
              </div>

              {/* Working */}
              <div className="space-y-4">
                <h4 className="text-white text-center mb-4">Working Women</h4>
                <div className="p-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: COLORS.verdigris }}>
                  <div className="text-white text-center">
                    <div className="text-4xl mb-2">
                      {STATE_RELIGION_DATA.reduce((sum, d) => sum + d.working, 0).toLocaleString()}
                    </div>
                    <div className="text-white/80">Total</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Industry breakdown */}
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
              {topIndustries.slice(0, 8).map((industry, index) => (
                <motion.div
                  key={industry.code}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
                  className="p-4 rounded-lg text-center"
                  style={{ backgroundColor: COLORS.black }}
                >
                  <div className="text-2xl mb-1" style={{ color: COLORS.verdigris }}>
                    {industry.code}
                  </div>
                  <div className="text-white/60 text-xs mb-2">{industry.name}</div>
                  <div className="text-white text-sm">{((industry.total / STATE_RELIGION_DATA.reduce((sum, d) => sum + d.working, 0)) * 100).toFixed(1)}%</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Key Insights */}
        <div className="grid md:grid-cols-2 gap-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="p-6 rounded-lg border-l-4"
            style={{
              backgroundColor: COLORS.midnightGreen,
              borderColor: COLORS.verdigris,
            }}
          >
            <h4 className="text-white mb-2">Agriculture Dominates</h4>
            <p className="text-white/80">
              Agriculture remains the dominant industry for working women in many states, particularly in rural areas.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="p-6 rounded-lg border-l-4"
            style={{
              backgroundColor: COLORS.midnightGreen,
              borderColor: COLORS.verdigris,
            }}
          >
            <h4 className="text-white mb-2">Urban Service Growth</h4>
            <p className="text-white/80">
              Education and health sectors show the highest participation among urban women, especially in metropolitan areas.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}