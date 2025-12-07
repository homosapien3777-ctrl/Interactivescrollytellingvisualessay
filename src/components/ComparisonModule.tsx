import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { COLORS, STATE_RELIGION_DATA, STATES } from '../data/mockData';
import { ArrowRightLeft } from 'lucide-react';

export function ComparisonModule() {
  const [state1, setState1] = useState(STATES[0]);
  const [state2, setState2] = useState(STATES[1]);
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

  // Get data for both states
  const getData = (state: string) => {
    const data = STATE_RELIGION_DATA.filter((d) => d.state === state);
    const totalEducated = data.reduce((sum, d) => sum + d.educated, 0);
    const totalWorking = data.reduce((sum, d) => sum + d.working, 0);
    const workforceRate = totalEducated > 0 ? (totalWorking / totalEducated) * 100 : 0;

    // Top industries
    const industries: Record<string, number> = {};
    data.forEach((d) => {
      Object.entries(d.industries).forEach(([code, count]) => {
        industries[code] = (industries[code] || 0) + count;
      });
    });

    const topIndustries = Object.entries(industries)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3);

    return {
      totalEducated,
      totalWorking,
      workforceRate,
      topIndustries,
      religionCount: data.length,
    };
  };

  const data1 = getData(state1);
  const data2 = getData(state2);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen py-20 relative"
      style={{ backgroundColor: COLORS.night }}
    >
      <div className="container mx-auto px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="text-white mb-4">Compare States</h2>
          <p className="text-white/70 text-xl max-w-3xl mx-auto">
            See how different states stack up in terms of education, workforce participation, and industry distribution.
          </p>
        </motion.div>

        {/* State Selectors */}
        <div className="grid md:grid-cols-3 gap-4 mb-12 items-center">
          {/* State 1 Selector */}
          <div>
            <label className="block text-white/60 text-sm mb-2">State 1</label>
            <select
              value={state1}
              onChange={(e) => setState1(e.target.value)}
              className="w-full px-4 py-3 rounded-lg text-white outline-none transition-all"
              style={{
                backgroundColor: COLORS.gunmetal,
                border: `2px solid ${COLORS.verdigris}`,
              }}
            >
              {STATES.map((state) => (
                <option key={state} value={state} style={{ backgroundColor: COLORS.gunmetal }}>
                  {state}
                </option>
              ))}
            </select>
          </div>

          {/* Swap Icon */}
          <div className="flex items-center justify-center">
            <button
              onClick={() => {
                const temp = state1;
                setState1(state2);
                setState2(temp);
              }}
              className="p-3 rounded-full hover:scale-110 transition-transform"
              style={{ backgroundColor: COLORS.verdigris }}
            >
              <ArrowRightLeft className="w-6 h-6 text-white" />
            </button>
          </div>

          {/* State 2 Selector */}
          <div>
            <label className="block text-white/60 text-sm mb-2">State 2</label>
            <select
              value={state2}
              onChange={(e) => setState2(e.target.value)}
              className="w-full px-4 py-3 rounded-lg text-white outline-none transition-all"
              style={{
                backgroundColor: COLORS.gunmetal,
                border: `2px solid ${COLORS.verdigris}`,
              }}
            >
              {STATES.map((state) => (
                <option key={state} value={state} style={{ backgroundColor: COLORS.gunmetal }}>
                  {state}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Comparison Grid - Desktop */}
        <div className="hidden md:grid md:grid-cols-2 gap-8">
          {/* State 1 */}
          <motion.div
            key={state1}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            {/* State Name */}
            <div className="p-6 rounded-lg" style={{ backgroundColor: COLORS.midnightGreen }}>
              <h3 className="text-white text-center">{state1}</h3>
            </div>

            {/* Stats */}
            <div className="p-6 rounded-lg space-y-4" style={{ backgroundColor: COLORS.gunmetal }}>
              <div>
                <div className="text-white/60 mb-1">Educated Women</div>
                <div className="text-white text-2xl">{data1.totalEducated.toLocaleString()}</div>
              </div>
              <div>
                <div className="text-white/60 mb-1">Working Women</div>
                <div className="text-2xl" style={{ color: COLORS.verdigris }}>
                  {data1.totalWorking.toLocaleString()}
                </div>
              </div>
              <div>
                <div className="text-white/60 mb-1">Workforce Rate</div>
                <div className="text-white text-2xl">{data1.workforceRate.toFixed(1)}%</div>
              </div>
            </div>

            {/* Top Industries */}
            <div className="p-6 rounded-lg" style={{ backgroundColor: COLORS.gunmetal }}>
              <h4 className="text-white mb-4">Top Industries</h4>
              <div className="space-y-3">
                {data1.topIndustries.map(([code, count], index) => (
                  <div key={code} className="flex items-center justify-between">
                    <span className="text-white/80">Industry {code}</span>
                    <div className="flex items-center gap-3">
                      <div className="w-24 h-2 rounded-full overflow-hidden" style={{ backgroundColor: COLORS.black }}>
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${(count / data1.topIndustries[0][1]) * 100}%`,
                            backgroundColor: COLORS.verdigris,
                          }}
                        />
                      </div>
                      <span className="text-white text-sm w-16 text-right">
                        {((count / data1.totalWorking) * 100).toFixed(0)}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* State 2 */}
          <motion.div
            key={state2}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            {/* State Name */}
            <div className="p-6 rounded-lg" style={{ backgroundColor: COLORS.midnightGreen }}>
              <h3 className="text-white text-center">{state2}</h3>
            </div>

            {/* Stats */}
            <div className="p-6 rounded-lg space-y-4" style={{ backgroundColor: COLORS.gunmetal }}>
              <div>
                <div className="text-white/60 mb-1">Educated Women</div>
                <div className="text-white text-2xl">{data2.totalEducated.toLocaleString()}</div>
              </div>
              <div>
                <div className="text-white/60 mb-1">Working Women</div>
                <div className="text-2xl" style={{ color: COLORS.verdigris }}>
                  {data2.totalWorking.toLocaleString()}
                </div>
              </div>
              <div>
                <div className="text-white/60 mb-1">Workforce Rate</div>
                <div className="text-white text-2xl">{data2.workforceRate.toFixed(1)}%</div>
              </div>
            </div>

            {/* Top Industries */}
            <div className="p-6 rounded-lg" style={{ backgroundColor: COLORS.gunmetal }}>
              <h4 className="text-white mb-4">Top Industries</h4>
              <div className="space-y-3">
                {data2.topIndustries.map(([code, count], index) => (
                  <div key={code} className="flex items-center justify-between">
                    <span className="text-white/80">Industry {code}</span>
                    <div className="flex items-center gap-3">
                      <div className="w-24 h-2 rounded-full overflow-hidden" style={{ backgroundColor: COLORS.black }}>
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${(count / data2.topIndustries[0][1]) * 100}%`,
                            backgroundColor: COLORS.verdigris,
                          }}
                        />
                      </div>
                      <span className="text-white text-sm w-16 text-right">
                        {((count / data2.totalWorking) * 100).toFixed(0)}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Mobile Version - Stacked */}
        <div className="md:hidden space-y-8">
          {[
            { state: state1, data: data1 },
            { state: state2, data: data2 },
          ].map(({ state, data }) => (
            <motion.div
              key={state}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <div className="p-4 rounded-lg" style={{ backgroundColor: COLORS.midnightGreen }}>
                <h3 className="text-white text-center">{state}</h3>
              </div>

              <div className="p-4 rounded-lg space-y-3" style={{ backgroundColor: COLORS.gunmetal }}>
                <div className="flex justify-between">
                  <span className="text-white/60">Educated</span>
                  <span className="text-white">{data.totalEducated.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Working</span>
                  <span style={{ color: COLORS.verdigris }}>{data.totalWorking.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Rate</span>
                  <span className="text-white">{data.workforceRate.toFixed(1)}%</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Difference Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 p-6 rounded-lg border-l-4"
          style={{
            backgroundColor: COLORS.midnightGreen,
            borderColor: COLORS.verdigris,
          }}
        >
          <h4 className="text-white mb-2">Key Difference</h4>
          <p className="text-white/80">
            {Math.abs(data1.workforceRate - data2.workforceRate) < 5 ? (
              <>
                {state1} and {state2} show similar workforce participation rates, but differ in their industry composition.
              </>
            ) : data1.workforceRate > data2.workforceRate ? (
              <>
                {state1} has a <span style={{ color: COLORS.verdigris }}>{(data1.workforceRate - data2.workforceRate).toFixed(1)}% higher</span> workforce participation rate than {state2}.
              </>
            ) : (
              <>
                {state2} has a <span style={{ color: COLORS.verdigris }}>{(data2.workforceRate - data1.workforceRate).toFixed(1)}% higher</span> workforce participation rate than {state1}.
              </>
            )}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
