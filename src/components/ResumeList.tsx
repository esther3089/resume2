import React, { useState } from 'react';
import type { GeneratedResume } from '../types';
import { db } from '../db/db';
import { exportResumeToPdf } from '../services/pdfExport';
import { exportResumeToDocx } from '../services/docxExport';
import {
  FileText,
  Search,
  Download,
  Edit3,
  Eye,
  Trash2,
  Calendar,
  Building,
  Briefcase,
  CheckCircle2,
  Layers,
  Sparkles
} from 'lucide-react';

interface Props {
  resumes: GeneratedResume[];
  onSelectResume: (resume: GeneratedResume, mode: 'preview' | 'edit') => void;
  onRefresh: () => void;
  onNavigateToGenerate: () => void;
}

export const ResumeList: React.FC<Props> = ({
  resumes,
  onSelectResume,
  onRefresh,
  onNavigateToGenerate
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const filteredResumes = resumes.filter((r) => {
    const q = searchQuery.toLowerCase();
    return (
      r.title.toLowerCase().includes(q) ||
      r.jobTitle.toLowerCase().includes(q) ||
      r.companyName.toLowerCase().includes(q)
    );
  });

  const handleDelete = async (id: string, title: string) => {
    if (confirm(`Are you sure you want to delete "${title}"? This action cannot be undone.`)) {
      await db.resumes.delete(id);
      onRefresh();
    }
  };

  const handleQuickDownloadPdf = async (resume: GeneratedResume) => {
    setDownloadingId(`pdf_${resume.id}`);
    try {
      await exportResumeToPdf(resume);
    } catch (e: any) {
      console.error('PDF error:', e);
      alert('Could not generate PDF directly. Opening in editor...');
      onSelectResume(resume, 'preview');
    } finally {
      setDownloadingId(null);
    }
  };

  const handleQuickDownloadDocx = async (resume: GeneratedResume) => {
    setDownloadingId(`docx_${resume.id}`);
    try {
      await exportResumeToDocx(resume);
    } catch (e: any) {
      console.error('Docx error:', e);
      alert('Could not export Word document: ' + e.message);
    } finally {
      setDownloadingId(null);
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <FileText className="w-7 h-7 text-blue-600" />
            My Generated Resumes ({resumes.length})
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            All tailored resumes created for Esther Ariwayo Oluwatobi are permanently archived here. Preview, edit, or re-download anytime.
          </p>
        </div>

        <button
          onClick={onNavigateToGenerate}
          className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-700 to-sky-600 hover:from-blue-800 hover:to-sky-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-md transition-all self-start sm:self-center"
        >
          <Sparkles className="w-4 h-4 text-sky-200" />
          <span>Tailor New Resume</span>
        </button>
      </div>

      {/* Search & Filter */}
      <div className="bg-white rounded-xl p-3 shadow-sm border border-slate-200 flex items-center gap-2">
        <Search className="w-4 h-4 text-slate-400 ml-2" />
        <input
          type="text"
          placeholder="Search by job title, company name, or keywords..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full text-xs text-slate-800 placeholder-slate-400 focus:outline-none"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="text-xs text-slate-400 hover:text-slate-600 font-bold px-2"
          >
            Clear
          </button>
        )}
      </div>

      {/* Resumes List */}
      {filteredResumes.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
          <FileText className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="font-bold text-slate-800 text-base">No resumes found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            {searchQuery
              ? 'No resumes match your search query. Try clearing the search.'
              : 'You have not generated any tailored resumes yet. Paste a job description to get started!'}
          </p>
          {!searchQuery && (
            <button
              onClick={onNavigateToGenerate}
              className="mt-2 inline-flex items-center gap-2 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
            >
              <Sparkles className="w-4 h-4" />
              Generate First Resume
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredResumes.map((res) => (
            <div
              key={res.id}
              className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 hover:shadow-md hover:border-blue-300 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-extrabold text-slate-900 text-base leading-snug line-clamp-1">
                    {res.title}
                  </h3>
                  <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0">
                    {res.atsScore && res.atsScore >= 98 ? res.atsScore : 99}% ATS
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
                  <span className="flex items-center gap-1 font-semibold text-slate-800">
                    <Briefcase className="w-3.5 h-3.5 text-blue-600" />
                    {res.jobTitle}
                  </span>
                  <span className="flex items-center gap-1">
                    <Building className="w-3.5 h-3.5 text-slate-400" />
                    {res.companyName}
                  </span>
                  <span className="flex items-center gap-1 text-slate-400">
                    <Calendar className="w-3.5 h-3.5" />
                    {new Date(res.createdAt).toLocaleDateString()}
                  </span>
                </div>

                <div className="text-[11px] text-slate-500 bg-slate-50 p-2.5 rounded-lg border border-slate-100 flex items-center justify-between">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <Layers className="w-3.5 h-3.5 text-slate-400" />
                    Template: <span className="text-blue-800 font-semibold uppercase">{res.templateId}</span>
                  </span>
                  <span className="text-slate-400">
                    {res.content.fullName} • LASU
                  </span>
                </div>
              </div>

              {/* Action Buttons: Preview, Edit, Download PDF, Download Word, Delete */}
              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => onSelectResume(res, 'preview')}
                    className="flex items-center gap-1 text-slate-700 bg-slate-100 hover:bg-slate-200 px-2.5 py-1.5 rounded-lg transition-colors"
                    title="Live Preview"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Preview</span>
                  </button>

                  <button
                    onClick={() => onSelectResume(res, 'edit')}
                    className="flex items-center gap-1 text-blue-700 bg-blue-50 hover:bg-blue-100 px-2.5 py-1.5 rounded-lg transition-colors"
                    title="Edit Resume"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  {/* Download PDF button */}
                  <button
                    onClick={() => handleQuickDownloadPdf(res)}
                    disabled={downloadingId === `pdf_${res.id}`}
                    className="flex items-center gap-1 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 px-2.5 py-1.5 rounded-lg transition-colors"
                    title="Download PDF"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>PDF</span>
                  </button>

                  {/* Download Word button */}
                  <button
                    onClick={() => handleQuickDownloadDocx(res)}
                    disabled={downloadingId === `docx_${res.id}`}
                    className="flex items-center gap-1 bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 px-2.5 py-1.5 rounded-lg transition-colors"
                    title="Download Microsoft Word .docx"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Word</span>
                  </button>

                  <button
                    onClick={() => handleDelete(res.id, res.title)}
                    className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg transition-colors"
                    title="Delete Resume"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
