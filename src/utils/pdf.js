import { jsPDF } from 'jspdf';

const LOGO_PATH = '/assets/logo-consulegis.png';
const COLORS = {
  navy: [15, 23, 42], cyan: [8, 145, 178], slate: [71, 85, 105],
  light: [241, 245, 249], border: [203, 213, 225], white: [255, 255, 255],
  low: [5, 150, 105], medium: [217, 119, 6], high: [234, 88, 12], critical: [225, 29, 72],
};
const PAGE = { width: 210, height: 297, margin: 14, contentBottom: 278 };

const loadImageAsDataUrl = (src) => new Promise((resolve) => {
  const image = new Image();
  image.onload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    const context = canvas.getContext('2d');
    if (!context) return resolve(null);
    context.drawImage(image, 0, 0);
    return resolve({ dataUrl: canvas.toDataURL('image/png'), width: image.naturalWidth, height: image.naturalHeight });
  };
  image.onerror = () => resolve(null);
  image.src = src;
});

const addLogo = (doc, logo) => {
  doc.setFillColor(...COLORS.white);
  doc.roundedRect(PAGE.margin, 8, 30, 18, 2, 2, 'F');
  if (logo?.dataUrl) {
    const ratio = Math.min(26 / logo.width, 14 / logo.height);
    const width = logo.width * ratio;
    const height = logo.height * ratio;
    try {
      doc.addImage(logo.dataUrl, 'PNG', PAGE.margin + 2 + (26 - width) / 2, 10 + (14 - height) / 2, width, height);
      return;
    } catch { /* Use fallback initials. */ }
  }
  doc.setTextColor(...COLORS.navy);
  doc.setFont('helvetica', 'bold');
  doc.text('LG', PAGE.margin + 10, 20);
};

const addHeader = (doc, evaluation, logo) => {
  doc.setFillColor(...COLORS.navy);
  doc.rect(0, 0, PAGE.width, 34, 'F');
  addLogo(doc, logo);
  doc.setTextColor(...COLORS.white);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text('Reporte de Evaluacion de Riesgo', 48, 14);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text('de Supervision SPDP', 48, 21);
  doc.setFontSize(8);
  doc.text(new Date(evaluation.createdAt).toLocaleString(), 150, 14);
  doc.text(`ID: ${evaluation.id}`, 150, 21);
};

const addFooter = (doc) => {
  const count = doc.getNumberOfPages();
  for (let pageNumber = 1; pageNumber <= count; pageNumber += 1) {
    doc.setPage(pageNumber);
    doc.setDrawColor(...COLORS.border);
    doc.line(PAGE.margin, 284, PAGE.width - PAGE.margin, 284);
    doc.setTextColor(...COLORS.slate);
    doc.setFontSize(8);
    doc.text('Documento orientativo para soporte interno de cumplimiento.', PAGE.margin, 290);
    doc.text(`Pagina ${pageNumber} de ${count}`, 178, 290);
  }
};

const ensureSpace = (doc, y, height, evaluation, logo) => {
  if (y + height <= PAGE.contentBottom) return y;
  doc.addPage();
  addHeader(doc, evaluation, logo);
  return 44;
};

const sectionTitle = (doc, title, y) => {
  doc.setTextColor(...COLORS.navy);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text(title, PAGE.margin, y);
  doc.setDrawColor(...COLORS.cyan);
  doc.line(PAGE.margin, y + 3, 62, y + 3);
};

const labelValue = (doc, label, value, x, y, width = 80) => {
  doc.setTextColor(...COLORS.slate);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text(label.toUpperCase(), x, y);
  doc.setTextColor(...COLORS.navy);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(doc.splitTextToSize(value || '-', width), x, y + 6);
};

