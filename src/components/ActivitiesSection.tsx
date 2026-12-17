import { Brush, Lightbulb, MessageSquare, Users } from 'lucide-react';
import { ACTIVITIES } from '../data/portfolioData';
import { SectionLayout } from './SectionLayout';

const ACTIVITY_ICONS: Record<string, typeof Brush> = {
  painting: Brush,
  communication: MessageSquare,
  teamwork: Users,
  creativity: Lightbulb,
};

export function ActivitiesSection() {
  return (
    <SectionLayout id="activities" poseId="think">
      <div>
        <div>
          <p className="text-sm font-medium text-[#F472B6]">Beyond Code</p>
          <h2 className="mt-2 font-serif-heading text-3xl font-bold tracking-tight text-[#F5F3FF] sm:text-4xl [text-wrap:balance]">
            Activities &amp; Creative Interests
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#C4B5FD]/85">
            Creative expression, collaborative engagement, and everyday habits that complement my engineering work.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {ACTIVITIES.map((activity) => {
            const Icon = ACTIVITY_ICONS[activity.id] ?? Lightbulb;
            return (
              <article
                key={activity.id}
                className="rounded-2xl border border-white/10 bg-[#0B0E26]/75 backdrop-blur-md p-5 transition-colors duration-150 hover:border-[#C4B5FD]/35"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C4B5FD]/25 bg-gradient-to-br from-[#7C3AED]/20 to-[#EC4899]/20 text-[#F472B6]">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] font-medium text-[#A78BFA]">{activity.category}</p>
                    <h3 className="text-base font-semibold text-[#F5F3FF]">{activity.title}</h3>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#C4B5FD]/80">
                  {activity.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </SectionLayout>
  );
}
