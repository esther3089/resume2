import React from 'react';
import type { GeneratedResume } from '../../types';
import { GraduationCap, Mail, Phone, MapPin } from 'lucide-react';

interface TemplateProps {
  resume: GeneratedResume;
}

export const GraduateEntry: React.FC<TemplateProps> = ({ resume }) => {
  const { content } = resume;

  return (
    <div className="bg-white text-slate-800 p-8 sm:p-10 shadow-lg max-w-[210mm] mx-auto min-h-[297mm] font-sans text-[13px] leading-relaxed border border-slate-200 print:shadow-none print:border-none print:p-6">
      {/* Header with Navy banner look */}
      <header className="bg-slate-900 text-white -mx-8 -mt-8 sm:-mx-10 sm:-mt-10 p-6 sm:p-8 mb-6 print:m-0 print:bg-white print:text-black print:p-0 print:border-b-2 print:border-slate-800">
        <h1 className="text-3xl font-bold tracking-tight uppercase">
          {content.fullName}
        </h1>
        <p className="text-sky-400 font-medium text-base mt-0.5 print:text-slate-700">
          {resume.jobTitle}
        </p>

        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-300 mt-3 print:text-slate-600">
          <span className="flex items-center gap-1">
            <Mail className="w-3.5 h-3.5 text-sky-400 print:hidden" />
            {content.email}
          </span>
          {content.phone && (
            <span className="flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-sky-400 print:hidden" />
              {content.phone}
            </span>
          )}
          {content.location && (
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-sky-400 print:hidden" />
              {content.location}
            </span>
          )}
          {content.links?.linkedin && (
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5 fill-current text-sky-400 print:hidden" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
              {content.links.linkedin.replace(/^https?:\/\//, '')}
            </span>
          )}
        </div>
      </header>

      <div className="space-y-5">
        {/* Profile Objective / Summary */}
        {content.professionalSummary && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-l-4 border-sky-600 pl-2 mb-2">
              Career Profile
            </h2>
            <p className="text-slate-700 text-left leading-relaxed">
              {content.professionalSummary}
            </p>
          </section>
        )}

        {/* Education (Placed prominently for Graduate/Entry profile) */}
        {content.education && content.education.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-l-4 border-sky-600 pl-2 mb-2 flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-sky-700" />
              Education & Academic Qualifications
            </h2>
            <div className="space-y-3 bg-sky-50/50 p-3.5 rounded-lg border border-sky-100 print:bg-transparent print:border-none print:p-0">
              {content.education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between items-baseline flex-wrap">
                    <span className="font-bold text-slate-900 text-sm">
                      {edu.degree} in {edu.fieldOfStudy}
                    </span>
                    <span className="text-xs font-semibold text-sky-800">
                      {edu.startDate} – {edu.endDate}
                    </span>
                  </div>
                  <div className="font-semibold text-slate-800 text-xs">
                    {edu.institution}
                  </div>
                  {edu.details && (
                    <ul className="list-disc list-outside ml-4 mt-1.5 text-xs text-slate-700 space-y-1">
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

        {/* Core Competencies */}
        {content.skillsByCategory && content.skillsByCategory.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-l-4 border-sky-600 pl-2 mb-2">
              Key Competencies & Technical Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {content.skillsByCategory.map((cat, idx) => (
                <div key={idx} className="bg-slate-50 p-2.5 rounded border border-slate-100 print:bg-transparent print:border-none print:p-0">
                  <div className="font-bold text-slate-900 mb-1">{cat.category}</div>
                  <div className="text-slate-700">{cat.skills.join(', ')}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Professional Experience */}
        {content.workExperience && content.workExperience.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-l-4 border-sky-600 pl-2 mb-2">
              Work & Practical Experience
            </h2>
            <div className="space-y-4">
              {content.workExperience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline flex-wrap">
                    <span className="font-bold text-slate-900 text-sm">
                      {exp.title}
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      {exp.startDate} – {(!exp.endDate || exp.endDate.toLowerCase() === 'present' || exp.current) ? '2024-08' : exp.endDate}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-sky-800 mb-1">
                    {exp.company} {exp.location && `• ${exp.location}`}
                  </div>
                  <ul className="list-disc list-outside ml-4 space-y-1 text-slate-700 text-xs">
                    {exp.bullets.map((bullet, bIdx) => (
                      <li key={bIdx}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Certifications & Training */}
        {content.certifications && content.certifications.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-l-4 border-sky-600 pl-2 mb-2">
              Professional Certifications
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {content.certifications.map((cert) => (
                <div key={cert.id} className="text-slate-800">
                  <span className="font-semibold">{cert.name}</span> — {cert.issuer} ({cert.date})
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Awards & Extra-Curricular / Languages */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {content.achievements && content.achievements.length > 0 && (
            <section>
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-l-4 border-sky-600 pl-2 mb-2">
                Achievements & Awards
              </h2>
              <ul className="list-disc list-outside ml-4 space-y-1 text-slate-700 text-xs">
                {content.achievements.map((ach, aIdx) => (
                  <li key={aIdx}>{ach}</li>
                ))}
              </ul>
            </section>
          )}

          {content.languages && content.languages.length > 0 && (
            <section>
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-l-4 border-sky-600 pl-2 mb-2">
                Languages
              </h2>
              <p className="text-xs text-slate-700">
                {content.languages.map(l => `${l.language} (${l.proficiency})`).join('  •  ')}
              </p>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
