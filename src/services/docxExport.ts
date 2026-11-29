import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  BorderStyle
} from 'docx';
import { saveAs } from 'file-saver';
import type { GeneratedResume } from '../types';

function resolvePositionFileName(resume: GeneratedResume): string {
  let position = (resume.jobTitle || '').trim();
  if (!position || /^target\s*(position|role)/i.test(position)) {
    if (resume.title && !/^target/i.test(resume.title)) {
      position = resume.title.split('-')[0].replace(/resume/i, '').trim();
    }
    if (!position || /^target/i.test(position)) {
      if (resume.jobDescription) {
        const firstLine = resume.jobDescription.trim().split('\n')[0].replace(/^(job title|role|position|seeking a|seeking an|hiring a|hiring an|we are looking for a|we are looking for an):?\s*/i, '').trim();
        if (firstLine.length > 2 && firstLine.length < 50 && !/^target/i.test(firstLine)) {
          position = firstLine;
        }
      }
    }
  }
  if (!position || /^target/i.test(position)) {
    position = 'Operations_Specialist';
  }
  return position.replace(/[^a-zA-Z0-9]/g, '_').replace(/_+/g, '_').replace(/^_|_$/g, '');
}

export async function exportResumeToDocx(resume: GeneratedResume): Promise<void> {
  const content = resume.content;

  // Build document paragraphs
  const docChildren: any[] = [];

  // Header: Full Name
  docChildren.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 120 },
      children: [
        new TextRun({
          text: content.fullName.toUpperCase(),
          bold: true,
          size: 32, // 16pt
          color: '0F172A', // Slate 900
          font: 'Calibri'
        })
      ]
    })
  );

  // Subheader: Contact details
  const contactParts = [
    content.email,
    content.phone,
    content.location,
    content.links?.linkedin
  ].filter(Boolean);

  docChildren.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 240 },
      children: [
        new TextRun({
          text: contactParts.join('  |  '),
          size: 20, // 10pt
          color: '475569',
          font: 'Calibri'
        })
      ]
    })
  );

  // Helper for section headings
  const createSectionHeading = (title: string) => {
    return new Paragraph({
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 240, after: 120 },
      border: {
        bottom: {
          color: '1E3A8A', // Deep navy
          space: 4,
          style: BorderStyle.SINGLE,
          size: 12
        }
      },
      children: [
        new TextRun({
          text: title.toUpperCase(),
          bold: true,
          size: 22, // 11pt
          color: '1E3A8A',
          font: 'Calibri'
        })
      ]
    });
  };

  // 1. Professional Summary
  if (content.professionalSummary) {
    docChildren.push(createSectionHeading('Professional Summary'));
    docChildren.push(
      new Paragraph({
        spacing: { after: 200, line: 276 },
        children: [
          new TextRun({
            text: content.professionalSummary,
            size: 20,
            font: 'Calibri'
          })
        ]
      })
    );
  }

  // 2. Core Competencies & Skills
  if (content.skillsByCategory && content.skillsByCategory.length > 0) {
    docChildren.push(createSectionHeading('Core Competencies & Skills'));

    content.skillsByCategory.forEach(cat => {
      docChildren.push(
        new Paragraph({
          spacing: { after: 100 },
          children: [
            new TextRun({
              text: `${cat.category}: `,
              bold: true,
              size: 20,
              font: 'Calibri',
              color: '1E293B'
            }),
            new TextRun({
              text: cat.skills.join(', '),
              size: 20,
              font: 'Calibri'
            })
          ]
        })
      );
    });
  }

  // 3. Professional Experience
  if (content.workExperience && content.workExperience.length > 0) {
    docChildren.push(createSectionHeading('Professional Experience'));

    content.workExperience.forEach(exp => {
      // Job title and company row
      docChildren.push(
        new Paragraph({
          spacing: { before: 140, after: 60 },
          children: [
            new TextRun({
              text: exp.title,
              bold: true,
              size: 21,
              font: 'Calibri',
              color: '0F172A'
            }),
            new TextRun({
              text: ` — ${exp.company}`,
              size: 21,
              font: 'Calibri',
              color: '1E3A8A'
            }),
            new TextRun({
              text: `\t${exp.startDate} – ${(!exp.endDate || exp.endDate.toLowerCase() === 'present' || exp.current) ? '2024-08' : exp.endDate}${exp.location ? ` | ${exp.location}` : ''}`,
              size: 19,
              font: 'Calibri',
              color: '64748B'
            })
          ]
        })
      );

      // Bullets
      exp.bullets.forEach(b => {
        docChildren.push(
          new Paragraph({
            bullet: { level: 0 },
            spacing: { after: 60, line: 260 },
            children: [
              new TextRun({
                text: b,
                size: 20,
                font: 'Calibri'
              })
            ]
          })
        );
      });
    });
  }

  // 4. Education (Permanent Anchor: Lagos State University 2015–2019)
  if (content.education && content.education.length > 0) {
    docChildren.push(createSectionHeading('Education & Academic Background'));

    content.education.forEach(edu => {
      docChildren.push(
        new Paragraph({
          spacing: { before: 120, after: 60 },
          children: [
            new TextRun({
              text: `${edu.degree} in ${edu.fieldOfStudy}`,
              bold: true,
              size: 21,
              font: 'Calibri',
              color: '0F172A'
            }),
            new TextRun({
              text: ` — ${edu.institution}`,
              size: 21,
              font: 'Calibri',
              color: '1E3A8A'
            }),
            new TextRun({
              text: `\t${edu.startDate} – ${edu.endDate}`,
              size: 19,
              font: 'Calibri',
              color: '64748B'
            })
          ]
        })
      );

      if (edu.details && edu.details.length > 0) {
        edu.details.forEach(d => {
          docChildren.push(
            new Paragraph({
              bullet: { level: 0 },
              spacing: { after: 40 },
              children: [
                new TextRun({
                  text: d,
                  size: 19,
                  font: 'Calibri',
                  color: '475569'
                })
              ]
            })
          );
        });
      }
    });
  }

  // 5. Certifications & Professional Training
  if (content.certifications && content.certifications.length > 0) {
    docChildren.push(createSectionHeading('Certifications & Professional Development'));

    content.certifications.forEach(cert => {
      docChildren.push(
        new Paragraph({
          bullet: { level: 0 },
          spacing: { after: 60 },
          children: [
            new TextRun({
              text: cert.name,
              bold: true,
              size: 20,
              font: 'Calibri'
            }),
            new TextRun({
              text: ` | ${cert.issuer} (${cert.date})`,
              size: 20,
              font: 'Calibri',
              color: '475569'
            })
          ]
        })
      );
    });
  }

  // 6. Awards & Achievements
  if (content.achievements && content.achievements.length > 0) {
    docChildren.push(createSectionHeading('Awards & Honors'));

    content.achievements.forEach(ach => {
      docChildren.push(
        new Paragraph({
          bullet: { level: 0 },
          spacing: { after: 60 },
          children: [
            new TextRun({
              text: ach,
              size: 20,
              font: 'Calibri'
            })
          ]
        })
      );
    });
  }

  // 7. Languages
  if (content.languages && content.languages.length > 0) {
    docChildren.push(createSectionHeading('Languages'));

    docChildren.push(
      new Paragraph({
        spacing: { after: 120 },
        children: [
          new TextRun({
            text: content.languages.map(l => `${l.language} (${l.proficiency})`).join('  •  '),
            size: 20,
            font: 'Calibri'
          })
        ]
      })
    );
  }

  // Create Word document object
  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: 720,    // 0.5 inch
              right: 720,
              bottom: 720,
              left: 720
            }
          }
        },
        children: docChildren
      }
    ]
  });

  // Pack into Blob and trigger cross-platform download
  const blob = await Packer.toBlob(doc);
  const cleanPosition = resolvePositionFileName(resume);
  const cleanName = (resume.content?.fullName || 'Esther_Ariwayo_Oluwatobi').trim().replace(/[^a-zA-Z0-9]/g, '_').replace(/_+/g, '_').replace(/^_|_$/g, '');
  const fileName = `${cleanPosition}_${cleanName}.docx`;

  saveAs(blob, fileName);
}
