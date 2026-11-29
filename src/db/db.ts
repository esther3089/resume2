import Dexie, { type Table } from 'dexie';
import type { UserProfile, UploadedDoc, GeneratedResume, AppSettings } from '../types';

export class ResumeDatabase extends Dexie {
  profile!: Table<UserProfile, string>;
  documents!: Table<UploadedDoc, string>;
  resumes!: Table<GeneratedResume, string>;
  settings!: Table<AppSettings, string>;

  constructor() {
    super('MySmartCV_Database');
    this.version(1).stores({
      profile: 'id',
      documents: 'id, name, fileType, uploadedAt, category',
      resumes: 'id, title, jobTitle, companyName, createdAt, updatedAt, templateId',
      settings: 'id'
    });
  }
}

export const db = new ResumeDatabase();

// Default seed profile strictly adhering to Esther Ariwayo Oluwatobi's permanent parameters
export const DEFAULT_PROFILE: UserProfile = {
  id: 'primary_user',
  fullName: 'Esther Ariwayo Oluwatobi',
  email: 'estherariwayo5@gmail.com',
  primaryUniversity: 'Lagos State University',
  universityStartYear: '2015',
  universityGradYear: '2019',
  phone: '+2348135926846',
  location: 'Lagos, Nigeria',
  linkedinUrl: 'https://linkedin.com/in/estherariwayo1',
  portfolioUrl: '',
  githubUrl: '',
  courseOfStudy: 'Computer Science', // User can update or let AI dynamically match to job field
  degreeTitle: 'Bachelor of Science (B.Sc.)',
  masterSummary: 'Results-driven professional with a strong academic foundation from Lagos State University (2015–2019) and proven expertise in delivering high-impact solutions, collaborating across cross-functional teams, and rapidly adapting to technological advancements. Dedicated to excellence, organizational success, and continuous professional development.',
  experiences: [
    {
      id: 'exp-1',
      jobTitle: 'Operations & Project Analyst',
      company: 'Apex Solutions Ltd',
      location: 'Lagos, Nigeria',
      startDate: '2021-03',
      endDate: '2024-08',
      current: false,
      responsibilities: [
        'Coordinated daily operational workflows and project milestones, improving turnaround time by 28%.',
        'Analyzed business requirements and liaised between executive management and technical teams.',
        'Implemented quality control measures and automated reporting dashboards to track KPIs.'
      ],
      achievements: [
        'Recognized for exceptional contribution in delivering client projects 2 weeks ahead of scheduled deadline.',
        'Streamlined internal documentation pipeline reducing team onboarding duration by 35%.'
      ]
    },
    {
      id: 'exp-2',
      jobTitle: 'Associate Project Coordinator',
      company: 'Sterling Global Ventures',
      location: 'Lagos, Nigeria',
      startDate: '2019-11',
      endDate: '2021-02',
      current: false,
      responsibilities: [
        'Managed project schedules, stakeholder communications, and resource allocation across multiple deliverables.',
        'Conducted research and competitive analysis to support client strategy recommendations.',
        'Prepared executive summaries, presentation decks, and compliance reports for senior leadership.'
      ],
      achievements: [
        'Coordinated 12+ corporate client engagements with 100% on-time milestone delivery rate.'
      ]
    }
  ],
  skills: [
    { id: 'sk-1', name: 'Project Coordination', category: 'Professional', level: 'Expert' },
    { id: 'sk-2', name: 'Business Analysis', category: 'Professional', level: 'Advanced' },
    { id: 'sk-3', name: 'Data Analysis & Reporting', category: 'Technical', level: 'Advanced' },
    { id: 'sk-4', name: 'Cross-functional Collaboration', category: 'Soft Skills', level: 'Expert' },
    { id: 'sk-5', name: 'Stakeholder Communication', category: 'Soft Skills', level: 'Expert' },
    { id: 'sk-6', name: 'Process Optimization', category: 'Professional', level: 'Advanced' },
    { id: 'sk-7', name: 'Microsoft Office Suite (Excel, Word, PowerPoint)', category: 'Tools & Software', level: 'Expert' },
    { id: 'sk-8', name: 'Agile & Scrum Methodologies', category: 'Professional', level: 'Intermediate' },
    { id: 'sk-9', name: 'Quality Assurance & Compliance', category: 'Technical', level: 'Advanced' }
  ],
  education: [
    {
      id: 'edu-lasu',
      institution: 'Lagos State University',
      degree: 'Bachelor of Science (B.Sc.)',
      courseOfStudy: 'Computer Science',
      startDate: '2015',
      endDate: '2019',
      gradeOrHonors: 'Second Class Honours (Upper Division)',
      verified: true,
      notes: 'Official Permanent University Qualification (2015–2019)'
    }
  ],
  certifications: [
    {
      id: 'cert-1',
      name: 'Project Management Professional Foundations',
      issuingOrganization: 'Project Management Institute (PMI) / Coursera',
      issueDate: '2021',
      credentialId: 'PMI-FND-8821'
    },
    {
      id: 'cert-2',
      name: 'Data-Driven Decision Making Certification',
      issuingOrganization: 'Corporate Learning Institute',
      issueDate: '2022',
      credentialId: 'CLI-DDDM-4190'
    }
  ],
  awards: [
    {
      id: 'aw-1',
      title: 'Excellence in Operational Leadership Award',
      issuer: 'Apex Solutions Ltd',
      year: '2023',
      description: 'Awarded for leading process re-engineering and outstanding performance.'
    }
  ],
  languages: [
    { id: 'lang-1', language: 'English', proficiency: 'Native / Bilingual' },
    { id: 'lang-2', language: 'Yoruba', proficiency: 'Native / Bilingual' }
  ],
  updatedAt: new Date().toISOString()
};

