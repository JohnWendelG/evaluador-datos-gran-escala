import { jsPDF } from 'jspdf';

const LOGO_PATH = '/assets/logo-consulegis.png';

const COLORS = {
  navy: [15, 23, 42],
  cyan: [8, 145, 178],
  indigo: [79, 70, 229],
  slate: [71, 85, 105],
  lightSlate: [241, 245, 249],
  border: [203, 213, 225],
  emerald: [5, 150, 105],
  rose: [225, 29, 72],
  white: [255, 255, 255],
};

const page = {
  width: 210,
  height: 297,
  margin: 14,
};

const loadImageAsDataUrl = (src) =>
  new Promise((resolve) => {
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;

      const context = canvas.getContext('2d');
      if (!context) {
        resolve(null);
        return;
      }

      context.drawImage(image, 0, 0);
      resolve({
        dataUrl: canvas.toDataURL('image/png'),
        width: image.naturalWidth,
        height: image.naturalHeight,
      });
    };
    image.onerror = () => resolve(null);
    image.src = src;
  });

const addLogoOrFallback = (doc, logo) => {
  doc.setFillColor(...COLORS.white);
  doc.roundedRect(page.margin, 8, 30, 18, 2, 2, 'F');

  if (logo?.dataUrl && logo.width > 0 && logo.height > 0) {
    try {
      const maxWidth = 26;
      const maxHeight = 14;
      const ratio = Math.min(maxWidth / logo.width, maxHeight / logo.height);
      const width = logo.width * ratio;
      const height = logo.height * ratio;

      doc.addImage(
        logo.dataUrl,
        'PNG',
        page.margin + 2 + (maxWidth - width) / 2,
        10 + (maxHeight - height) / 2,
        width,
        height,
      );
      return;
    } catch {
      // Continue with initials if jsPDF cannot process the image data.
    }
  }

  doc.setTextColor(...COLORS.navy);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('LG', page.margin + 10, 20);
};

const addHeader = (doc, evaluation, logo) => {
  doc.setFillColor(...COLORS.navy);
  doc.rect(0, 0, page.width, 34, 'F');

  addLogoOrFallback(doc, logo);

  doc.setTextColor(...COLORS.white);
  doc.setFontSize(15);
  doc.text('Reporte corporativo de evaluacion', 48, 15);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text('Tratamiento de datos personales a gran escala', 48, 22);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text(new Date(evaluation.createdAt).toLocaleString(), 150, 15);
  doc.setFont('helvetica', 'normal');
  doc.text(`ID: ${evaluation.id}`, 150, 22);
};

const addFooter = (doc) => {
  const pageCount = doc.getNumberOfPages();

  for (let i = 1; i <= pageCount; i += 1) {
    doc.setPage(i);
    doc.setDrawColor(...COLORS.border);
    doc.line(page.margin, 284, page.width - page.margin, 284);
    doc.setTextColor(...COLORS.slate);
    doc.setFontSize(8);
    doc.text('Documento generado como soporte interno de cumplimiento.', page.margin, 290);
    doc.text(`Pagina ${i} de ${pageCount}`, 178, 290);
  }
};

const ensureSpace = (doc, y, needed, evaluation, logo) => {
  if (y + needed <= 276) return y;

  doc.addPage();
  addHeader(doc, evaluation, logo);
  return 46;
};

const card = (doc, x, y, w, h, title, value, color = COLORS.navy) => {
  doc.setFillColor(...COLORS.lightSlate);
  doc.setDrawColor(...COLORS.border);
  doc.roundedRect(x, y, w, h, 3, 3, 'FD');
  doc.setTextColor(...COLORS.slate);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text(title.toUpperCase(), x + 5, y + 9);
  doc.setTextColor(...color);
  doc.setFontSize(15);
  doc.text(String(value), x + 5, y + 20);
};

const labelValue = (doc, label, value, x, y, width = 80) => {
  doc.setTextColor(...COLORS.slate);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text(label.toUpperCase(), x, y);
  doc.setTextColor(...COLORS.navy);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(doc.splitTextToSize(value || '-', width), x, y + 6);
};

const sectionTitle = (doc, title, y) => {
  doc.setTextColor(...COLORS.navy);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text(title, page.margin, y);
  doc.setDrawColor(...COLORS.cyan);
  doc.setLineWidth(0.8);
  doc.line(page.margin, y + 3, 58, y + 3);
};

