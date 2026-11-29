import React from 'react';
import type { GeneratedResume, ResumeTemplateId } from '../../types';
import { ModernProfessional } from './ModernProfessional';
import { CorporateExecutive } from './CorporateExecutive';
import { SimpleAts } from './SimpleAts';
import { GraduateEntry } from './GraduateEntry';
import { ExperiencedPro } from './ExperiencedPro';

interface Props {
  resume: GeneratedResume;
  templateOverride?: ResumeTemplateId;
}

export const TemplateRenderer: React.FC<Props> = ({ resume, templateOverride }) => {
  const activeTemplate = templateOverride || resume.templateId || 'modern-pro';

  return (
    <div className="w-full bg-slate-200/50 p-2 sm:p-6 flex justify-center">
      <div id="resume-preview-document" className="resume-print-target w-full max-w-[210mm] shadow-lg bg-white">
        {activeTemplate === 'modern-pro' && <ModernProfessional resume={resume} />}
        {activeTemplate === 'corporate-exec' && <CorporateExecutive resume={resume} />}
        {activeTemplate === 'simple-ats' && <SimpleAts resume={resume} />}
        {activeTemplate === 'entry-level' && <GraduateEntry resume={resume} />}
        {activeTemplate === 'experienced-pro' && <ExperiencedPro resume={resume} />}
      </div>
    </div>
  );
};
