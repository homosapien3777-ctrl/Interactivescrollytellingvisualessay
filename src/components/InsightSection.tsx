import { COLORS, KEY_INSIGHTS } from '../data/mockData';
import { InsightCard } from './InsightCard';

export function InsightSection() {
  return (
    <section className="py-20 relative" style={{ backgroundColor: COLORS.gunmetal }}>
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-white mb-12 text-center">Key Insights</h2>

          <div className="space-y-8">
            <InsightCard
              title={KEY_INSIGHTS[0].title}
              description={KEY_INSIGHTS[0].description}
              type="alert"
              delay={0.1}
            />

            <InsightCard
              title={KEY_INSIGHTS[1].title}
              description={KEY_INSIGHTS[1].description}
              type="trend"
              delay={0.2}
            />

            <InsightCard
              title={KEY_INSIGHTS[2].title}
              description={KEY_INSIGHTS[2].description}
              type="insight"
              delay={0.3}
            />

            <div className="grid md:grid-cols-2 gap-6">
              <InsightCard
                title={KEY_INSIGHTS[3].title}
                description={KEY_INSIGHTS[3].description}
                type="insight"
                delay={0.4}
              />

              <InsightCard
                title={KEY_INSIGHTS[4].title}
                description={KEY_INSIGHTS[4].description}
                type="trend"
                delay={0.5}
              />
            </div>

            <InsightCard
              title={KEY_INSIGHTS[5].title}
              description={KEY_INSIGHTS[5].description}
              type="alert"
              delay={0.6}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
