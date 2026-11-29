import html2pdf from 'html2pdf.js';
import React from 'react';
import { createRoot } from 'react-dom/client';
import type { GeneratedResume } from '../types';
import { TemplateRenderer } from '../components/ResumeTemplates/TemplateRenderer';

export async function exportResumeToPdf(resume: GeneratedResume, elementId: string = 'resume-preview-document'): Promise<void> {
  const fileName = `${resume.title.replace(/[^a-zA-Z0-9_-]/g, '_')}_${resume.content.fullName.replace(/\s+/g, '_')}.pdf`;

  // Check if preview element is already in DOM
  let targetElement = document.getElementById(elementId);
  let tempContainer: HTMLDivElement | null = null;
  let root: any = null;

  if (!targetElement) {
    // Dynamically mount the resume offscreen so it can be directly downloaded from ANY button
    tempContainer = document.createElement('div');
    tempContainer.style.position = 'fixed';
    tempContainer.style.left = '-9999px';
    tempContainer.style.top = '0';
    tempContainer.style.width = '800px';
    tempContainer.style.backgroundColor = '#ffffff';
    tempContainer.style.zIndex = '-9999';
    document.body.appendChild(tempContainer);

    root = createRoot(tempContainer);
    root.render(React.createElement(TemplateRenderer, { resume }));
    
    // Allow React time to render DOM
    await new Promise((resolve) => setTimeout(resolve, 300));
    targetElement = tempContainer.querySelector('#resume-preview-document') || tempContainer;
  }

  // Options specifically tuned for instant, clean direct download (no print dialog, no print margins)
  const opt = {
    margin: [6, 6, 6, 6] as [number, number, number, number],
    filename: fileName,
    image: { type: 'jpeg' as const, quality: 0.98 },
    html2canvas: {
      scale: 2.5, // High resolution for crisp vector-like text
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
    await html2pdf().set(opt).from(targetElement).save();
  } catch (err: any) {
    console.error('Direct PDF export error:', err);
    throw new Error('PDF direct download failed: ' + (err?.message || err));
  } finally {
    if (tempContainer && document.body.contains(tempContainer)) {
      if (root) {
        root.unmount();
      }
      document.body.removeChild(tempContainer);
    }
  }
}
