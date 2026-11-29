import React from 'react';
import type { GeneratedResume } from '../../types';

interface TemplateProps {
  resume: GeneratedResume;
}

export const ExperiencedPro: React.FC<TemplateProps> = ({ resume }) => {
  const { content } = resume;

  return (
    <div className="bg-white text-slate-800 p-8 sm:p-11 shadow-lg max-w-[210mm] mx-auto min-h-[297mm] font-sans text-[12.5px] leading-relaxed border border-slate-200 print:shadow-none print:border-none print:p-6">
      {/* Header */}
      <header className="border-b-4 border-slate-900 pb-4 mb-5 flex flex-col sm:flex-row sm:justify-between sm:items-end gap-3">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight uppercase">
            {content.fullName}
          </h1>
          <p className="text-base font-bold text-slate-700 tracking-wide mt-0.5">
            {resume.jobTitle}
          </p>
        </div>

        <div className="text-right text-xs text-slate-600 space-y-0.5 sm:shrink-0">
          <div>{content.email}</div>
          {content.phone && <div>{content.phone}</div>}
          {content.location && <div>{content.location}</div>}
          {content.links?.linkedin && (
            <div className="text-blue-700 font-medium">
              {content.links.linkedin.replace(/^https?:\/\//, '')}
            </div>
          )}
        </div>
      </header>

      <div className="space-y-4.5">
        {/* Executive Summary */}
        {content.professionalSummary && (
          <section>
            <div className="bg-slate-100/80 px-4 py-3 rounded border-l-4 border-slate-800 text-slate-800 leading-normal text-left">
              <span className="font-bold block text-xs uppercase tracking-wider text-slate-900 mb-1">
                Executive Career Profile
              </span>
              {content.professionalSummary}
            </div>
          </section>
        )}

        {/* Core Expertise Grid */}
        {content.skillsByCategory && content.skillsByCategory.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b-2 border-slate-300 pb-1 mb-2">
              Areas of Expertise & Technical Tooling
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
              {content.skillsByCategory.map((cat, idx) => (
                <div key={idx} className="bg-slate-50 p-2 rounded border border-slate-200">
                  <span className="font-bold text-slate-900 block border-b border-slate-200 pb-0.5 mb-1 text-[11px] uppercase">
                    {cat.category}
                  </span>
                  <p className="text-slate-700 leading-snug">
                    {cat.skills.join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Professional Experience */}
        {content.workExperience && content.workExperience.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b-2 border-slate-300 pb-1 mb-3">
              Professional Work History & Key Milestones
            </h2>
            <div className="space-y-4">
              {content.workExperience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline flex-wrap">
                    <span className="font-bold text-slate-900 text-sm">
                      {exp.title}
                    </span>
                    <span className="text-xs font-semibold text-slate-600">
                      {exp.startDate} – {(!exp.endDate || exp.endDate.toLowerCase() === 'present' || exp.current) ? '2024-08' : exp.endDate}
                    </span>
                  </div>
                  <div className="text-xs font-bold text-slate-700 mb-1">
                    {exp.company} <span className="font-normal text-slate-500">• {exp.location}</span>
                  </div>
                  <ul className="list-disc list-outside ml-4 space-y-1 text-slate-700 text-xs">
                    {exp.bullets.map((b, bIdx) => (
                      <li key={bIdx}>{b}</li>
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
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b-2 border-slate-300 pb-1 mb-2">
              Education & Academic Credentials
            </h2>
            <div className="space-y-2">
              {content.education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between items-baseline flex-wrap">
                    <span className="font-bold text-slate-900 text-sm">
                      {edu.degree} in {edu.fieldOfStudy}
                    </span>
                    <span className="text-xs font-semibold text-slate-600">
                      {edu.startDate} – {edu.endDate}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-slate-700">
                    {edu.institution}
                  </div>
                  {edu.details && (
                    <ul className="list-disc list-outside ml-4 mt-1 text-xs text-slate-600 space-y-0.5">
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

        {/* Certifications & Distinctions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {content.certifications && content.certifications.length > 0 && (
            <section>
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b-2 border-slate-300 pb-1 mb-2">
                Certifications
              </h2>
              <ul className="space-y-1 text-xs text-slate-700">
                {content.certifications.map((c) => (
                  <li key={c.id}>
                    <span className="font-semibold">{c.name}</span> — {c.issuer} ({c.date})
                  </li>
                ))}
              </ul>
            </section>
          )}

          {content.achievements && content.achievements.length > 0 && (
            <section>
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b-2 border-slate-300 pb-1 mb-2">
                Awards & Honors
              </h2>
              <ul className="space-y-1 text-xs text-slate-700">
                {content.achievements.map((a, idx) => (
                  <li key={idx}>• {a}</li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
