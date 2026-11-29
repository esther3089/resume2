import html2pdf from 'html2pdf.js';
import type { GeneratedResume } from '../types';

export async function exportResumeToPdf(resume: GeneratedResume, elementId: string = 'resume-preview-document'): Promise<void> {
  const fileName = `${resume.title.replace(/[^a-zA-Z0-9_-]/g, '_')}_${resume.content.fullName.replace(/\s+/g, '_')}.pdf`;

  // Locate the rendered template in DOM
  const targetElement = document.getElementById(elementId) || document.querySelector('.resume-print-target');
  
  if (!targetElement) {
    throw new Error('Please ensure you are viewing the resume preview before exporting.');
  }

  // Clone node to avoid touching the active DOM or inheriting scale/transform artifacts
  const clone = targetElement.cloneNode(true) as HTMLElement;
  clone.id = 'temp-pdf-export-clone';
  clone.style.width = '210mm';
  clone.style.minHeight = '297mm';
  clone.style.transform = 'none';
  clone.style.margin = '0 auto';
  clone.style.backgroundColor = '#ffffff';
  clone.style.position = 'fixed';
  clone.style.left = '-9999px';
  clone.style.top = '0';
  clone.style.zIndex = '-9999';

  document.body.appendChild(clone);

  // Configure high-resolution crisp output
  const opt = {
    margin: [0, 0, 0, 0] as [number, number, number, number],
    filename: fileName,
    image: { type: 'jpeg' as const, quality: 0.98 },
    html2canvas: {
      scale: 2,
      useCORS: true,
      letterRendering: true,
      scrollY: 0,
      scrollX: 0
    },
    jsPDF: {
      unit: 'mm',
      format: 'a4',
      orientation: 'portrait' as const,
      compress: true
    },
    pagebreak: {
      mode: ['avoid-all', 'css', 'legacy']
    }
  };

  try {
    await html2pdf().set(opt).from(clone).save();
  } catch (err: any) {
    console.error('html2pdf direct save failed:', err);
    throw new Error('PDF export failed: ' + (err?.message || err));
  } finally {
    if (document.body.contains(clone)) {
      document.body.removeChild(clone);
    }
  }
}
