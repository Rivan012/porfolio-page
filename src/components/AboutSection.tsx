import { useReveal } from '../hooks/useReveal';
import type { PortfolioConfig } from '../types/portfolio';

interface AboutSectionProps {
  config: PortfolioConfig;
}

export function AboutSection({ config }: AboutSectionProps) {
  const { ref: sectionRef, revealState } = useReveal<HTMLElement>();

  return (
    <section
      ref={sectionRef}
      data-reveal={revealState}
      id="tentang"
      className="section"
      aria-labelledby="heading-tentang"
    >
      <div className="container about-grid">
        <div className="about-bio">
          <div>
            <p className="section-kicker">02 / PROFIL &amp; PENGALAMAN</p>
            <h2 id="heading-tentang" className="section-title">
              {config.aboutHeading}
            </h2>
          </div>

          {config.aboutParagraphs.map((paragraph, index) => (
            <p key={index} className="about-paragraph">
              {paragraph}
            </p>
          ))}

          <div className="education-card">
            <h3 className="capability-title">Pendidikan</h3>
            <p className="experience-role">
              {config.education.institution}, {config.education.program}
            </p>
            <p className="mono-meta">{config.education.period}</p>
            <p className="experience-note">{config.education.note}</p>
          </div>

          <div>
            <h3 className="subsection-heading">Penghargaan</h3>
            <ul className="awards-list">
              {config.awards.map((award) => (
                <li key={award.title} className="award-item">
                  <p className="experience-role">{award.title}</p>
                  <p className="experience-note">{award.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="about-details">
          <div>
            <h3 className="subsection-heading">Pengalaman kerja dan organisasi</h3>
            <ul className="experience-list">
              {config.experiences.map((item, index) => (
                <li key={index} className="experience-item">
                  <span className="mono-meta">{item.period}</span>
                  <div>
                    <p className="experience-role">{item.role}</p>
                    <p className="experience-org">{item.organization}</p>
                    <p className="experience-note">{item.note}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="subsection-heading">Keterampilan teknis</h3>
            <div className="capabilities-grid">
              {config.capabilities.map((group) => (
                <div key={group.title} className="capability-group">
                  <h4 className="capability-title">{group.title}</h4>
                  <ul className="capability-list">
                    {group.items.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
