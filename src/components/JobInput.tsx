import React, { useState } from 'react';
import type { UserProfile, AppSettings, ResumeTemplateId, GeneratedResume } from '../types';
import { generateTailoredResume } from '../services/aiEngine';
import { db } from '../db/db';
import {
  Sparkles,
  Building,
  Briefcase,
  FileText,
  CheckCircle2,
  AlertTriangle,
  Layers,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';

interface Props {
  profile: UserProfile;
  settings: AppSettings;
  onGenerationComplete: (resume: GeneratedResume) => void;
}

export const JobInput: React.FC<Props> = ({ profile, settings, onGenerationComplete }) => {
  const [jobTitle, setJobTitle] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState<ResumeTemplateId>('modern-pro');

  // Optional targeted sub-fields
  const [showAdvancedFields, setShowAdvancedFields] = useState(false);
  const [responsibilities, setResponsibilities] = useState('');
  const [requirements, setRequirements] = useState('');

  // Generation status states
  const [isGenerating, setIsGenerating] = useState(false);
  const [loadingStep, setLoadingStep] = useState('');
  const [warningMessage, setWarningMessage] = useState<string | null>(null);

  const templates: { id: ResumeTemplateId; name: string; desc: string; tag: string }[] = [
    {
      id: 'modern-pro',
      name: 'Modern Professional',
      desc: 'Navy accents, crisp typography, clean ATS headers. Perfect for tech & modern corporate roles.',
      tag: 'Recommended'
    },
    {
      id: 'corporate-exec',
      name: 'Corporate Executive',
      desc: 'Refined serif typography, formal layout, commanding executive profile.',
      tag: 'Leadership'
    },
    {
      id: 'simple-ats',
      name: 'Simple ATS-Friendly',
      desc: 'Strict single-column text layout for 100% compliance with legacy ATS scanners.',
      tag: 'Maximum Pass Rate'
    },
    {
      id: 'entry-level',
      name: 'Graduate / Entry-Level',
      desc: 'Highlights Lagos State University education, academic distinctions, and core competencies.',
      tag: 'Academic Focus'
    },
    {
      id: 'experienced-pro',
      name: 'Experienced Professional',
      desc: 'High-density timeline, quantified achievements, and structured technical domains.',
      tag: 'Chronological'
    }
  ];

  const handleGenerate = async () => {
    if (!jobDescription.trim()) {
      alert('Please paste the job description or advertisement before generating.');
      return;
    }

    setIsGenerating(true);
    setWarningMessage(null);

    // Multi-stage progress indicators
    setLoadingStep('Reading and analyzing job description & requirements...');
    await new Promise((r) => setTimeout(r, 600));

    setLoadingStep('Matching job keywords against Esther Ariwayo Oluwatobi verified profile...');
    await new Promise((r) => setTimeout(r, 600));

    setLoadingStep('Enforcing LASU academic credentials (2015–2019) & Anti-Hallucination rules...');
    await new Promise((r) => setTimeout(r, 500));

    setLoadingStep('Optimizing ATS hierarchy & drafting tailored executive summary...');

    try {
      // Assemble full job description text if sub-fields were provided
      let fullJobText = jobDescription;
      if (responsibilities.trim()) {
        fullJobText += `\n\nSpecific Responsibilities:\n${responsibilities}`;
      }
      if (requirements.trim()) {
        fullJobText += `\n\nSpecific Requirements & Qualifications:\n${requirements}`;
      }

      // Determine job position title: if not entered by user, extract smartly from job description
      let effectiveJobTitle = jobTitle.trim();
      if (!effectiveJobTitle) {
        const firstLine = jobDescription.trim().split('\n')[0].replace(/^(job title|role|position|seeking a|seeking an|hiring a|hiring an|we are looking for a|we are looking for an):?\s*/i, '').trim();
        effectiveJobTitle = firstLine.length > 2 && firstLine.length < 50 ? firstLine : 'Professional Specialist';
      }

      let effectiveCompany = companyName.trim();
      if (!effectiveCompany) {
        effectiveCompany = 'Hiring Organization';
      }

      const result = await generateTailoredResume({
        jobTitle: effectiveJobTitle,
        companyName: effectiveCompany,
        jobDescription: fullJobText,
        templateId: selectedTemplate,
        userProfile: profile,
        settings
      });

      // Automatically persist to IndexedDB
      await db.resumes.put(result.resume);

      if (result.missingSkillsWarning || result.courseOfStudyWarning) {
        setWarningMessage(result.missingSkillsWarning || result.courseOfStudyWarning || null);
      }

      onGenerationComplete(result.resume);
    } catch (err: any) {
      console.error('Generation failed:', err);
      alert(`Generation failed: ${err.message || 'Unknown error'}`);
    } finally {
      setIsGenerating(false);
      setLoadingStep('');
    }
  };

  // Sample quick load for testing
  const loadSampleJob = () => {
    setJobTitle('Operations & Project Lead');
    setCompanyName('Amazon / AWS');
    setJobDescription(`Amazon is seeking an experienced, analytical Operations & Project Lead to manage cross-functional initiatives and drive operational excellence.

Responsibilities:
• Coordinate end-to-end operational workflows, project milestones, and business deliverables.
• Liaise with executive stakeholders, technical teams, and external partners to maintain quality standards.
• Analyze operational KPIs, performance metrics, and workflow bottlenecks to implement process optimizations.
• Implement project documentation standards and reporting frameworks across agile teams.

Requirements & Qualifications:
• Bachelor's degree from an accredited university.
• Proven track record in project management, operational analysis, and stakeholder communication.
• Strong proficiency in data analysis, reporting dashboards, and process optimization.
• Exceptional leadership, organizational, and problem-solving skills.`);
  };

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 sm:px-6 space-y-8">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Sparkles className="w-7 h-7 text-sky-500" />
            Generate New Resume
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Paste any job description to automatically generate an ATS-optimized resume tailored to this role using your verified information.
          </p>
        </div>

        <button
          type="button"
          onClick={loadSampleJob}
          className="text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 border border-blue-200 px-3.5 py-2 rounded-lg self-start sm:self-center transition-colors"
        >
          Load Sample Job Description
        </button>
      </div>

      {/* Permanent Information Reminder Card */}
      <div className="bg-slate-900 text-white rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-slate-800 text-xs">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/30">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <span className="font-bold text-slate-200 block">
              Permanent Identity Anchored:
            </span>
            <span className="text-slate-400">
              Esther Ariwayo Oluwatobi • estherariwayo5@gmail.com • Lagos State University (2015–2019)
            </span>
          </div>
        </div>
        <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full text-[11px] font-medium shrink-0 self-start sm:self-center">
          Academic Rule Active: Zero Invention
        </span>
      </div>

      {/* Main Job Input Form */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 space-y-6">
        {/* Job Title and Company */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-slate-800 block mb-1">
              Job Title <span className="text-slate-400 font-normal">(Position you are targeting)</span>
            </label>
            <div className="relative">
              <Briefcase className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
              <input
                type="text"
                placeholder="e.g. Operations Manager, Senior Project Analyst, Business Coordinator"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                className="w-full text-sm border border-slate-300 rounded-lg pl-9 pr-3 py-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-800 block mb-1">
              Company / Hiring Organization <span className="text-slate-400 font-normal">(Optional)</span>
            </label>
            <div className="relative">
              <Building className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
              <input
                type="text"
                placeholder="e.g. Google, Access Bank, MTN, Deloitte"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full text-sm border border-slate-300 rounded-lg pl-9 pr-3 py-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Full Job Description Paste Area */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-blue-600" />
              Complete Job Description / Advertisement <span className="text-red-500">*</span>
            </label>
            <span className="text-[11px] text-slate-400">
              Paste directly from LinkedIn, Indeed, Glassdoor, or company career page
            </span>
          </div>
          <textarea
            rows={9}
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the entire job posting here, including job overview, responsibilities, required qualifications, key competencies, and preferred skills..."
            className="w-full text-xs font-sans border border-slate-300 rounded-xl p-4 focus:ring-2 focus:ring-blue-500 focus:outline-none leading-relaxed"
          />
        </div>

        {/* Advanced Optional Sub-Fields Toggle */}
        <div>
          <button
            type="button"
            onClick={() => setShowAdvancedFields(!showAdvancedFields)}
            className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1"
          >
            <ChevronRight className={`w-3.5 h-3.5 transition-transform ${showAdvancedFields ? 'rotate-90' : ''}`} />
            {showAdvancedFields ? 'Hide Separate Requirements Fields' : 'Separate Specific Responsibilities or Requirements (Optional)'}
          </button>

          {showAdvancedFields && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3 pt-3 border-t border-slate-100">
              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">
                  Specific Responsibilities (Optional)
                </label>
                <textarea
                  rows={4}
                  value={responsibilities}
                  onChange={(e) => setResponsibilities(e.target.value)}
                  placeholder="Paste specific daily responsibilities..."
                  className="w-full text-xs border border-slate-300 rounded-lg p-2.5"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">
                  Specific Requirements & Skills (Optional)
                </label>
                <textarea
                  rows={4}
                  value={requirements}
                  onChange={(e) => setRequirements(e.target.value)}
                  placeholder="Paste required certifications, degrees, years of experience, or tooling..."
                  className="w-full text-xs border border-slate-300 rounded-lg p-2.5"
                />
              </div>
            </div>
          )}
        </div>

        {/* Template Selection */}
        <div>
          <label className="text-xs font-bold text-slate-800 block mb-2 flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-blue-600" />
            Select Resume Template Style
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {templates.map((tpl) => (
              <div
                key={tpl.id}
                onClick={() => setSelectedTemplate(tpl.id)}
                className={`p-3.5 rounded-xl border cursor-pointer transition-all flex flex-col justify-between ${
                  selectedTemplate === tpl.id
                    ? 'border-blue-600 bg-blue-50/60 ring-2 ring-blue-500/20 shadow-sm'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold text-blue-700 bg-blue-100/70 px-2 py-0.5 rounded-full">
                      {tpl.tag}
                    </span>
                    {selectedTemplate === tpl.id && (
                      <CheckCircle2 className="w-4 h-4 text-blue-600" />
                    )}
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 mt-1">
                    {tpl.name}
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                    {tpl.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Prominent Action Button */}
        <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-slate-500 text-center sm:text-left">
            <span>Powered by secure AI engine • Preserves Esther Ariwayo Oluwatobi & LASU permanent info</span>
          </div>

          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-gradient-to-r from-blue-700 via-blue-600 to-sky-600 hover:from-blue-800 hover:to-sky-700 text-white font-extrabold text-sm px-8 py-4 rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/35 transition-all transform hover:-translate-y-0.5 disabled:opacity-50 disabled:pointer-events-none"
          >
            <Sparkles className="w-5 h-5 text-sky-200" />
            <span>GENERATE MY PROFESSIONAL RESUME</span>
          </button>
        </div>
      </div>

      {/* Loading Screen Overlay / Progress Modal */}
      {isGenerating && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-8 shadow-2xl text-center space-y-5 animate-in zoom-in-95">
            <div className="w-16 h-16 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center mx-auto text-blue-600 shadow-inner">
              <Sparkles className="w-8 h-8 animate-spin" />
            </div>

            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Generating Your Tailored Resume
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Synthesizing verified credentials for {jobTitle || 'the target job'}...
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl p-3 border border-slate-200">
              <span className="text-xs font-semibold text-blue-800 animate-pulse block">
                {loadingStep}
              </span>
            </div>

            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div className="bg-blue-600 h-full w-3/4 animate-pulse rounded-full"></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
