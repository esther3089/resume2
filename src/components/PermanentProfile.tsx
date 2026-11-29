import React, { useState } from 'react';
import type { UserProfile, WorkExperience, SkillItem, CertificateItem, AwardItem, LanguageItem } from '../types';
import { db } from '../db/db';
import { ShieldCheck, Plus, Trash2, Edit3, Save, CheckCircle, AlertTriangle, GraduationCap, Briefcase, Award, Globe, Wrench } from 'lucide-react';

interface Props {
  profile: UserProfile;
  onProfileUpdated: () => void;
}

export const PermanentProfile: React.FC<Props> = ({ profile, onProfileUpdated }) => {
  const [formData, setFormData] = useState<UserProfile>(profile);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // New item modal or inline states
  const [newExp, setNewExp] = useState<Partial<WorkExperience>>({
    jobTitle: '',
    company: '',
    location: '',
    startDate: '',
    endDate: 'Present',
    current: true,
    responsibilities: [''],
    achievements: ['']
  });
  const [showAddExp, setShowAddExp] = useState(false);

  const [newSkill, setNewSkill] = useState<{ name: string; category: SkillItem['category'] }>({
    name: '',
    category: 'Technical'
  });

  const [newCert, setNewCert] = useState<{ name: string; issuingOrganization: string; issueDate: string }>({
    name: '',
    issuingOrganization: '',
    issueDate: ''
  });

  // Handle saving master profile
  const handleSave = async () => {
    setIsSaving(true);
    try {
      // Re-enforce permanent requirements
      const finalized: UserProfile = {
        ...formData,
        fullName: 'Esther Ariwayo Oluwatobi',
        email: 'estherariwayo5@gmail.com',
        primaryUniversity: 'Lagos State University',
        universityStartYear: '2015',
        universityGradYear: '2019',
        phone: '+2348135926846',
        linkedinUrl: 'https://linkedin.com/in/estherariwayo1',
        updatedAt: new Date().toISOString()
      };

      await db.profile.put(finalized);
      onProfileUpdated();
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error('Error saving profile:', err);
      alert('Failed to save profile changes.');
    } finally {
      setIsSaving(false);
    }
  };

  // Experience handlers
  const handleAddExperience = () => {
    if (!newExp.jobTitle || !newExp.company) {
      alert('Please provide at least a Job Title and Company Name');
      return;
    }

    const expItem: WorkExperience = {
      id: `exp_${Date.now()}`,
      jobTitle: newExp.jobTitle || '',
      company: newExp.company || '',
      location: newExp.location || 'Lagos, Nigeria',
      startDate: newExp.startDate || '2021',
      endDate: newExp.current ? 'Present' : (newExp.endDate || ''),
      current: Boolean(newExp.current),
      responsibilities: (newExp.responsibilities || []).filter(r => r.trim() !== ''),
      achievements: (newExp.achievements || []).filter(a => a.trim() !== '')
    };

    setFormData({
      ...formData,
      experiences: [expItem, ...formData.experiences]
    });

    setNewExp({
      jobTitle: '',
      company: '',
      location: '',
      startDate: '',
      endDate: 'Present',
      current: true,
      responsibilities: [''],
      achievements: ['']
    });
    setShowAddExp(false);
  };

  const handleDeleteExperience = (id: string) => {
    setFormData({
      ...formData,
      experiences: formData.experiences.filter(e => e.id !== id)
    });
  };

  // Skill handlers
  const handleAddSkill = () => {
    if (!newSkill.name.trim()) return;
    const skillItem: SkillItem = {
      id: `sk_${Date.now()}`,
      name: newSkill.name.trim(),
      category: newSkill.category,
      level: 'Advanced'
    };
    setFormData({
      ...formData,
      skills: [...formData.skills, skillItem]
    });
    setNewSkill({ ...newSkill, name: '' });
  };

  const handleDeleteSkill = (id: string) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter(s => s.id !== id)
    });
  };

  // Cert handlers
  const handleAddCert = () => {
    if (!newCert.name.trim()) return;
    const item: CertificateItem = {
      id: `cert_${Date.now()}`,
      name: newCert.name.trim(),
      issuingOrganization: newCert.issuingOrganization.trim() || 'Accredited Institution',
      issueDate: newCert.issueDate.trim() || '2022'
    };
    setFormData({
      ...formData,
      certifications: [...formData.certifications, item]
    });
    setNewCert({ name: '', issuingOrganization: '', issueDate: '' });
  };

  const handleDeleteCert = (id: string) => {
    setFormData({
      ...formData,
      certifications: formData.certifications.filter(c => c.id !== id)
    });
  };

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 sm:px-6 space-y-8">
      {/* Header with Save Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              My Permanent Profile
            </h1>
            <span className="bg-emerald-100 text-emerald-800 text-xs font-semibold px-2.5 py-0.5 rounded-full flex items-center gap-1 border border-emerald-200">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              Verified Identity
            </span>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            Your anchored personal parameters are automatically inserted into every resume. Manage verified career data below.
          </p>
        </div>

        <button
          onClick={handleSave}
          disabled={isSaving}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:shadow transition-all disabled:opacity-50"
        >
          {isSaving ? (
            <span>Saving...</span>
          ) : saveSuccess ? (
            <>
              <CheckCircle className="w-4 h-4 text-emerald-300" />
              <span>Saved Successfully!</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              <span>Save Profile Changes</span>
            </>
          )}
        </button>
      </div>

      {/* 1. Anchored Permanent Personal Information Card */}
      <div className="bg-gradient-to-br from-slate-900 to-blue-950 text-white rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <GraduationCap className="w-48 h-48 text-white" />
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-sky-500/20 border border-sky-400/40 flex items-center justify-center text-sky-300">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h2 className="text-base font-bold text-sky-200 uppercase tracking-wider">
              Permanent Identity & University Record
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white/5 border border-white/10 rounded-xl p-5 backdrop-blur-sm">
            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1">
                Full Legal Name (Permanent Anchor)
              </label>
              <div className="text-lg font-bold text-white tracking-wide">
                Esther Ariwayo Oluwatobi
              </div>
              <span className="text-[11px] text-sky-300/80">
                🔒 Permanently locked in all resumes
              </span>
            </div>

            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1">
                Permanent Email Address
              </label>
              <div className="text-lg font-bold text-white tracking-wide">
                estherariwayo5@gmail.com
              </div>
              <span className="text-[11px] text-sky-300/80">
                🔒 Permanently locked in all resumes
              </span>
            </div>

            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1">
                Permanent Phone Number
              </label>
              <div className="text-lg font-bold text-white tracking-wide">
                +2348135926846
              </div>
              <span className="text-[11px] text-sky-300/80">
                🔒 Permanently locked in all resumes
              </span>
            </div>

            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1">
                Permanent LinkedIn Profile
              </label>
              <div className="text-sm font-semibold text-sky-300 tracking-wide break-all">
                linkedin.com/in/estherariwayo1
              </div>
              <span className="text-[11px] text-sky-300/80">
                🔒 Permanently locked in all resumes
              </span>
            </div>

            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1">
                Undergraduate University (Permanent Anchor)
              </label>
              <div className="text-base font-semibold text-white">
                Lagos State University
              </div>
              <span className="text-[11px] text-sky-300/80">
                Lagos State University (LASU)
              </span>
            </div>

            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1">
                Academic Years (Permanent Anchor)
              </label>
              <div className="text-base font-semibold text-white">
                2015 – 2019
              </div>
              <span className="text-[11px] text-sky-300/80">
                Admitted: 2015 • Graduated: 2019
              </span>
            </div>
          </div>

          {/* Academic Guardrail Notice */}
          <div className="mt-4 flex items-start gap-3 bg-amber-500/10 border border-amber-500/30 rounded-xl p-3 text-amber-200 text-xs">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-amber-300 block mb-0.5">Academic Rule Enforced:</strong>
              The AI will never invent or fabricate an academic degree, course of study, or qualification. Your course of study is strictly drawn from your verified input below.
            </div>
          </div>
        </div>
      </div>

      {/* 2. Academic Course of Study & Verified Contact Information */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 space-y-5">
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-blue-600" />
          Verified Academic Specialization & Contact
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1">
              Course of Study / Major <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.courseOfStudy}
              onChange={(e) => setFormData({ ...formData, courseOfStudy: e.target.value })}
              placeholder="e.g. Computer Science / Biochemistry / Business Administration"
              className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            <span className="text-[11px] text-slate-500">
              Must match your verified transcript or degree certificate from LASU.
            </span>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1">
              Degree Title
            </label>
            <input
              type="text"
              value={formData.degreeTitle}
              onChange={(e) => setFormData({ ...formData, degreeTitle: e.target.value })}
              placeholder="e.g. Bachelor of Science (B.Sc.)"
              className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1">
              Phone Number
            </label>
            <input
              type="text"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="+234 800 000 0000"
              className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1">
              Location / City
            </label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              placeholder="Lagos, Nigeria"
              className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1">
              LinkedIn Profile URL
            </label>
            <input
              type="url"
              value={formData.linkedinUrl || ''}
              onChange={(e) => setFormData({ ...formData, linkedinUrl: e.target.value })}
              placeholder="https://linkedin.com/in/estherariwayo"
              className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1">
              Portfolio / Website URL (Optional)
            </label>
            <input
              type="url"
              value={formData.portfolioUrl || ''}
              onChange={(e) => setFormData({ ...formData, portfolioUrl: e.target.value })}
              placeholder="https://myportfolio.com"
              className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-700 block mb-1">
            Master Professional Summary (Baseline for AI Tailoring)
          </label>
          <textarea
            rows={3}
            value={formData.masterSummary}
            onChange={(e) => setFormData({ ...formData, masterSummary: e.target.value })}
            className="w-full text-sm border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>
      </div>

      {/* 3. Verified Work Experience */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-blue-600" />
            Verified Professional Experience ({formData.experiences.length})
          </h2>
          <button
            onClick={() => setShowAddExp(!showAddExp)}
            className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1"
          >
            <Plus className="w-4 h-4" />
            Add Experience
          </button>
        </div>

        {/* Add Experience Form */}
        {showAddExp && (
          <div className="bg-slate-50 border border-blue-200 rounded-xl p-4 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-blue-900">
              New Work Experience Entry
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Job Title (e.g. Operations Manager)"
                value={newExp.jobTitle || ''}
                onChange={(e) => setNewExp({ ...newExp, jobTitle: e.target.value })}
                className="text-xs border border-slate-300 rounded-lg p-2"
              />
              <input
                type="text"
                placeholder="Company Name (e.g. Sterling Ventures)"
                value={newExp.company || ''}
                onChange={(e) => setNewExp({ ...newExp, company: e.target.value })}
                className="text-xs border border-slate-300 rounded-lg p-2"
              />
              <input
                type="text"
                placeholder="Location (e.g. Lagos, Nigeria)"
                value={newExp.location || ''}
                onChange={(e) => setNewExp({ ...newExp, location: e.target.value })}
                className="text-xs border border-slate-300 rounded-lg p-2"
              />
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Start Date (e.g. 2021-03)"
                  value={newExp.startDate || ''}
                  onChange={(e) => setNewExp({ ...newExp, startDate: e.target.value })}
                  className="w-1/2 text-xs border border-slate-300 rounded-lg p-2"
                />
                <input
                  type="text"
                  placeholder="End Date or 'Present'"
                  value={newExp.endDate || ''}
                  onChange={(e) => setNewExp({ ...newExp, endDate: e.target.value })}
                  className="w-1/2 text-xs border border-slate-300 rounded-lg p-2"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-slate-700 block mb-1">
                Core Responsibilities (one per line)
              </label>
              <textarea
                rows={2}
                placeholder="Managed daily operations and team deliverables&#10;Analyzed monthly reports for leadership"
                onChange={(e) => setNewExp({ ...newExp, responsibilities: e.target.value.split('\n') })}
                className="w-full text-xs border border-slate-300 rounded-lg p-2"
              />
            </div>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowAddExp(false)}
                className="text-xs px-3 py-1.5 rounded-lg border border-slate-300 text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                onClick={handleAddExperience}
                className="text-xs px-3 py-1.5 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700"
              >
                Add Experience
              </button>
            </div>
          </div>
        )}

        {/* List Experiences */}
        <div className="divide-y divide-slate-100">
          {formData.experiences.map((exp) => (
            <div key={exp.id} className="py-3 flex items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-slate-900 text-sm">{exp.jobTitle}</h4>
                  <span className="text-xs font-medium text-blue-700">@ {exp.company}</span>
                </div>
                <div className="text-xs text-slate-500">
                  {exp.startDate} – {exp.current ? 'Present' : exp.endDate} | {exp.location}
                </div>
                <ul className="list-disc list-outside ml-4 text-xs text-slate-600 space-y-0.5 mt-1">
                  {exp.responsibilities.slice(0, 2).map((r, idx) => (
                    <li key={idx}>{r}</li>
                  ))}
                  {exp.responsibilities.length > 2 && (
                    <li className="text-slate-400 italic">+{exp.responsibilities.length - 2} more responsibilities</li>
                  )}
                </ul>
              </div>

              <button
                onClick={() => handleDeleteExperience(exp.id)}
                className="text-slate-400 hover:text-red-600 p-1 rounded"
                title="Delete Experience"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Verified Skills & Technical Competencies */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 space-y-4">
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Wrench className="w-5 h-5 text-blue-600" />
          Verified Skills & Competencies ({formData.skills.length})
        </h2>

        {/* Add Skill */}
        <div className="flex flex-wrap gap-2">
          <input
            type="text"
            placeholder="Add new skill (e.g. Data Analysis, SQL, Agile)"
            value={newSkill.name}
            onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
            className="text-xs border border-slate-300 rounded-lg px-3 py-2 flex-1 min-w-[200px]"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAddSkill();
              }
            }}
          />
          <select
            value={newSkill.category}
            onChange={(e) => setNewSkill({ ...newSkill, category: e.target.value as any })}
            className="text-xs border border-slate-300 rounded-lg px-2 py-2"
          >
            <option value="Professional">Professional</option>
            <option value="Technical">Technical</option>
            <option value="Tools & Software">Tools & Software</option>
            <option value="Soft Skills">Soft Skills</option>
          </select>
          <button
            onClick={handleAddSkill}
            className="text-xs bg-slate-900 hover:bg-slate-800 text-white font-semibold px-4 py-2 rounded-lg"
          >
            Add Skill
          </button>
        </div>

        {/* Skills Chips */}
        <div className="flex flex-wrap gap-2 pt-2">
          {formData.skills.map((skill) => (
            <span
              key={skill.id}
              className="inline-flex items-center gap-1.5 bg-slate-100 text-slate-800 text-xs font-medium px-2.5 py-1 rounded-md border border-slate-200 group"
            >
              <span>{skill.name}</span>
              <span className="text-[10px] text-slate-400">({skill.category})</span>
              <button
                onClick={() => handleDeleteSkill(skill.id)}
                className="text-slate-400 hover:text-red-500"
              >
                &times;
              </button>
            </span>
          ))}
        </div>
      </div>

      {/* 5. Verified Certifications */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 space-y-4">
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Award className="w-5 h-5 text-blue-600" />
          Certifications & Professional Training ({formData.certifications.length})
        </h2>

        {/* Add Cert */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <input
            type="text"
            placeholder="Certification Name"
            value={newCert.name}
            onChange={(e) => setNewCert({ ...newCert, name: e.target.value })}
            className="text-xs border border-slate-300 rounded-lg p-2"
          />
          <input
            type="text"
            placeholder="Issuing Organization"
            value={newCert.issuingOrganization}
            onChange={(e) => setNewCert({ ...newCert, issuingOrganization: e.target.value })}
            className="text-xs border border-slate-300 rounded-lg p-2"
          />
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Year (e.g. 2022)"
              value={newCert.issueDate}
              onChange={(e) => setNewCert({ ...newCert, issueDate: e.target.value })}
              className="text-xs border border-slate-300 rounded-lg p-2 w-1/2"
            />
            <button
              onClick={handleAddCert}
              className="text-xs bg-slate-900 text-white font-semibold rounded-lg px-3 py-2 w-1/2"
            >
              Add
            </button>
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {formData.certifications.map((cert) => (
            <div key={cert.id} className="py-2.5 flex items-center justify-between text-xs">
              <div>
                <span className="font-bold text-slate-900">{cert.name}</span>
                <span className="text-slate-500"> — {cert.issuingOrganization} ({cert.issueDate})</span>
              </div>
              <button
                onClick={() => handleDeleteCert(cert.id)}
                className="text-slate-400 hover:text-red-500"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
