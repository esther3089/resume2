import html2canvas from 'html2canvas-pro';
import { jsPDF } from 'jspdf';
import { saveAs } from 'file-saver';
import type { GeneratedResume } from '../types';

export async function exportResumeToPdf(resume: GeneratedResume, elementId: string = 'resume-preview-document'): Promise<void> {
  const fileName = `${resume.title.replace(/[^a-zA-Z0-9_-]/g, '_')}_${resume.content.fullName.replace(/\s+/g, '_')}.pdf`;

  // Find preview element
  const targetElement = document.getElementById(elementId) || document.querySelector('.resume-print-target');
  if (!targetElement) {
    throw new Error('Please ensure you are viewing the resume preview before exporting.');
  }

  // Clone node offscreen with explicit fixed dimensions to avoid viewport or zoom artifacts
  const clone = targetElement.cloneNode(true) as HTMLElement;
  clone.id = 'temp-pdf-export-clone';
  clone.style.width = '794px'; // 210mm at 96 DPI
  clone.style.minHeight = '1123px'; // 297mm at 96 DPI
  clone.style.maxWidth = '794px';
  clone.style.transform = 'none';
  clone.style.margin = '0 auto';
  clone.style.backgroundColor = '#ffffff';
  clone.style.position = 'fixed';
  clone.style.left = '-9999px';
  clone.style.top = '0';
  clone.style.zIndex = '-9999';

  document.body.appendChild(clone);

  try {
    // html2canvas-pro natively supports Tailwind v4 modern color functions (oklch, color-mix, etc.)
    const canvas = await html2canvas(clone, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
      windowWidth: 794
    });

    const imgData = canvas.toDataURL('image/jpeg', 0.98);
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true
    });

    const pdfWidth = 210;
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    // Render image to PDF page(s)
    let heightLeft = pdfHeight;
    let position = 0;
    const pageHeight = 297;

    pdf.addImage(imgData, 'JPEG', 0, position, pdfWidth, pdfHeight, undefined, 'FAST');
    heightLeft -= pageHeight;

    while (heightLeft > 5) {
      position = heightLeft - pdfHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'JPEG', 0, position, pdfWidth, pdfHeight, undefined, 'FAST');
      heightLeft -= pageHeight;
    }

    // Direct, reliable file download via file-saver (works 100% on mobile and desktop)
    const pdfBlob = pdf.output('blob');
    saveAs(pdfBlob, fileName);
  } catch (err: any) {
    console.error('PDF export error:', err);
    throw new Error('PDF export failed: ' + (err?.message || err));
  } finally {
    if (document.body.contains(clone)) {
      document.body.removeChild(clone);
    }
  }
}
