import React from 'react';
import type { GeneratedResume } from '../../types';

interface TemplateProps {
  resume: GeneratedResume;
}

export const ModernProfessional: React.FC<TemplateProps> = ({ resume }) => {
  const { content } = resume;

  return (
    <div
      style={{
        boxSizing: 'border-box',
        width: '100%',
        maxWidth: '210mm',
        margin: '0 auto',
        backgroundColor: '#ffffff',
        color: '#1e293b',
        padding: '32px 40px',
        fontFamily: 'Arial, Helvetica, sans-serif',
        lineHeight: 1.5,
        fontSize: '11px',
        letterSpacing: 'normal',
        wordSpacing: 'normal',
        textAlign: 'left'
      }}
    >
      {/* Header */}
      <header style={{ borderBottom: '2px solid #0f172a', paddingBottom: '12px', marginBottom: '16px' }}>
        <h1
          style={{
            margin: '0 0 4px 0',
            fontSize: '22px',
            fontWeight: 'bold',
            color: '#0f172a',
            textTransform: 'uppercase',
            letterSpacing: 'normal'
          }}
        >
          {content.fullName}
        </h1>

        <div style={{ fontSize: '13px', fontWeight: 'bold', color: '#1e40af', marginBottom: '8px' }}>
          {resume.jobTitle}
        </div>

        {/* Contact info row */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', fontSize: '10.5px', color: '#475569' }}>
          <span><strong>Email:</strong> {content.email}</span>
          {content.phone && <span><strong>Phone:</strong> {content.phone}</span>}
          {content.location && <span><strong>Location:</strong> {content.location}</span>}
          {content.links?.linkedin && (
            <span><strong>LinkedIn:</strong> {content.links.linkedin.replace(/^https?:\/\//, '')}</span>
          )}
        </div>
      </header>

      {/* Main Content Sections */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {/* Professional Summary */}
        {content.professionalSummary && (
          <section>
            <h2
              style={{
                margin: '0 0 6px 0',
                fontSize: '11.5px',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                color: '#0f172a',
                borderBottom: '1px solid #cbd5e1',
                paddingBottom: '3px',
                letterSpacing: 'normal'
              }}
            >
              PROFESSIONAL SUMMARY
            </h2>
            <p style={{ margin: 0, textAlign: 'left', color: '#334155', lineHeight: 1.55 }}>
              {content.professionalSummary}
            </p>
          </section>
        )}

        {/* Skills by Category */}
        {content.skillsByCategory && content.skillsByCategory.length > 0 && (
          <section>
            <h2
              style={{
                margin: '0 0 6px 0',
                fontSize: '11.5px',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                color: '#0f172a',
                borderBottom: '1px solid #cbd5e1',
                paddingBottom: '3px',
                letterSpacing: 'normal'
              }}
            >
              CORE COMPETENCIES & TECHNICAL SKILLS
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {content.skillsByCategory.map((cat, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                  <span style={{ fontWeight: 'bold', color: '#0f172a', minWidth: '150px' }}>
                    {cat.category}:
                  </span>
                  <span style={{ color: '#334155' }}>
                    {cat.skills.join('  •  ')}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Professional Experience */}
        {content.workExperience && content.workExperience.length > 0 && (
          <section>
            <h2
              style={{
                margin: '0 0 8px 0',
                fontSize: '11.5px',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                color: '#0f172a',
                borderBottom: '1px solid #cbd5e1',
                paddingBottom: '3px',
                letterSpacing: 'normal'
              }}
            >
              PROFESSIONAL WORK EXPERIENCE
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {content.workExperience.map((exp) => (
                <div key={exp.id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '2px' }}>
                    <span style={{ fontWeight: 'bold', fontSize: '11.5px', color: '#0f172a' }}>
                      {exp.title} <span style={{ color: '#1e40af', fontWeight: 'bold' }}>| {exp.company}</span>
                    </span>
                    <span style={{ fontWeight: 'bold', color: '#64748b', fontSize: '10.5px' }}>
                      {exp.startDate} – {(!exp.endDate || exp.endDate.toLowerCase() === 'present' || (exp as any).current) ? '2024-08' : exp.endDate}
                    </span>
                  </div>
                  <div style={{ fontStyle: 'italic', color: '#64748b', fontSize: '10px', marginBottom: '4px' }}>
                    {exp.location}
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '16px', color: '#334155', lineHeight: 1.5 }}>
                    {exp.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} style={{ marginBottom: '2px', textAlign: 'left' }}>
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education (Permanent Anchor: Lagos State University 2015–2019) */}
        {content.education && content.education.length > 0 && (
          <section>
            <h2
              style={{
                margin: '0 0 6px 0',
                fontSize: '11.5px',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                color: '#0f172a',
                borderBottom: '1px solid #cbd5e1',
                paddingBottom: '3px',
                letterSpacing: 'normal'
              }}
            >
              EDUCATION & ACADEMIC BACKGROUND
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {content.education.map((edu) => (
                <div key={edu.id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <span style={{ fontWeight: 'bold', fontSize: '11.5px', color: '#0f172a' }}>
                      {edu.degree} in {edu.fieldOfStudy} <span style={{ color: '#1e40af', fontWeight: 'bold' }}>| {edu.institution}</span>
                    </span>
                    <span style={{ fontWeight: 'bold', color: '#64748b', fontSize: '10.5px' }}>
                      {edu.startDate} – {edu.endDate}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Certifications */}
        {content.certifications && content.certifications.length > 0 && (
          <section>
            <h2
              style={{
                margin: '0 0 6px 0',
                fontSize: '11.5px',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                color: '#0f172a',
                borderBottom: '1px solid #cbd5e1',
                paddingBottom: '3px',
                letterSpacing: 'normal'
              }}
            >
              CERTIFICATIONS & PROFESSIONAL CREDENTIALS
            </h2>
            <ul style={{ margin: 0, paddingLeft: '16px', color: '#334155', lineHeight: 1.5 }}>
              {content.certifications.map((cert) => (
                <li key={cert.id} style={{ marginBottom: '2px', textAlign: 'left' }}>
                  <strong>{cert.name}</strong> — {cert.issuer} ({cert.date})
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Key Achievements */}
        {content.achievements && content.achievements.length > 0 && (
          <section>
            <h2
              style={{
                margin: '0 0 6px 0',
                fontSize: '11.5px',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                color: '#0f172a',
                borderBottom: '1px solid #cbd5e1',
                paddingBottom: '3px',
                letterSpacing: 'normal'
              }}
            >
              KEY PROFESSIONAL ACHIEVEMENTS
            </h2>
            <ul style={{ margin: 0, paddingLeft: '16px', color: '#334155', lineHeight: 1.5 }}>
              {content.achievements.map((ach, aIdx) => (
                <li key={aIdx} style={{ marginBottom: '2px', textAlign: 'left' }}>
                  {ach}
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
};
