import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { COLORS } from '../data/mockData';
import { TrendingUp, AlertCircle, Activity } from 'lucide-react';

interface InsightCardProps {
  title: string;
  description: string;
  stat?: string;
  statLabel?: string;
  type?: 'trend' | 'alert' | 'insight';
  delay?: number;
}

export function InsightCard({
  title,
  description,
  stat,
  statLabel,
  type = 'insight',
  delay = 0,
}: InsightCardProps) {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const Icon = type === 'trend' ? TrendingUp : type === 'alert' ? AlertCircle : Activity;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay }}
      className="p-6 md:p-8 rounded-lg border-l-4 relative overflow-hidden"
      style={{
        backgroundColor: COLORS.night,
        borderColor: COLORS.verdigris,
      }}
    >
      {/* Background decoration */}
      <div
        className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-5"
        style={{ backgroundColor: COLORS.verdigris, transform: 'translate(30%, -30%)' }}
      />

      <div className="relative z-10">
        {/* Icon */}
        <div className="mb-4">
          <Icon className="w-8 h-8" style={{ color: COLORS.verdigris }} />
        </div>

        {/* Title */}
        <h3 className="text-white mb-3">{title}</h3>

        {/* Description */}
        <p className="text-white/80 mb-4">{description}</p>

        {/* Stat */}
        {stat && (
          <div className="mt-6 pt-6 border-t" style={{ borderColor: `${COLORS.verdigris}30` }}>
            <div className="text-4xl mb-1" style={{ color: COLORS.verdigris }}>
              {stat}
            </div>
            {statLabel && <div className="text-white/60">{statLabel}</div>}
          </div>
        )}
      </div>
    </motion.div>
  );
}
