import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { COLORS, STATE_RELIGION_DATA, RELIGIONS, INDUSTRIES } from '../data/mockData';
import { Info } from 'lucide-react';

interface CellData {
  state: string;
  religion: string;
  educated: number;
  working: number;
  workforceRate: number;
}

export function StateReligionGrid() {
  const [selectedCell, setSelectedCell] = useState<CellData | null>(null);
  const [highlightedState, setHighlightedState] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Group data by state
  const stateData = STATE_RELIGION_DATA.reduce((acc, item) => {
    if (!acc[item.state]) {
      acc[item.state] = [];
    }
    acc[item.state].push(item);
    return acc;
  }, {} as Record<string, typeof STATE_RELIGION_DATA>);

  const states = Object.keys(stateData).slice(0, 10); // Show top 10 states for readability

  return (
    <section
      ref={sectionRef}
      className="min-h-screen py-20 relative"
      style={{ backgroundColor: COLORS.gunmetal }}
    >
      <div className="container mx-auto px-4 md:px-8">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-12 max-w-4xl"
        >
          <h2 className="text-white mb-4">
            State × Religion Matrix
          </h2>
          <p className="text-white/70 text-xl mb-6">
            Each cell reveals the education-to-workforce conversion for women of a specific religion in a specific state.
          </p>

          {/* Key Insights */}
          <div className="grid md:grid-cols-2 gap-4 mb-8">
            <div
              className="p-4 rounded-lg border-l-4"
              style={{
                backgroundColor: COLORS.midnightGreen,
                borderColor: COLORS.verdigris,
              }}
            >
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 mt-1" style={{ color: COLORS.verdigris }} />
                <p className="text-white/90">
                  Some states with large educated populations show surprisingly low workforce engagement.
                </p>
              </div>
            </div>
            <div
              className="p-4 rounded-lg border-l-4"
              style={{
                backgroundColor: COLORS.midnightGreen,
                borderColor: COLORS.verdigris,
              }}
            >
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 mt-1" style={{ color: COLORS.verdigris }} />
                <p className="text-white/90">
                  Religion-specific workforce trends vary dramatically between states.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Grid - Desktop */}
        <div className="hidden lg:block overflow-x-auto">
          <div className="inline-block min-w-full">
            {/* Header */}
            <div className="grid gap-1 mb-1" style={{ gridTemplateColumns: `200px repeat(${RELIGIONS.length}, 100px)` }}>
              <div className="p-2" />
              {RELIGIONS.map((religion) => (
                <div key={religion} className="p-2 text-white/60 text-sm text-center">
                  {religion}
                </div>
              ))}
            </div>

            {/* Grid Rows */}
            {states.map((state, stateIndex) => (
              <motion.div
                key={state}
                initial={{ opacity: 0, x: -20 }}
                animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.4, delay: stateIndex * 0.05 }}
                className="grid gap-1 mb-1"
                style={{ gridTemplateColumns: `200px repeat(${RELIGIONS.length}, 100px)` }}
                onMouseEnter={() => setHighlightedState(state)}
                onMouseLeave={() => setHighlightedState(null)}
              >
                {/* State Name */}
                <div
                  className="p-3 flex items-center"
                  style={{
                    backgroundColor: highlightedState === state ? COLORS.midnightGreen : COLORS.black,
                  }}
                >
                  <span className="text-white text-sm">{state}</span>
                </div>

                {/* Religion Cells */}
                {RELIGIONS.map((religion) => {
                  const cellData = stateData[state]?.find((d) => d.religion === religion);
                  const workforceRate = cellData
                    ? (cellData.working / cellData.educated) * 100
                    : 0;

                  return (
                    <div
                      key={`${state}-${religion}`}
                      className="p-2 cursor-pointer transition-all duration-200 flex items-center justify-center relative group"
                      style={{
                        backgroundColor: cellData ? COLORS.black : `${COLORS.black}40`,
                        opacity: highlightedState === state || !highlightedState ? 1 : 0.3,
                      }}
                      onClick={() =>
                        cellData &&
                        setSelectedCell({
                          state,
                          religion,
                          educated: cellData.educated,
                          working: cellData.working,
                          workforceRate,
                        })
                      }
                    >
                      {cellData && (
                        <>
                          {/* Stacked Bar */}
                          <div className="w-full h-12 relative">
                            <div
                              className="absolute bottom-0 left-0 right-0 rounded"
                              style={{
                                height: `${(cellData.educated / 500) * 100}%`,
                                backgroundColor: COLORS.teal,
                                opacity: 0.4,
                              }}
                            />
                            <div
                              className="absolute bottom-0 left-0 right-0 rounded"
                              style={{
                                height: `${(cellData.working / 500) * 100}%`,
                                backgroundColor: COLORS.verdigris,
                              }}
                            />
                          </div>

                          {/* Tooltip */}
                          <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 p-3 rounded shadow-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-10 whitespace-nowrap"
                            style={{ backgroundColor: COLORS.midnightGreen }}
                          >
                            <div className="text-white text-sm space-y-1">
                              <div className="text-xs text-white/60">{state} · {religion}</div>
                              <div>Educated: {cellData.educated.toLocaleString()}</div>
                              <div style={{ color: COLORS.verdigris }}>
                                Working: {cellData.working.toLocaleString()}
                              </div>
                              <div className="text-xs text-white/80">Rate: {workforceRate.toFixed(1)}%</div>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  );
                })}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile Cards */}
        <div className="lg:hidden space-y-4">
          {states.map((state, index) => (
            <motion.div
              key={state}
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="p-4 rounded-lg"
              style={{ backgroundColor: COLORS.black }}
            >
              <h3 className="text-white mb-4">{state}</h3>
              <div className="grid grid-cols-2 gap-3">
                {RELIGIONS.map((religion) => {
                  const cellData = stateData[state]?.find((d) => d.religion === religion);
                  if (!cellData) return null;

                  const workforceRate = (cellData.working / cellData.educated) * 100;

                  return (
                    <div
                      key={religion}
                      className="p-3 rounded"
                      style={{ backgroundColor: COLORS.gunmetal }}
                    >
                      <div className="text-white/60 text-xs mb-2">{religion}</div>
                      <div className="h-16 relative mb-2">
                        <div
                          className="absolute bottom-0 left-0 right-0 rounded"
                          style={{
                            height: `${(cellData.educated / 500) * 100}%`,
                            backgroundColor: COLORS.teal,
                            opacity: 0.4,
                          }}
                        />
                        <div
                          className="absolute bottom-0 left-0 right-0 rounded"
                          style={{
                            height: `${(cellData.working / 500) * 100}%`,
                            backgroundColor: COLORS.verdigris,
                          }}
                        />
                      </div>
                      <div className="text-white text-xs">{workforceRate.toFixed(0)}% working</div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Selected Cell Detail */}
        {selectedCell && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedCell(null)}
          >
            <div
              className="p-8 rounded-lg max-w-md w-full"
              style={{ backgroundColor: COLORS.midnightGreen }}
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-white mb-2">
                {selectedCell.religion} women in {selectedCell.state}
              </h3>
              <div className="space-y-4 text-white/80">
                <div>
                  <span className="text-white/60">Educated: </span>
                  <span className="text-white">{selectedCell.educated.toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-white/60">Working: </span>
                  <span style={{ color: COLORS.verdigris }}>
                    {selectedCell.working.toLocaleString()}
                  </span>
                </div>
                <div>
                  <span className="text-white/60">Workforce rate: </span>
                  <span className="text-white">{selectedCell.workforceRate.toFixed(1)}%</span>
                </div>
                <button
                  onClick={() => setSelectedCell(null)}
                  className="mt-4 px-4 py-2 rounded text-white"
                  style={{ backgroundColor: COLORS.verdigris }}
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Legend */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-white/60 text-sm">
          <div className="flex items-center gap-2">
            <div
              className="w-4 h-4 rounded"
              style={{ backgroundColor: COLORS.teal, opacity: 0.4 }}
            />
            <span>Educated population</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: COLORS.verdigris }} />
            <span>Working population</span>
          </div>
        </div>
      </div>
    </section>
  );
}
