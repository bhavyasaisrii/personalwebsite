import { PROFILE } from '../data/portfolioData';
import { SectionLayout } from './SectionLayout';

const FOCUS_PILLARS = [
  {
    index: '01.',
    title: 'Artificial Intelligence & Data Science',
    detail: 'Exploring multi-agent orchestration, machine learning foundations, and structured reasoning workflows.',
  },
  {
    index: '02.',
    title: 'Full-Stack Project Development',
    detail: 'Building end-to-end web applications combining clean React interfaces with Python and FastAPI backends.',
  },
  {
    index: '03.',
    title: 'Technical Engagement & Growth',
    detail: 'Participating in technical communities, earning cloud & AI credentials, and continuously refining engineering craft.',
  },
];

export function AboutSection() {
  return (
    <SectionLayout id="about" poseId="aboutGreen">
      <div className="space-y-6">
        <div>
          <p className="text-sm font-medium text-[#F472B6]">About Me</p>
          <h2 className="mt-2 font-serif-heading text-3xl font-bold tracking-tight text-[#F5F3FF] sm:text-4xl [text-wrap:balance]">
            {PROFILE.aboutHeading}
          </h2>
        </div>

        <p className="text-base sm:text-lg leading-relaxed text-[#E9D5FF]/90">
          {PROFILE.aboutParagraph}
        </p>

        <div className="divide-y divide-white/10 border-t border-b border-white/10">
          {FOCUS_PILLARS.map((item) => (
            <div key={item.index} className="py-4">
              <h3 className="text-base font-semibold text-[#F5F3FF]">
                <span className="font-mono text-xs text-[#F472B6] mr-2.5 tabular-nums">
                  {item.index}
                </span>
                {item.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#C4B5FD]/80">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SectionLayout>
  );
}
