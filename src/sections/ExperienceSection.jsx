import { SectionWrapper } from '../components/SectionWrapper';
import { SectionHeader } from '../components/SectionHeader';
import { TimelineItem } from '../components/TimelineItem';
import { experiences } from '../data/experience';

export function ExperienceSection() {
  return (
    <SectionWrapper id="experience" className="bg-[var(--bg-secondary)]">
      <SectionHeader
        subtitle="Experience"
        title="My Professional Journey"
        description="My path in tech, from learning the fundamentals to gaining real-world experience in professional environments."
      />

      <div className="max-w-3xl mx-auto pt-0">
        {experiences.map((exp, index) => (
          <TimelineItem
            key={exp.id}
            item={exp}
            index={index}
            isLast={index === experiences.length - 1}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}