export const DEFAULT_SETTINGS: AppSettings = {
  id: 'app_settings',
  aiProvider: 'local', // Intelligent local ATS optimization engine out-of-the-box, or users can input Gemini/OpenAI key
  geminiApiKey: '',
  geminiModel: 'gemini-1.5-flash',
  openaiApiKey: '',
  openaiModel: 'gpt-4o-mini',
  customPromptInstructions: 'Always adhere strictly to the academic rule: Never invent a degree or unverified credential.'
};

// Database Initialization Helper
export async function initializeDatabase(): Promise<void> {
  const existingProfile = await db.profile.get('primary_user');
  if (!existingProfile) {
    await db.profile.put(DEFAULT_PROFILE);
  } else {
    // Enforce immutable permanent requirements even if updated previously
    if (
      existingProfile.fullName !== 'Esther Ariwayo Oluwatobi' ||
      existingProfile.email !== 'estherariwayo5@gmail.com' ||
      existingProfile.primaryUniversity !== 'Lagos State University' ||
      existingProfile.universityStartYear !== '2015' ||
      existingProfile.universityGradYear !== '2019' ||
      !existingProfile.phone || existingProfile.phone.includes('000') ||
      !existingProfile.linkedinUrl || !existingProfile.linkedinUrl.includes('estherariwayo1')
    ) {
      existingProfile.fullName = 'Esther Ariwayo Oluwatobi';
      existingProfile.email = 'estherariwayo5@gmail.com';
      existingProfile.primaryUniversity = 'Lagos State University';
      existingProfile.universityStartYear = '2015';
      existingProfile.universityGradYear = '2019';
      existingProfile.phone = '+2348135926846';
      existingProfile.linkedinUrl = 'https://linkedin.com/in/estherariwayo1';
      await db.profile.put(existingProfile);
    }
  }

  const existingSettings = await db.settings.get('app_settings');
  if (!existingSettings) {
    await db.settings.put(DEFAULT_SETTINGS);
  }
}

// Backup and Restore Helpers
export async function exportDatabaseBackup(): Promise<string> {
  const profile = await db.profile.toArray();
  const documents = await db.documents.toArray();
  const resumes = await db.resumes.toArray();
  const settings = await db.settings.toArray();

  const backupData = {
    app: 'MySmartCV',
    version: 1,
    exportedAt: new Date().toISOString(),
    data: {
      profile,
      documents,
      resumes,
      settings
    }
  };

  return JSON.stringify(backupData, null, 2);
}

export async function importDatabaseBackup(jsonString: string): Promise<boolean> {
  try {
    const parsed = JSON.parse(jsonString);
    if (!parsed.data || parsed.app !== 'MySmartCV') {
      throw new Error('Invalid backup file format');
    }

    if (parsed.data.profile?.length) {
      await db.profile.bulkPut(parsed.data.profile);
    }
    if (parsed.data.documents?.length) {
      await db.documents.bulkPut(parsed.data.documents);
    }
    if (parsed.data.resumes?.length) {
      await db.resumes.bulkPut(parsed.data.resumes);
    }
    if (parsed.data.settings?.length) {
      await db.settings.bulkPut(parsed.data.settings);
    }

    // Re-verify immutable parameters
    await initializeDatabase();
    return true;
  } catch (error) {
    console.error('Backup import error:', error);
    throw error;
  }
}
