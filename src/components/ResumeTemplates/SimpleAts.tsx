import React from 'react';
import type { GeneratedResume } from '../../types';

interface TemplateProps {
  resume: GeneratedResume;
}

export const SimpleAts: React.FC<TemplateProps> = ({ resume }) => {
  const { content } = resume;

  return (
    <div className="bg-white text-black p-8 sm:p-12 shadow-md max-w-[210mm] mx-auto min-h-[297mm] font-sans text-[12px] leading-normal border border-slate-300 print:shadow-none print:border-none print:p-4">
      {/* Name and Contact Information */}
      <div className="text-center pb-3 mb-4 border-b border-black">
        <h1 className="text-2xl font-bold uppercase tracking-wide">
          {content.fullName}
        </h1>
        <div className="text-xs mt-1 space-x-2">
          <span>{content.email}</span>
          {content.phone && <span>| {content.phone}</span>}
          {content.location && <span>| {content.location}</span>}
          {content.links?.linkedin && <span>| {content.links.linkedin.replace(/^https?:\/\//, '')}</span>}
        </div>
      </div>

      <div className="space-y-4">
        {/* Summary */}
        {content.professionalSummary && (
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-0.5 mb-1.5">
              PROFESSIONAL SUMMARY
            </h2>
            <p className="text-left leading-snug">
              {content.professionalSummary}
            </p>
          </div>
        )}

        {/* Skills */}
        {content.skillsByCategory && content.skillsByCategory.length > 0 && (
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-0.5 mb-1.5">
              SKILLS & COMPETENCIES
            </h2>
            <div className="space-y-1">
              {content.skillsByCategory.map((cat, idx) => (
                <div key={idx}>
                  <span className="font-bold">{cat.category}: </span>
                  <span>{cat.skills.join(', ')}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Experience */}
        {content.workExperience && content.workExperience.length > 0 && (
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-0.5 mb-2">
              PROFESSIONAL EXPERIENCE
            </h2>
            <div className="space-y-3">
              {content.workExperience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between font-bold">
                    <span>{exp.title}</span>
                    <span>{exp.startDate} – {(!exp.endDate || exp.endDate.toLowerCase() === 'present' || exp.current) ? '2024-08' : exp.endDate}</span>
                  </div>
                  <div className="flex justify-between italic mb-1 text-[11.5px]">
                    <span>{exp.company}</span>
                    <span>{exp.location}</span>
                  </div>
                  <ul className="list-disc list-outside ml-5 space-y-0.5">
                    {exp.bullets.map((b, bIdx) => (
                      <li key={bIdx}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {content.education && content.education.length > 0 && (
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-0.5 mb-1.5">
              EDUCATION
            </h2>
            <div className="space-y-2">
              {content.education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between font-bold">
                    <span>{edu.degree} in {edu.fieldOfStudy}</span>
                    <span>{edu.startDate} – {edu.endDate}</span>
                  </div>
                  <div className="italic text-[11.5px]">{edu.institution}</div>
                  {edu.details && (
                    <ul className="list-disc list-outside ml-5 mt-0.5 space-y-0.5 text-[11.5px]">
                      {edu.details.map((d, dIdx) => (
                        <li key={dIdx}>{d}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certifications */}
        {content.certifications && content.certifications.length > 0 && (
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-0.5 mb-1.5">
              CERTIFICATIONS
            </h2>
            <ul className="list-disc list-outside ml-5 space-y-0.5">
              {content.certifications.map((cert) => (
                <li key={cert.id}>
                  <span className="font-semibold">{cert.name}</span> — {cert.issuer} ({cert.date})
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Key Achievements */}
        {content.achievements && content.achievements.length > 0 && (
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-0.5 mb-1.5">
              KEY ACHIEVEMENTS
            </h2>
            <ul className="list-disc list-outside ml-5 space-y-0.5">
              {content.achievements.map((ach, aIdx) => (
                <li key={aIdx}>{ach}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Languages */}
        {content.languages && content.languages.length > 0 && (
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-0.5 mb-1">
              LANGUAGES
            </h2>
            <p>
              {content.languages.map(l => `${l.language} (${l.proficiency})`).join('; ')}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
