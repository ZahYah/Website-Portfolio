import { SectionWrapper } from '../components/SectionWrapper';
import { SectionHeader } from '../components/SectionHeader';
import { SkillCard } from '../components/SkillCard';
import { skillCategories } from '../data/skills';

export function SkillsSection() {
  return (
    <SectionWrapper id="skills" className="bg-[var(--bg-secondary)]">
      <SectionHeader
        subtitle="Skills & Technologies"
        title="Tools I Use to Build"
        description="A comprehensive toolkit of modern technologies and methodologies I leverage to create exceptional web experiences."
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 pt-0">
        {skillCategories.map((category, index) => (
          <SkillCard key={category.id} category={category} index={index} />
        ))}
      </div>
    </SectionWrapper>
  );
}
