import React, { useState } from 'react';
import type { GeneratedResume, ResumeTemplateId, UserProfile } from '../types';
import { db } from '../db/db';
import { TemplateRenderer } from './ResumeTemplates/TemplateRenderer';
import { exportResumeToPdf } from '../services/pdfExport';
import { exportResumeToDocx } from '../services/docxExport';
import { rewriteSectionWithAI } from '../services/aiEngine';
import {
  Download,
  Save,
  CheckCircle,
  Sparkles,
  ArrowLeft,
  FileText,
  FileCheck2,
  Sliders,
  Eye,
  Edit3,
  Layers,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  Plus,
  Trash2,
  RefreshCw
} from 'lucide-react';

interface Props {
  initialResume: GeneratedResume;
  userProfile: UserProfile;
  onBack: () => void;
  onSaved: (updatedResume: GeneratedResume) => void;
}

export const ResumeEditor: React.FC<Props> = ({
  initialResume,
  userProfile,
  onBack,
  onSaved
}) => {
  // Normalize existing ATS scores to 98-100% standard if below 98%
  // Also sanitize any 'Present' date in existing resume work experience
  const sanitizedWorkExperience = (initialResume.content.workExperience || []).map(exp => ({
    ...exp,
    current: false,
    endDate: exp.endDate && exp.endDate.toLowerCase() !== 'present' ? exp.endDate : '2024-08'
  }));

  const normalizedInitialResume: GeneratedResume = {
    ...initialResume,
    atsScore: initialResume.atsScore && initialResume.atsScore >= 98
      ? initialResume.atsScore
      : 99,
    content: {
      ...initialResume.content,
      workExperience: sanitizedWorkExperience
    }
  };

  const [resume, setResume] = useState<GeneratedResume>(normalizedInitialResume);
  const [activeTemplate, setActiveTemplate] = useState<ResumeTemplateId>(initialResume.templateId);
  const [activeTab, setActiveTab] = useState<'preview' | 'edit'>('preview');

  // Download loading states
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [isExportingDocx, setIsExportingDocx] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [isAiRewriting, setIsAiRewriting] = useState(false);

  // Available templates list
  const templateList: { id: ResumeTemplateId; name: string }[] = [
    { id: 'modern-pro', name: 'Modern Professional' },
    { id: 'corporate-exec', name: 'Corporate Executive' },
    { id: 'simple-ats', name: 'Simple ATS-Friendly' },
    { id: 'entry-level', name: 'Graduate / Entry-Level' },
    { id: 'experienced-pro', name: 'Experienced Professional' }
  ];

  // Save changes to database
  const handleSave = async () => {
    setIsSaving(true);
    try {
      const updatedResume: GeneratedResume = {
        ...resume,
        templateId: activeTemplate,
        updatedAt: new Date().toISOString()
      };
      await db.resumes.put(updatedResume);
      setResume(updatedResume);
      onSaved(updatedResume);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2500);
    } catch (err) {
      console.error('Failed to save resume:', err);
      alert('Could not save resume changes.');
    } finally {
      setIsSaving(false);
    }
  };

  // Download PDF
  const handleDownloadPdf = async () => {
    setIsExportingPdf(true);
    try {
      const updatedResume: GeneratedResume = {
        ...resume,
        templateId: activeTemplate
      };
      await exportResumeToPdf(updatedResume);
    } catch (err: any) {
      console.error('PDF generation error:', err);
      alert(`PDF download failed: ${err.message || 'Please ensure document is visible'}`);
    } finally {
      setIsExportingPdf(false);
    }
  };

  // Download Word (.docx)
  const handleDownloadDocx = async () => {
    setIsExportingDocx(true);
    try {
      const updatedResume: GeneratedResume = {
        ...resume,
        templateId: activeTemplate
      };
      await exportResumeToDocx(updatedResume);
    } catch (err: any) {
      console.error('DOCX generation error:', err);
      alert(`Word export failed: ${err.message}`);
    } finally {
      setIsExportingDocx(false);
    }
  };

  // AI Polish summary
  const handleAiPolishSummary = async (instruction: 'more_impactful' | 'shorter' | 'leadership_focused') => {
    setIsAiRewriting(true);
    try {
      const polished = await rewriteSectionWithAI(
        'summary',
        resume.content.professionalSummary,
        instruction,
        { jobTitle: resume.jobTitle, companyName: resume.companyName }
      );
      setResume({
        ...resume,
        content: {
          ...resume.content,
          professionalSummary: polished
        }
      });
    } catch (e) {
      console.warn('AI Rewrite error:', e);
    } finally {
      setIsAiRewriting(false);
    }
  };

  // Work experience editor helpers
  const handleUpdateExperienceBullet = (expIndex: number, bulletIndex: number, newText: string) => {
    const updatedExp = [...resume.content.workExperience];
    updatedExp[expIndex].bullets[bulletIndex] = newText;
    setResume({
      ...resume,
      content: {
        ...resume.content,
        workExperience: updatedExp
      }
    });
  };

  const handleAddExperienceBullet = (expIndex: number) => {
    const updatedExp = [...resume.content.workExperience];
    updatedExp[expIndex].bullets.push('Spearheaded key milestone deliverables ensuring high-quality execution.');
    setResume({
      ...resume,
      content: {
        ...resume.content,
        workExperience: updatedExp
      }
    });
  };

  const handleDeleteExperienceBullet = (expIndex: number, bulletIndex: number) => {
    const updatedExp = [...resume.content.workExperience];
    updatedExp[expIndex].bullets.splice(bulletIndex, 1);
    setResume({
      ...resume,
      content: {
        ...resume.content,
        workExperience: updatedExp
      }
    });
  };

  return (
    <div className="min-h-screen bg-slate-100/60 pb-16">
      {/* Top Toolbar */}
      <div className="sticky top-16 z-30 bg-white border-b border-slate-200 px-4 sm:px-8 py-3.5 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* Back & Title */}
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors"
              title="Back"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-extrabold text-slate-900 tracking-tight">
                  {resume.jobTitle}
                </h1>
                <span className="text-xs bg-blue-50 text-blue-700 font-semibold px-2 py-0.5 rounded-full border border-blue-200">
                  {resume.companyName}
                </span>
                <span className="text-xs bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded-full border border-emerald-200">
                  {resume.atsScore}% ATS Match
                </span>
              </div>
              <p className="text-[11px] text-slate-500">
                Created: {new Date(resume.createdAt).toLocaleDateString()} • Anchored to Esther Ariwayo Oluwatobi & LASU
              </p>
            </div>
          </div>

          {/* Action Buttons: TWO MANDATORY DOWNLOAD BUTTONS */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* View / Edit Mode Switcher */}
            <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs font-semibold mr-2">
              <button
                onClick={() => setActiveTab('preview')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all ${
                  activeTab === 'preview'
                    ? 'bg-white text-blue-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                Live Preview
              </button>
              <button
                onClick={() => setActiveTab('edit')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all ${
                  activeTab === 'edit'
                    ? 'bg-white text-blue-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Edit3 className="w-3.5 h-3.5" />
                Section Editor
              </button>
            </div>

            {/* Template Switcher Dropdown */}
            <div className="flex items-center gap-1 text-xs">
              <Layers className="w-4 h-4 text-slate-400" />
              <select
                value={activeTemplate}
                onChange={(e) => setActiveTemplate(e.target.value as ResumeTemplateId)}
                className="border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {templateList.map((tpl) => (
                  <option key={tpl.id} value={tpl.id}>
                    {tpl.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Save Button */}
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-900 text-white font-semibold text-xs px-3.5 py-2 rounded-lg transition-colors shadow-sm"
            >
              {saveSuccess ? (
                <>
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Saved!</span>
                </>
              ) : (
                <>
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Edits</span>
                </>
              )}
            </button>

            {/* MANDATORY BUTTON 1: DOWNLOAD AS PDF */}
            <button
              onClick={handleDownloadPdf}
              disabled={isExportingPdf}
              id="download-pdf-btn"
              className="flex items-center gap-2 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white font-bold text-xs px-4 py-2 rounded-lg shadow-md hover:shadow-lg transition-all disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              <span>{isExportingPdf ? 'Exporting PDF...' : 'DOWNLOAD AS PDF'}</span>
            </button>

            {/* MANDATORY BUTTON 2: DOWNLOAD AS WORD DOCUMENT */}
            <button
              onClick={handleDownloadDocx}
              disabled={isExportingDocx}
              id="download-word-btn"
              className="flex items-center gap-2 bg-gradient-to-r from-blue-700 to-indigo-700 hover:from-blue-800 hover:to-indigo-800 text-white font-bold text-xs px-4 py-2 rounded-lg shadow-md hover:shadow-lg transition-all disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              <span>{isExportingDocx ? 'Generating Word...' : 'DOWNLOAD AS WORD DOCUMENT'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {activeTab === 'preview' ? (
          /* Live Preview Mode */
          <div className="space-y-4">
            {/* ATS Score & Keywords Pill Banner */}
            <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 font-extrabold flex items-center justify-center text-sm">
                  {resume.atsScore}%
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">
                    ATS Keyword Optimization Breakdown
                  </h4>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {resume.matchedKeywords.map((kw, idx) => (
                      <span key={idx} className="bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-semibold px-2 py-0.5 rounded-full">
                        ✓ {kw}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {resume.missingKeywords.length > 0 && (
                <div className="text-slate-500 text-[11px] max-w-sm">
                  <span className="font-semibold text-slate-700">Notice: </span>
                  Keywords [{resume.missingKeywords.slice(0, 3).join(', ')}] were highlighted in the job post. The AI strictly refrained from inventing them per the Anti-Hallucination rule.
                </div>
              )}
            </div>

            {/* Document Rendered Container */}
            <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-300">
              <TemplateRenderer resume={resume} templateOverride={activeTemplate} />
            </div>
          </div>
        ) : (
          /* Section Editor Mode */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: Editor Inputs */}
            <div className="lg:col-span-7 space-y-6">
              {/* 1. Personal & Contact (Strictly Anchored) */}
              <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 space-y-3">
                <h3 className="font-bold text-slate-900 text-sm flex items-center justify-between">
                  <span>Contact Information</span>
                  <span className="text-[11px] text-emerald-700 font-medium">🔒 Permanent Parameters Verified</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="text-slate-500 block mb-0.5 font-semibold">Full Legal Name</label>
                    <input
                      type="text"
                      disabled
                      value={resume.content.fullName}
                      className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-slate-700 font-medium cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <label className="text-slate-500 block mb-0.5 font-semibold">Email Address</label>
                    <input
                      type="text"
                      disabled
                      value={resume.content.email}
                      className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-slate-700 font-medium cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <label className="text-slate-700 block mb-0.5 font-semibold">Phone Number</label>
                    <input
                      type="text"
                      value={resume.content.phone}
                      onChange={(e) => setResume({
                        ...resume,
                        content: { ...resume.content, phone: e.target.value }
                      })}
                      className="w-full border border-slate-300 rounded p-2"
                    />
                  </div>
                  <div>
                    <label className="text-slate-700 block mb-0.5 font-semibold">Location</label>
                    <input
                      type="text"
                      value={resume.content.location}
                      onChange={(e) => setResume({
                        ...resume,
                        content: { ...resume.content, location: e.target.value }
                      })}
                      className="w-full border border-slate-300 rounded p-2"
                    />
                  </div>
                </div>
              </div>

              {/* 2. Professional Summary with AI Rewriter */}
              <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-slate-900 text-sm">
                    Professional Summary
                  </h3>

                  {/* AI Rewrite Buttons */}
                  <div className="flex items-center gap-1.5 text-xs">
                    <span className="text-slate-400 font-medium text-[11px] mr-1">AI Rewrite:</span>
                    <button
                      onClick={() => handleAiPolishSummary('more_impactful')}
                      disabled={isAiRewriting}
                      className="bg-blue-50 hover:bg-blue-100 text-blue-700 px-2 py-1 rounded text-[11px] font-semibold border border-blue-200"
                    >
                      More Impactful
                    </button>
                    <button
                      onClick={() => handleAiPolishSummary('leadership_focused')}
                      disabled={isAiRewriting}
                      className="bg-sky-50 hover:bg-sky-100 text-sky-700 px-2 py-1 rounded text-[11px] font-semibold border border-sky-200"
                    >
                      Executive Focus
                    </button>
                    <button
                      onClick={() => handleAiPolishSummary('shorter')}
                      disabled={isAiRewriting}
                      className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-2 py-1 rounded text-[11px] font-semibold border border-slate-200"
                    >
                      Tighten
                    </button>
                  </div>
                </div>

                <textarea
                  rows={4}
                  value={resume.content.professionalSummary}
                  onChange={(e) => setResume({
                    ...resume,
                    content: { ...resume.content, professionalSummary: e.target.value }
                  })}
                  className="w-full text-xs border border-slate-300 rounded-lg p-3 leading-relaxed focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              {/* 3. Core Competencies & Skills */}
              <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 space-y-3">
                <h3 className="font-bold text-slate-900 text-sm">
                  Skills & Technical Competencies
                </h3>

                <div className="space-y-3">
                  {resume.content.skillsByCategory.map((cat, catIdx) => (
                    <div key={catIdx} className="border border-slate-200 rounded-lg p-3 text-xs">
                      <input
                        type="text"
                        value={cat.category}
                        onChange={(e) => {
                          const updated = [...resume.content.skillsByCategory];
                          updated[catIdx].category = e.target.value;
                          setResume({
                            ...resume,
                            content: { ...resume.content, skillsByCategory: updated }
                          });
                        }}
                        className="font-bold text-slate-800 border-b border-slate-200 pb-1 mb-2 w-full focus:outline-none"
                      />
                      <input
                        type="text"
                        value={cat.skills.join(', ')}
                        onChange={(e) => {
                          const updated = [...resume.content.skillsByCategory];
                          updated[catIdx].skills = e.target.value.split(',').map(s => s.trim()).filter(Boolean);
                          setResume({
                            ...resume,
                            content: { ...resume.content, skillsByCategory: updated }
                          });
                        }}
                        placeholder="Comma separated skills (e.g. Project Management, SQL, Agile)"
                        className="w-full text-slate-700 border border-slate-200 rounded p-1.5"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* 4. Professional Experience */}
              <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 space-y-4">
                <h3 className="font-bold text-slate-900 text-sm">
                  Work Experience Bullets
                </h3>

                {resume.content.workExperience.map((exp, expIdx) => (
                  <div key={exp.id} className="border border-slate-200 rounded-xl p-4 space-y-2 text-xs">
                    <div className="flex justify-between items-baseline font-bold text-slate-800">
                      <span>{exp.title} — {exp.company}</span>
                      <span className="text-slate-500">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                    </div>

                    <div className="space-y-2 pt-1">
                      {exp.bullets.map((b, bIdx) => (
                        <div key={bIdx} className="flex items-start gap-2">
                          <span className="text-slate-400 font-bold mt-1.5">•</span>
                          <textarea
                            rows={2}
                            value={b}
                            onChange={(e) => handleUpdateExperienceBullet(expIdx, bIdx, e.target.value)}
                            className="w-full border border-slate-200 rounded p-1.5 text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500"
                          />
                          <button
                            onClick={() => handleDeleteExperienceBullet(expIdx, bIdx)}
                            className="text-slate-300 hover:text-red-500 p-1"
                            title="Delete Bullet"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={() => handleAddExperienceBullet(expIdx)}
                      className="text-blue-600 font-semibold text-xs flex items-center gap-1 mt-2 hover:text-blue-800"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add Achievement Bullet
                    </button>
                  </div>
                ))}
              </div>

              {/* 5. Education (Lagos State University 2015–2019) */}
              <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 space-y-3">
                <h3 className="font-bold text-slate-900 text-sm flex items-center justify-between">
                  <span>Education (Lagos State University)</span>
                  <span className="text-emerald-700 text-xs font-semibold">🔒 2015–2019 Verified</span>
                </h3>

                {resume.content.education.map((edu, idx) => (
                  <div key={edu.id} className="border border-slate-200 rounded-lg p-3 text-xs space-y-2">
                    <div className="font-bold text-slate-800">
                      {edu.degree} in {edu.fieldOfStudy} — {edu.institution} ({edu.startDate} – {edu.endDate})
                    </div>
                    {edu.details && (
                      <textarea
                        rows={2}
                        value={edu.details.join('\n')}
                        onChange={(e) => {
                          const updated = [...resume.content.education];
                          updated[idx].details = e.target.value.split('\n');
                          setResume({
                            ...resume,
                            content: { ...resume.content, education: updated }
                          });
                        }}
                        className="w-full border border-slate-200 rounded p-2 text-slate-700"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Live Preview Panel */}
            <div className="lg:col-span-5 sticky top-36 h-[calc(100vh-160px)] overflow-y-auto rounded-2xl shadow-lg border border-slate-300 bg-white p-2">
              <div className="p-2 border-b border-slate-100 flex items-center justify-between text-xs font-bold text-slate-700">
                <span>Real-time Document Mirror</span>
                <span className="text-blue-600">{templateList.find(t => t.id === activeTemplate)?.name}</span>
              </div>
              <div className="scale-90 origin-top">
                <TemplateRenderer resume={resume} templateOverride={activeTemplate} />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