export const exportEvaluationToPdf = async ({ evaluation }) => {
  const doc = new jsPDF();
  const logo = await loadImageAsDataUrl(LOGO_PATH);
  const organization = evaluation.organization ?? {};
  const riskColor = COLORS[evaluation.riskLevel] ?? COLORS.low;
  addHeader(doc, evaluation, logo);

  let y = 45;
  sectionTitle(doc, 'Resumen ejecutivo', y);
  y += 9;
  const descriptionLines = doc.splitTextToSize(evaluation.riskDescription || '-', 170);
  const summaryHeight = 25 + descriptionLines.length * 4;
  doc.setFillColor(...riskColor);
  doc.roundedRect(PAGE.margin, y, PAGE.width - PAGE.margin * 2, summaryHeight, 3, 3, 'F');
  doc.setTextColor(...COLORS.white);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text(evaluation.riskLabel, PAGE.margin + 6, y + 11);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(descriptionLines, PAGE.margin + 6, y + 19);
  y += summaryHeight + 7;

  doc.setFillColor(...COLORS.light);
  doc.setDrawColor(...COLORS.border);
  doc.roundedRect(PAGE.margin, y, 86, 22, 3, 3, 'FD');
  doc.roundedRect(110, y, 86, 22, 3, 3, 'FD');
  labelValue(doc, 'Puntaje total', `${evaluation.score} / ${evaluation.maxScore}`, PAGE.margin + 5, y + 7, 75);
  labelValue(doc, 'Nivel de riesgo', evaluation.riskLabel, 115, y + 7, 75);
  y += 34;

  sectionTitle(doc, 'Datos de organizacion', y);
  y += 10;
  labelValue(doc, 'Organizacion', organization.organizationName, PAGE.margin, y, 82);
  labelValue(doc, 'Responsable', organization.responsibleName, 112, y, 82);
  y += 18;
  labelValue(doc, 'Correo', organization.email, PAGE.margin, y, 82);
  labelValue(doc, 'Cargo', organization.position, 112, y, 82);
  y += 18;
  labelValue(doc, 'Fecha', organization.date, PAGE.margin, y, 82);
  labelValue(doc, 'Fecha de reporte', new Date(evaluation.createdAt).toLocaleDateString(), 112, y, 82);
  y += 24;

  y = ensureSpace(doc, y, 28, evaluation, logo);
  sectionTitle(doc, 'Factores de riesgo identificados', y);
  y += 9;
  const factorText = evaluation.riskFactors?.length
    ? evaluation.riskFactors.map((factor) => `• ${factor}`).join('\n')
    : 'No se identificaron factores de atencion elevada.';
  const factorLines = doc.splitTextToSize(factorText, 170);
  const factorHeight = Math.max(16, factorLines.length * 5 + 8);
  doc.setFillColor(...COLORS.light);
  doc.setDrawColor(...COLORS.border);
  doc.roundedRect(PAGE.margin, y, PAGE.width - PAGE.margin * 2, factorHeight, 3, 3, 'FD');
  doc.setTextColor(...COLORS.navy);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(factorLines, PAGE.margin + 5, y + 7);
  y += factorHeight + 12;

  y = ensureSpace(doc, y, 28, evaluation, logo);
  sectionTitle(doc, 'Respuestas por criterio', y);
  y += 9;
  for (const item of evaluation.answersSummary ?? []) {
    const criterionLines = doc.splitTextToSize(item.criterion ?? item.question, 67);
    const answerLines = doc.splitTextToSize(item.optionLabel, 82);
    const rowHeight = Math.max(14, Math.max(criterionLines.length, answerLines.length) * 4 + 7);
    y = ensureSpace(doc, y, rowHeight, evaluation, logo);
    doc.setFillColor(...COLORS.light);
    doc.setDrawColor(...COLORS.border);
    doc.rect(PAGE.margin, y, PAGE.width - PAGE.margin * 2, rowHeight, 'FD');
    doc.setTextColor(...COLORS.navy);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'bold');
    doc.text(criterionLines, PAGE.margin + 4, y + 6);
    doc.setFont('helvetica', 'normal');
    doc.text(answerLines, 88, y + 6);
    doc.setFont('helvetica', 'bold');
    doc.text(String(item.points), 184, y + 6);
    y += rowHeight;
  }

  y = ensureSpace(doc, y + 12, 38, evaluation, logo);
  sectionTitle(doc, 'Nota legal orientativa', y);
  y += 9;
  const legalText = 'Este reporte es una herramienta orientativa para identificar factores de exposicion regulatoria. No determina ni predice una fiscalizacion por la SPDP, no constituye opinion legal vinculante y debe complementarse con analisis juridico, evidencia operativa y el contexto normativo aplicable.';
  const legalLines = doc.splitTextToSize(legalText, 170);
  doc.setFillColor(255, 251, 235);
  doc.setDrawColor(253, 230, 138);
  doc.roundedRect(PAGE.margin, y, PAGE.width - PAGE.margin * 2, legalLines.length * 5 + 9, 3, 3, 'FD');
  doc.setTextColor(120, 53, 15);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(legalLines, PAGE.margin + 5, y + 7);

  addFooter(doc);
  doc.save(`reporte-riesgo-supervision-spdp-${evaluation.id}.pdf`);
};