export const exportEvaluationToPdf = async ({ evaluation, threshold }) => {
  const doc = new jsPDF();
  const logo = await loadImageAsDataUrl(LOGO_PATH);
  const organization = evaluation.organization ?? {};
  const isQualified = evaluation.resultCode === 'qualified';
  const resultColor = isQualified ? COLORS.emerald : COLORS.rose;

  addHeader(doc, evaluation, logo);

  let y = 46;
  sectionTitle(doc, 'Resumen ejecutivo', y);
  y += 9;

  doc.setFillColor(...resultColor);
  doc.roundedRect(page.margin, y, page.width - page.margin * 2, 28, 3, 3, 'F');
  doc.setTextColor(...COLORS.white);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text(evaluation.resultLabel, page.margin + 6, y + 12);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text('Resultado destacado del analisis de gran escala', page.margin + 6, y + 20);
  y += 38;

  card(doc, page.margin, y, 56, 28, 'Puntaje', evaluation.score.toFixed(1), COLORS.indigo);
  card(doc, 77, y, 56, 28, 'Umbral', threshold, COLORS.cyan);
  card(
    doc,
    140,
    y,
    56,
    28,
    'Directas',
    evaluation.directSelections.length,
    resultColor,
  );
  y += 42;

  sectionTitle(doc, 'Datos de organizacion', y);
  y += 10;
  labelValue(doc, 'Organizacion', organization.organizationName, page.margin, y, 82);
  labelValue(doc, 'Responsable', organization.responsibleName, 112, y, 82);
  y += 20;
  labelValue(doc, 'Correo', organization.email, page.margin, y, 82);
  labelValue(doc, 'Cargo', organization.position, 112, y, 82);
  y += 20;
  labelValue(doc, 'Fecha de registro', organization.date, page.margin, y, 82);
  labelValue(doc, 'Fecha de reporte', new Date(evaluation.createdAt).toLocaleDateString(), 112, y, 82);
  y += 25;

  sectionTitle(doc, 'Calificacion directa seleccionada', y);
  y += 9;
  doc.setFillColor(...COLORS.lightSlate);
  doc.setDrawColor(...COLORS.border);
  doc.roundedRect(page.margin, y, page.width - page.margin * 2, 20, 3, 3, 'FD');
  doc.setTextColor(...COLORS.navy);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  const directText =
    evaluation.directSelections.length > 0
      ? evaluation.directSelections.join(', ')
      : 'Ninguna opcion directa seleccionada';
  doc.text(doc.splitTextToSize(directText, 170), page.margin + 5, y + 8);
  y += 32;

  y = ensureSpace(doc, y, 40, evaluation, logo);
  sectionTitle(doc, 'Tabla de respuestas', y);
  y += 10;

  doc.setFillColor(...COLORS.navy);
  doc.roundedRect(page.margin, y, page.width - page.margin * 2, 10, 2, 2, 'F');
  doc.setTextColor(...COLORS.white);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('Criterio', page.margin + 4, y + 7);
  doc.text('Respuesta', 92, y + 7);
  doc.text('Puntos', 178, y + 7);
  y += 10;

  evaluation.answersSummary.forEach((item, index) => {
    y = ensureSpace(doc, y, 14, evaluation, logo);
    doc.setFillColor(index % 2 === 0 ? 248 : 255, index % 2 === 0 ? 250 : 255, index % 2 === 0 ? 252 : 255);
    doc.rect(page.margin, y, page.width - page.margin * 2, 13, 'F');
    doc.setDrawColor(...COLORS.border);
    doc.line(page.margin, y + 13, page.width - page.margin, y + 13);
    doc.setTextColor(...COLORS.navy);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.text(doc.splitTextToSize(item.question, 70), page.margin + 4, y + 5);
    doc.setFont('helvetica', 'normal');
    doc.text(doc.splitTextToSize(item.optionLabel, 76), 92, y + 5);
    doc.setFont('helvetica', 'bold');
    doc.text(String(item.points), 181, y + 5);
    y += 13;
  });

  y = ensureSpace(doc, y + 12, 34, evaluation, logo);
  sectionTitle(doc, 'Observaciones', y);
  y += 10;
  doc.setFillColor(255, 251, 235);
  doc.setDrawColor(253, 230, 138);
  doc.roundedRect(page.margin, y, page.width - page.margin * 2, 26, 3, 3, 'FD');
  doc.setTextColor(120, 53, 15);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(
    doc.splitTextToSize(
      'Este reporte documenta el resultado de una herramienta orientativa. Debe complementarse con analisis juridico, evidencias operativas y contexto normativo aplicable.',
      172,
    ),
    page.margin + 5,
    y + 8,
  );

  addFooter(doc);
  doc.save(`evaluacion-gran-escala-${evaluation.id}.pdf`);
};
