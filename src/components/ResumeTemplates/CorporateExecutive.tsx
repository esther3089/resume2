import React from 'react';
import type { GeneratedResume } from '../../types';

interface TemplateProps {
  resume: GeneratedResume;
}

export const CorporateExecutive: React.FC<TemplateProps> = ({ resume }) => {
  const { content } = resume;

  return (
    <div className="bg-white text-slate-900 p-8 sm:p-12 shadow-lg max-w-[210mm] mx-auto min-h-[297mm] font-serif text-[13px] leading-relaxed border border-slate-200 print:shadow-none print:border-none print:p-6">
      {/* Header */}
      <header className="text-center pb-5 mb-5 border-b-2 border-slate-900">
        <h1 className="text-3xl font-bold tracking-widest uppercase text-slate-950 font-serif">
          {content.fullName}
        </h1>
        <p className="text-slate-700 font-sans font-semibold text-sm tracking-widest uppercase mt-1">
          {resume.jobTitle}
        </p>

        {/* Contact info row */}
        <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-1 text-xs font-sans text-slate-600 mt-3">
          <span>{content.email}</span>
          {content.phone && <span>• {content.phone}</span>}
          {content.location && <span>• {content.location}</span>}
          {content.links?.linkedin && <span>• {content.links.linkedin.replace(/^https?:\/\//, '')}</span>}
        </div>
      </header>

      {/* Sections */}
      <div className="space-y-6">
        {/* Executive Summary */}
        {content.professionalSummary && (
          <section>
            <h2 className="text-xs font-sans font-bold uppercase tracking-widest text-slate-950 border-b border-slate-400 pb-1 mb-2">
              Executive Profile
            </h2>
            <p className="text-slate-800 text-left leading-relaxed">
              {content.professionalSummary}
            </p>
          </section>
        )}

        {/* Core Competencies */}
        {content.skillsByCategory && content.skillsByCategory.length > 0 && (
          <section>
            <h2 className="text-xs font-sans font-bold uppercase tracking-widest text-slate-950 border-b border-slate-400 pb-1 mb-2">
              Core Competencies & Strategic Strengths
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-xs font-sans">
              {content.skillsByCategory.flatMap(cat => cat.skills).map((skill, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-slate-800 rounded-full shrink-0"></span>
                  <span className="text-slate-800 font-medium">{skill}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Professional Experience */}
        {content.workExperience && content.workExperience.length > 0 && (
          <section>
            <h2 className="text-xs font-sans font-bold uppercase tracking-widest text-slate-950 border-b border-slate-400 pb-1 mb-3">
              Professional Experience
            </h2>
            <div className="space-y-5">
              {content.workExperience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline">
                    <span className="font-bold text-slate-950 text-sm">
                      {exp.title}
                    </span>
                    <span className="font-sans text-xs text-slate-600">
                      {exp.startDate} – {(!exp.endDate || exp.endDate.toLowerCase() === 'present' || exp.current) ? '2024-08' : exp.endDate}
                    </span>
                  </div>
                  <div className="flex justify-between items-baseline font-sans text-xs font-medium text-slate-700 italic mb-1.5">
                    <span>{exp.company}</span>
                    <span>{exp.location}</span>
                  </div>
                  <ul className="list-disc list-outside ml-4 space-y-1 text-slate-800 text-xs">
                    {exp.bullets.map((bullet, bIdx) => (
                      <li key={bIdx}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education (Lagos State University 2015-2019) */}
        {content.education && content.education.length > 0 && (
          <section>
            <h2 className="text-xs font-sans font-bold uppercase tracking-widest text-slate-950 border-b border-slate-400 pb-1 mb-2">
              Education
            </h2>
            <div className="space-y-3">
              {content.education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between items-baseline">
                    <span className="font-bold text-slate-950 text-sm">
                      {edu.degree} in {edu.fieldOfStudy}
                    </span>
                    <span className="font-sans text-xs text-slate-600">
                      {edu.startDate} – {edu.endDate}
                    </span>
                  </div>
                  <div className="font-sans text-xs text-slate-700 font-medium italic">
                    {edu.institution}
                  </div>
                  {edu.details && (
                    <ul className="list-disc list-outside ml-4 mt-1 text-xs text-slate-700 space-y-0.5">
                      {edu.details.map((d, dIdx) => (
                        <li key={dIdx}>{d}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Certifications */}
        {content.certifications && content.certifications.length > 0 && (
          <section>
            <h2 className="text-xs font-sans font-bold uppercase tracking-widest text-slate-950 border-b border-slate-400 pb-1 mb-2">
              Certifications & Leadership Credentials
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-sans">
              {content.certifications.map((cert) => (
                <div key={cert.id} className="text-slate-800">
                  <span className="font-semibold">{cert.name}</span> — {cert.issuer} ({cert.date})
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Honors & Achievements */}
        {content.achievements && content.achievements.length > 0 && (
          <section>
            <h2 className="text-xs font-sans font-bold uppercase tracking-widest text-slate-950 border-b border-slate-400 pb-1 mb-2">
              Honors & Commendations
            </h2>
            <ul className="list-disc list-outside ml-4 space-y-1 text-slate-800 text-xs font-sans">
              {content.achievements.map((ach, aIdx) => (
                <li key={aIdx}>{ach}</li>
              ))}
            </ul>
          </section>
        )}

        {/* Languages */}
        {content.languages && content.languages.length > 0 && (
          <section>
            <h2 className="text-xs font-sans font-bold uppercase tracking-widest text-slate-950 border-b border-slate-400 pb-1 mb-1.5">
              Languages
            </h2>
            <p className="text-xs font-sans text-slate-700">
              {content.languages.map(l => `${l.language} (${l.proficiency})`).join('  •  ')}
            </p>
          </section>
        )}
      </div>
    </div>
  );
};
