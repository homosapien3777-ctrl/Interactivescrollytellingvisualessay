import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { COLORS, STATE_RELIGION_DATA, STATES, RELIGIONS } from '../data/mockData';
import { ChevronDown } from 'lucide-react';

export function StateDeepDive() {
  const [selectedState, setSelectedState] = useState(STATES[0]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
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

  // Get data for selected state
  const stateData = STATE_RELIGION_DATA.filter((d) => d.state === selectedState);
  const totalEducated = stateData.reduce((sum, d) => sum + d.educated, 0);
  const totalWorking = stateData.reduce((sum, d) => sum + d.working, 0);
  const workforceRate = totalEducated > 0 ? (totalWorking / totalEducated) * 100 : 0;

  return (
    <section
      ref={sectionRef}
      className="min-h-screen py-20 relative"
      style={{ backgroundColor: COLORS.night }}
    >
      <div className="container mx-auto px-4 md:px-8">
        {/* Header with State Selector */}
        <div className="mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="text-white mb-6"
          >
            Deep Dive: State Profiles
          </motion.h2>

          {/* State Selector */}
          <div className="relative max-w-md">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="w-full px-6 py-4 rounded-lg flex items-center justify-between text-white transition-all"
              style={{
                backgroundColor: COLORS.midnightGreen,
                border: `2px solid ${isDropdownOpen ? COLORS.verdigris : 'transparent'}`,
              }}
            >
              <span className="text-lg">{selectedState}</span>
              <ChevronDown
                className={`w-5 h-5 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}
              />
            </button>

            <AnimatePresence>
              {isDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute top-full left-0 right-0 mt-2 rounded-lg shadow-xl max-h-80 overflow-y-auto z-20"
                  style={{ backgroundColor: COLORS.gunmetal }}
                >
                  {STATES.map((state) => (
                    <button
                      key={state}
                      onClick={() => {
                        setSelectedState(state);
                        setIsDropdownOpen(false);
                      }}
                      className="w-full px-6 py-3 text-left text-white hover:bg-white/10 transition-colors"
                      style={{
                        backgroundColor:
                          state === selectedState ? COLORS.midnightGreen : 'transparent',
                      }}
                    >
                      {state}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* State Overview */}
        <motion.div
          key={selectedState}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="grid md:grid-cols-3 gap-6 mb-12"
        >
          <div className="p-6 rounded-lg" style={{ backgroundColor: COLORS.gunmetal }}>
            <div className="text-white/60 mb-2">Total Educated Women</div>
            <div className="text-white text-3xl">{totalEducated.toLocaleString()}</div>
          </div>
          <div className="p-6 rounded-lg" style={{ backgroundColor: COLORS.gunmetal }}>
            <div className="text-white/60 mb-2">Working Women</div>
            <div className="text-3xl" style={{ color: COLORS.verdigris }}>
              {totalWorking.toLocaleString()}
            </div>
          </div>
          <div className="p-6 rounded-lg" style={{ backgroundColor: COLORS.gunmetal }}>
            <div className="text-white/60 mb-2">Workforce Rate</div>
            <div className="text-white text-3xl">{workforceRate.toFixed(1)}%</div>
          </div>
        </motion.div>

        {/* Religion Distribution */}
        <motion.div
          key={`${selectedState}-religions`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-12"
        >
          <h3 className="text-white mb-6">Religious Distribution</h3>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {stateData.map((data, index) => {
              const religionWorkforceRate =
                data.educated > 0 ? (data.working / data.educated) * 100 : 0;

              return (
                <motion.div
                  key={data.religion}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="p-4 rounded-lg"
                  style={{ backgroundColor: COLORS.gunmetal }}
                >
                  {/* Circle Visualization */}
                  <div className="flex items-center justify-center mb-4">
                    <div className="relative w-24 h-24">
                      <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                        {/* Background */}
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          fill="none"
                          stroke={COLORS.teal}
                          strokeWidth="10"
                          opacity="0.2"
                        />
                        {/* Educated */}
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          fill="none"
                          stroke={COLORS.teal}
                          strokeWidth="10"
                          strokeDasharray={`${(data.educated / totalEducated) * 251} 251`}
                          opacity="0.6"
                        />
                        {/* Working */}
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          fill="none"
                          stroke={COLORS.verdigris}
                          strokeWidth="10"
                          strokeDasharray={`${(data.working / totalEducated) * 251} 251`}
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-white text-sm">{religionWorkforceRate.toFixed(0)}%</span>
                      </div>
                    </div>
                  </div>

                  {/* Religion Name */}
                  <h4 className="text-white text-center mb-3">{data.religion}</h4>

                  {/* Stats */}
                  <div className="space-y-1 text-xs text-white/60">
                    <div className="flex justify-between">
                      <span>Educated</span>
                      <span className="text-white">{data.educated.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Working</span>
                      <span style={{ color: COLORS.verdigris }}>
                        {data.working.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Insight Callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="p-6 rounded-lg border-l-4"
          style={{
            backgroundColor: COLORS.midnightGreen,
            borderColor: COLORS.verdigris,
          }}
        >
          <p className="text-white/90 text-lg">
            {workforceRate < 30 && (
              <>
                <span style={{ color: COLORS.verdigris }}>Low conversion:</span> {selectedState} has a high number of educated women but fewer entering the workforce.
              </>
            )}
            {workforceRate >= 30 && workforceRate < 45 && (
              <>
                <span style={{ color: COLORS.verdigris }}>Moderate participation:</span> {selectedState} shows average workforce engagement among educated women.
              </>
            )}
            {workforceRate >= 45 && (
              <>
                <span style={{ color: COLORS.verdigris }}>Strong conversion:</span> {selectedState} demonstrates high workforce participation among educated women.
              </>
            )}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
