import html2canvas from 'html2canvas-pro';
import { jsPDF } from 'jspdf';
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

export async function exportResumeToPdf(resume: GeneratedResume, elementId: string = 'resume-preview-document'): Promise<void> {
  // Format filename with clean position and legal name: e.g. Operations_Analyst_Esther_Ariwayo_Oluwatobi.pdf
  const cleanPosition = resolvePositionFileName(resume);
  const cleanName = (resume.content?.fullName || 'Esther_Ariwayo_Oluwatobi').trim().replace(/[^a-zA-Z0-9]/g, '_').replace(/_+/g, '_').replace(/^_|_$/g, '');
  const fileName = `${cleanPosition}_${cleanName}.pdf`;

  // Find preview element
  const targetElement = document.getElementById(elementId) || document.querySelector('.resume-print-target');
  if (!targetElement) {
    throw new Error('Please ensure you are viewing the resume preview before exporting.');
  }

  // Clone node offscreen with exact printable A4 dimensions to ensure razor-sharp formatting
  const clone = targetElement.cloneNode(true) as HTMLElement;
  clone.id = 'temp-pdf-export-clone';
  clone.style.width = '794px'; // 210mm at 96 DPI
  clone.style.minHeight = '1123px'; // 297mm at 96 DPI
  clone.style.boxSizing = 'border-box';
  clone.style.transform = 'none';
  clone.style.margin = '0 auto';
  clone.style.backgroundColor = '#ffffff';
  clone.style.position = 'fixed';
  clone.style.left = '-9999px';
  clone.style.top = '0';
  clone.style.zIndex = '-9999';

  document.body.appendChild(clone);

  try {
    const canvas = await html2canvas(clone, {
      scale: 2, // 2x crispness
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
      windowWidth: 794
    });

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true
    });

    const pdfWidth = 210;
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    // Single-page or multi-page handling without layout scatter
    if (pdfHeight <= 297) {
      const imgData = canvas.toDataURL('image/jpeg', 0.98);
      pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight, undefined, 'FAST');
    } else {
      // Clean page slicing
      const pageCanvas = document.createElement('canvas');
      const ctx = pageCanvas.getContext('2d');
      const pageHeightPx = Math.floor((297 * canvas.width) / pdfWidth);
      pageCanvas.width = canvas.width;
      pageCanvas.height = pageHeightPx;

      let sourceY = 0;
      let isFirstPage = true;

      while (sourceY < canvas.height) {
        if (!isFirstPage) {
          pdf.addPage();
        }

        if (ctx) {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, pageCanvas.width, pageCanvas.height);
          const currentHeight = Math.min(pageHeightPx, canvas.height - sourceY);
          ctx.drawImage(
            canvas,
            0, sourceY, canvas.width, currentHeight,
            0, 0, canvas.width, currentHeight
          );
          const pageImgData = pageCanvas.toDataURL('image/jpeg', 0.98);
          pdf.addImage(pageImgData, 'JPEG', 0, 0, pdfWidth, 297, undefined, 'FAST');
        }

        sourceY += pageHeightPx;
        isFirstPage = false;
      }
    }

    // Direct, immediate file save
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
