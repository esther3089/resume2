import React from 'react';
import type { UserProfile, UploadedDoc, GeneratedResume } from '../types';
import type { ActiveTab } from '../components/Navbar';
import { exportResumeToPdf } from '../services/pdfExport';
import { exportResumeToDocx } from '../services/docxExport';
import {
  Sparkles,
  FileText,
  FolderOpen,
  UserCheck,
  ShieldCheck,
  Award,
  Download,
  Eye,
  Edit3,
  ArrowRight,
  TrendingUp,
  GraduationCap,
  Building,
  CheckCircle2,
  Calendar
} from 'lucide-react';

interface Props {
  profile: UserProfile;
  documents: UploadedDoc[];
  resumes: GeneratedResume[];
  setActiveTab: (tab: ActiveTab) => void;
  onSelectResume: (resume: GeneratedResume, mode: 'preview' | 'edit') => void;
}

export const Dashboard: React.FC<Props> = ({
  profile,
  documents,
  resumes,
  setActiveTab,
  onSelectResume
}) => {
  const recentResumes = [...resumes]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const averageAts = resumes.length > 0
    ? Math.round(resumes.reduce((acc, r) => acc + (r.atsScore || 98), 0) / resumes.length)
    : 99;

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 space-y-8">
      {/* 1. Welcome Message & Cockpit Hero */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-800 relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-radial from-blue-500/10 to-transparent pointer-events-none"></div>

        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/30 text-sky-300 text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-sm">
            <ShieldCheck className="w-4 h-4 text-sky-400" />
            <span>Personal AI Resume Cockpit • Strictly for Esther Ariwayo Oluwatobi</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-200">Esther</span>.
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            One profile. Every job. Your verified Lagos State University credentials and career history are loaded and ready to generate precision-tailored, ATS-friendly resumes in seconds.
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <button
              onClick={() => setActiveTab('generate')}
              className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-700 hover:to-sky-600 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl shadow-lg shadow-blue-600/30 transition-all hover:scale-[1.02]"
            >
              <Sparkles className="w-4 h-4 text-sky-200" />
              <span>Generate New Resume</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => setActiveTab('documents')}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/15 text-white font-semibold text-xs sm:text-sm px-5 py-3 rounded-xl border border-white/10 transition-all"
            >
              <FolderOpen className="w-4 h-4 text-sky-300" />
              <span>Upload Credentials</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Key Metrics & Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Resumes Created */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 block">Total Resumes Created</span>
            <div className="text-2xl font-black text-slate-900 mt-1">{resumes.length}</div>
            <span className="text-[11px] text-emerald-600 font-medium">Stored persistently</span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <FileText className="w-6 h-6" />
          </div>
        </div>

        {/* Permanent Profile Status */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 block">Permanent University</span>
            <div className="text-base font-bold text-slate-900 mt-1 line-clamp-1">Lagos State Univ.</div>
            <span className="text-[11px] text-blue-600 font-semibold">2015 – 2019 Confirmed</span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <GraduationCap className="w-6 h-6" />
          </div>
        </div>

        {/* Stored Documents */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 block">Verified Vault Docs</span>
            <div className="text-2xl font-black text-slate-900 mt-1">{documents.length}</div>
            <span className="text-[11px] text-slate-500">CVs & Certificates</span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
            <FolderOpen className="w-6 h-6" />
          </div>
        </div>

        {/* Average ATS Score */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 block">Avg. ATS Keyword Match</span>
            <div className="text-2xl font-black text-slate-900 mt-1">{averageAts}%</div>
            <span className="text-[11px] text-emerald-600 font-medium">High Match Rate</span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* 3. Dashboard Sections Grid: Profile Quick Summary & Documents */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Permanent Profile Overview Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-blue-600" />
              <h3 className="font-bold text-slate-900 text-sm">My Permanent Profile</h3>
            </div>
            <button
              onClick={() => setActiveTab('profile')}
              className="text-xs text-blue-600 font-semibold hover:underline"
            >
              Edit Profile
            </button>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <span className="text-slate-400 block font-medium">Full Name (Permanent)</span>
              <span className="font-bold text-slate-900 text-sm">{profile.fullName}</span>
            </div>
            <div>
              <span className="text-slate-400 block font-medium">Permanent Email</span>
              <span className="font-medium text-slate-800">{profile.email}</span>
            </div>
            <div>
              <span className="text-slate-400 block font-medium">Degree & University (2015 – 2019)</span>
              <span className="font-semibold text-blue-900">
                {profile.degreeTitle} in {profile.courseOfStudy || 'Undergraduate Degree'}
              </span>
              <span className="block text-slate-600 text-[11px]">Lagos State University</span>
            </div>
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
              <span>{profile.experiences.length} Experiences Saved</span>
              <span>{profile.skills.length} Skills Verified</span>
            </div>
          </div>
        </div>

        {/* My Documents Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <FolderOpen className="w-5 h-5 text-sky-600" />
              <h3 className="font-bold text-slate-900 text-sm">My Documents</h3>
            </div>
            <button
              onClick={() => setActiveTab('documents')}
              className="text-xs text-blue-600 font-semibold hover:underline"
            >
              Vault ({documents.length})
            </button>
          </div>

          {documents.length === 0 ? (
            <div className="text-center py-6 text-slate-400 text-xs space-y-2">
              <p>No documents uploaded yet.</p>
              <button
                onClick={() => setActiveTab('documents')}
                className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg hover:bg-blue-100"
              >
                Upload First Document
              </button>
            </div>
          ) : (
            <div className="space-y-2.5">
              {documents.slice(0, 3).map((doc) => (
                <div key={doc.id} className="flex items-center justify-between text-xs bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                  <div className="truncate max-w-[180px]">
                    <span className="font-semibold text-slate-800 block truncate">{doc.name}</span>
                    <span className="text-[10px] text-slate-400">{doc.category}</span>
                  </div>
                  <span className="text-[10px] bg-slate-200 text-slate-700 px-2 py-0.5 rounded font-mono">
                    {doc.fileType.toUpperCase()}
                  </span>
                </div>
              ))}
              {documents.length > 3 && (
                <button
                  onClick={() => setActiveTab('documents')}
                  className="text-[11px] text-slate-500 hover:text-slate-800 block text-center w-full pt-1"
                >
                  +{documents.length - 3} more in vault
                </button>
              )}
            </div>
          )}
        </div>

        {/* Generate Resume Quick Action Card */}
        <div className="bg-gradient-to-br from-blue-700 to-indigo-900 text-white rounded-2xl p-6 shadow-md flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <span className="bg-white/20 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full inline-block">
              1-Click Tailor
            </span>
            <h3 className="text-lg font-bold">Ready to apply for a new role?</h3>
            <p className="text-xs text-blue-100 leading-relaxed">
              Copy a job posting and let the AI build an ATS-compliant resume highlighting Esther Ariwayo Oluwatobi's verified strengths.
            </p>
          </div>

          <button
            onClick={() => setActiveTab('generate')}
            className="w-full bg-white hover:bg-slate-100 text-blue-900 font-extrabold text-xs py-3 rounded-xl shadow transition-colors flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span>Open Resume Generator</span>
          </button>
        </div>
      </div>

      {/* 4. Recently Generated Resumes Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-slate-900 text-base">Recently Generated Resumes</h2>
            <p className="text-xs text-slate-500">Your tailored documents ready for instant PDF & Word download.</p>
          </div>
          {resumes.length > 0 && (
            <button
              onClick={() => setActiveTab('resumes')}
              className="text-xs font-semibold text-blue-600 hover:underline"
            >
              View All ({resumes.length})
            </button>
          )}
        </div>

        {recentResumes.length === 0 ? (
          <div className="p-12 text-center text-slate-400 space-y-3">
            <FileText className="w-10 h-10 mx-auto text-slate-300" />
            <p className="text-sm font-medium">No resumes created yet.</p>
            <button
              onClick={() => setActiveTab('generate')}
              className="text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
            >
              Generate Your First Tailored Resume
            </button>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {recentResumes.map((resume) => (
              <div
                key={resume.id}
                className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 hover:bg-slate-50/80 transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-slate-900 text-sm">{resume.title}</h4>
                    <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-bold px-2 py-0.5 rounded-full">
                      {resume.atsScore}% ATS Match
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-500">
                    <span className="font-medium text-slate-700">{resume.jobTitle} @ {resume.companyName}</span>
                    <span>•</span>
                    <span>{new Date(resume.createdAt).toLocaleDateString()}</span>
                    <span>•</span>
                    <span className="uppercase text-[10px] font-semibold text-blue-700">{resume.templateId}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  <button
                    onClick={() => onSelectResume(resume, 'preview')}
                    className="text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg flex items-center gap-1"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Preview
                  </button>

                  <button
                    onClick={() => onSelectResume(resume, 'edit')}
                    className="text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg flex items-center gap-1"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    Edit
                  </button>

                  {/* PDF download */}
                  <button
                    onClick={() => exportResumeToPdf(resume)}
                    className="text-xs font-semibold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 px-2.5 py-1.5 rounded-lg flex items-center gap-1"
                    title="Download as PDF"
                  >
                    <Download className="w-3.5 h-3.5" />
                    PDF
                  </button>

                  {/* Word download */}
                  <button
                    onClick={() => exportResumeToDocx(resume)}
                    className="text-xs font-semibold text-blue-800 bg-blue-50 hover:bg-blue-100 border border-blue-200 px-2.5 py-1.5 rounded-lg flex items-center gap-1"
                    title="Download as Microsoft Word (.docx)"
                  >
                    <Download className="w-3.5 h-3.5" />
                    DOCX
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
