import {
  CHAPTERS,
  CONCORDANCE_TERMS,
  PRECEDENT_AUTHORITIES,
  RESEARCH_METADATA,
  Chapter,
} from '../data/thesisContent';
import { CASE_ANALYSES } from '../data/caseAnalyses';

export type ExportScope = 'current-chapter' | 'all-chapters' | 'dockets' | 'complete-edition';
export type ExportFormat = 'html' | 'markdown' | 'json';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatHtmlDemopocrisy(str: string): string {
  return escapeHtml(str).replace(/\b(demo)(pocrisy)\b/gi, '$1<em>$2</em>');
}

function triggerDownload(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  setTimeout(() => {
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, 250);
}

function renderChapterHtml(chap: Chapter): string {
  const sectionsHtml = chap.sections
    .map((sec) => {
      const paragraphsHtml = sec.paragraphs
        .map((p, idx) => `<p class="${idx === 0 ? 'lead-para' : ''}">${formatHtmlDemopocrisy(p)}</p>`)
        .join('\n');

      const calloutHtml = sec.callout
        ? `<blockquote class="callout">
            <div class="callout-title">${formatHtmlDemopocrisy(sec.callout.title)}${
            sec.callout.citation ? ` <span class="citation">${escapeHtml(sec.callout.citation)}</span>` : ''
          }</div>
            <p>${formatHtmlDemopocrisy(sec.callout.text)}</p>
          </blockquote>`
        : '';

      const tableHtml = sec.table
        ? `<div class="table-wrap">
            <div class="table-caption">${formatHtmlDemopocrisy(sec.table.caption)}</div>
            <table>
              <thead>
                <tr>${sec.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr>
              </thead>
              <tbody>
                ${sec.table.rows
                  .map(
                    (row) =>
                      `<tr>${row.map((cell) => `<td>${formatHtmlDemopocrisy(cell)}</td>`).join('')}</tr>`
                  )
                  .join('\n')}
              </tbody>
            </table>
          </div>`
        : '';

      return `<section>
        <h3>${formatHtmlDemopocrisy(sec.title)}</h3>
        ${paragraphsHtml}
        ${calloutHtml}
        ${tableHtml}
      </section>`;
    })
    .join('\n');

  const marginaliaHtml =
    chap.marginalia.length > 0
      ? `<aside class="footnotes">
          <h4>Critical Apparatus &amp; Marginalia</h4>
          <ol>
            ${chap.marginalia
              .map(
                (m) =>
                  `<li><strong>“${formatHtmlDemopocrisy(m.anchorText)}”</strong> — <em>${escapeHtml(m.author)}</em>${
                    m.pageRef ? ` (${escapeHtml(m.pageRef)})` : ''
                  }: ${formatHtmlDemopocrisy(m.note)}</li>`
              )
              .join('\n')}
          </ol>
        </aside>`
      : '';

  return `<article class="chapter-block">
    <div class="kicker">CHAPTER ${escapeHtml(chap.romanNumeral)} · ${escapeHtml(chap.epistemicLayer)}</div>
    <h2>${formatHtmlDemopocrisy(chap.title)}</h2>
    ${chap.germanSubtitle ? `<p class="german-sub">[${escapeHtml(chap.germanSubtitle)}]</p>` : ''}
    <p class="deck">${formatHtmlDemopocrisy(chap.summaryDeck)}</p>
    ${sectionsHtml}
    ${marginaliaHtml}
  </article>`;
}

function renderCaseAnalysesHtml(): string {
  const casesHtml = CASE_ANALYSES.map((ca) => {
    const execHtml = ca.executiveSummary.map((p) => `<p>${formatHtmlDemopocrisy(p)}</p>`).join('\n');
    const timelineHtml = ca.timeline
      .map(
        (ev) =>
          `<li><strong>[${escapeHtml(ev.timestamp)}] ${escapeHtml(ev.title)}</strong> <em>(${escapeHtml(ev.category)})</em>: ${formatHtmlDemopocrisy(ev.description)}</li>`
      )
      .join('\n');
    const narrativeHtml = ca.narrativeSections
      .map(
        (sec) => `<div class="narrative-sec">
          <h4>${escapeHtml(sec.number)}. ${escapeHtml(sec.title)}</h4>
          ${sec.paragraphs.map((p) => `<p>${formatHtmlDemopocrisy(p)}</p>`).join('\n')}
        </div>`
      )
      .join('\n');
    const citationsHtml = ca.citations
      .map(
        (c) =>
          `<li><strong>[${c.index}] ${escapeHtml(c.authority)}</strong> — ${escapeHtml(c.notes)}</li>`
      )
      .join('\n');

    return `<div class="case-block">
      <div class="kicker">DOSSIER ${escapeHtml(ca.orderLabel)} · CASE NO. ${escapeHtml(ca.caseNumber)} · D = ${ca.discrepancyScore}/100</div>
      <h3>${escapeHtml(ca.title)}</h3>
      <p class="meta-line"><strong>Court:</strong> ${escapeHtml(ca.jurisdiction)} &nbsp;|&nbsp; <strong>Judge:</strong> ${escapeHtml(ca.presidingJudge)} &nbsp;|&nbsp; <strong>Custody:</strong> ${escapeHtml(ca.custodyDates)} &nbsp;|&nbsp; <strong>Disposition:</strong> ${escapeHtml(ca.finalDisposition)}</p>
      <p class="pipeline"><strong>Operational Pipeline:</strong> ${escapeHtml(ca.operationalPipeline)}</p>
      <p><strong>Governing Federal Precedents:</strong> ${ca.governingFederalPrecedents.map(escapeHtml).join('; ')}</p>
      <p><strong>Prescribed Statutory Reforms:</strong> ${ca.prescribedStatutoryReforms.map(escapeHtml).join('; ')}</p>
      <h4>Executive Case Summary</h4>
      ${execHtml}
      <h4>Chronological Timeline of Events</h4>
      <ul>${timelineHtml}</ul>
      ${narrativeHtml}
      <h4>Citations &amp; Legal Authorities</h4>
      <ol>${citationsHtml}</ol>
    </div>`;
  }).join('\n');

  return `<section class="dockets-section">
    <div class="kicker">EMPIRICAL SUBSTRATE · NINE-DOSSIER CASE ANALYSES</div>
    <h2>King County Judicial Proceedings (2021–2026)</h2>
    ${casesHtml}
  </section>`;
}

export function buildHtmlDocument(scope: ExportScope, activeChapterIndex: number): string {
  let bodyContent = '';
  let scopeTitle = 'Complete Comprehensive Edition (Vol. I)';

  if (scope === 'current-chapter') {
    const chap = CHAPTERS[activeChapterIndex] || CHAPTERS[0];
    scopeTitle = `Chapter ${chap.number}: ${chap.title}`;
    bodyContent = renderChapterHtml(chap);
  } else if (scope === 'all-chapters') {
    scopeTitle = 'Monograph Essays (Chapters I–VIII)';
    bodyContent = CHAPTERS.map(renderChapterHtml).join('\n');
  } else if (scope === 'dockets') {
    scopeTitle = 'Nine-Dossier Case Analyses (2021–2026)';
    bodyContent = renderCaseAnalysesHtml();
  } else {
    scopeTitle = 'Complete Comprehensive Edition Volume I (Monograph, Case Analyses & Apparatus)';
    const chaptersHtml = CHAPTERS.map(renderChapterHtml).join('\n');
    const docketsHtml = renderCaseAnalysesHtml();
    const concordanceHtml = `<section class="appendix">
      <div class="kicker">CRITICAL APPARATUS</div>
      <h2>Concordance Glossary &amp; Governing Precedents</h2>
      <ul>
        ${CONCORDANCE_TERMS.map(
          (t) => `<li><strong>${formatHtmlDemopocrisy(t.term)}</strong> (${escapeHtml(t.category)}, ${t.count} occurrences): ${formatHtmlDemopocrisy(t.definition)}</li>`
        ).join('\n')}
      </ul>
      <h3>Governing Precedent Citator</h3>
      <ul>
        ${PRECEDENT_AUTHORITIES.map(
          (p) => `<li><strong>${escapeHtml(p.caseName)}</strong>, ${escapeHtml(p.citation)} [${escapeHtml(p.axis)}]: ${escapeHtml(p.rule)}</li>`
        ).join('\n')}
      </ul>
    </section>`;
    bodyContent = `${chaptersHtml}\n${docketsHtml}\n${concordanceHtml}`;
  }

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(RESEARCH_METADATA.monographTitle)} — ${escapeHtml(scopeTitle)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Instrument+Sans:wght@500;600;700&family=Playfair+Display:ital,wght@0,400..700;1,400..700&family=STIX+Two+Text:ital,wght@0,400..600;1,400..600&display=swap" rel="stylesheet" />
  <style>
    @font-face {
      font-family: "Freight Display";
      src: local("Freight Display"), local("FreightDisplay"), local("Freight Display Pro"), local("FreightDisplayPro-Book");
      font-weight: 400;
      font-style: normal;
    }
    @font-face {
      font-family: "Freight Display";
      src: local("Freight Display Medium"), local("FreightDisplay-Medium"), local("Freight Display Pro Medium"), local("FreightDisplayPro-Medium");
      font-weight: 500;
      font-style: normal;
    }
    @font-face {
      font-family: "Freight Display";
      src: local("Freight Display Medium Italic"), local("FreightDisplay-MediumItalic"), local("Freight Display Pro Medium Italic"), local("FreightDisplayPro-MediumItalic");
      font-weight: 500;
      font-style: italic;
    }
    @font-face {
      font-family: "Rhymes";
      src: local("Rhymes Regular"), local("Rhymes-Regular"), local("RhymesText-Regular"), local("Rhymes Display Regular");
      font-weight: 400;
      font-style: normal;
    }
    @font-face {
      font-family: "Rhymes";
      src: local("Rhymes Italic"), local("Rhymes-Italic"), local("RhymesText-Italic"), local("Rhymes Display Italic");
      font-weight: 400;
      font-style: italic;
    }
    @font-face {
      font-family: "Rhymes";
      src: local("Rhymes Medium"), local("Rhymes-Medium"), local("RhymesText-Medium"), local("Rhymes Display Medium");
      font-weight: 500;
      font-style: normal;
    }
    @font-face {
      font-family: "Rhymes";
      src: local("Rhymes Medium Italic"), local("Rhymes-MediumItalic"), local("RhymesText-MediumItalic"), local("Rhymes Display Medium Italic");
      font-weight: 500;
      font-style: italic;
    }
    @page { size: letter; margin: 0.85in; }
    body {
      font-family: "Rhymes", "STIX Two Text", Georgia, serif;
      font-weight: 400;
      background: #edece8;
      color: #222a36;
      max-width: 780px;
      margin: 0 auto;
      padding: 40px 28px;
      line-height: 1.72;
      font-size: 11.5pt;
    }
    .print-toolbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 10px 14px;
      margin-bottom: 28px;
      border: 1px solid #222a36;
      background: #ffffff;
      font-family: "Instrument Sans", sans-serif;
      font-size: 12px;
      gap: 12px;
    }
    .print-toolbar button {
      background: #222a36;
      color: #ffffff;
      border: none;
      padding: 6px 14px;
      font-family: "Instrument Sans", sans-serif;
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      cursor: pointer;
      white-space: nowrap;
    }
    @media print {
      .print-toolbar { display: none; }
      body { background: #ffffff; padding: 0; max-width: none; }
    }
    .title-page {
      text-align: center;
      border: 1px solid #222a36;
      background: #ffffff;
      padding: 36px 28px;
      margin-bottom: 40px;
    }
    .edition {
      font-family: "Instrument Sans", sans-serif;
      color: #c3715f;
      text-transform: uppercase;
      letter-spacing: 0.14em;
      font-size: 8.5pt;
      font-weight: 600;
    }
    h1, h2, h3 {
      font-family: "Freight Display", "Playfair Display", Georgia, serif;
      color: #222a36;
      font-weight: 500;
    }
    h1 { font-size: 32pt; margin: 10px 0 6px; letter-spacing: -0.015em; }
    h2 { font-size: 19pt; margin-top: 28px; border-bottom: 1px solid #222a36; padding-bottom: 6px; }
    h3 { font-size: 14.5pt; margin-top: 20px; }
    h1 em, h2 em, h3 em { font-weight: 500; font-style: italic; }
    h4 { font-family: "Instrument Sans", sans-serif; color: rgba(34,42,54,0.7); text-transform: uppercase; letter-spacing: 0.12em; font-size: 9pt; margin-top: 18px; }
    .kicker { font-family: "Instrument Sans", sans-serif; color: #c3715f; font-size: 8.5pt; text-transform: uppercase; letter-spacing: 0.14em; font-weight: 600; margin-top: 20px; }
    .german-sub { font-style: italic; color: rgba(34,42,54,0.7); font-size: 10.5pt; margin-top: -4px; }
    .deck { font-style: italic; border-top: 1px solid rgba(34,42,54,0.25); border-bottom: 1px solid rgba(34,42,54,0.25); padding: 10px 14px; background: #ffffff; margin: 14px 0 18px; }
    p { text-align: justify; margin: 0 0 12px; }
    .callout { border: 1px solid rgba(34,42,54,0.25); border-left: 3px solid #c3715f; background: #ffffff; padding: 12px 16px; margin: 18px 0; }
    .callout-title { font-family: "Instrument Sans", sans-serif; font-size: 9pt; text-transform: uppercase; letter-spacing: 0.1em; color: #c3715f; font-weight: 600; margin-bottom: 6px; }
    .citation { color: rgba(34,42,54,0.7); font-family: "IBM Plex Mono", monospace; font-size: 8.5pt; }
    table { width: 100%; border-collapse: collapse; margin: 14px 0 22px; font-size: 9.5pt; }
    th, td { border: 1px solid rgba(34,42,54,0.25); padding: 6px 8px; text-align: left; vertical-align: top; }
    th { background: rgba(156,196,255,0.35); color: #222a36; border-bottom: 1.5px solid #222a36; font-family: "Instrument Sans", sans-serif; font-size: 8.5pt; text-transform: uppercase; letter-spacing: 0.08em; }
    .table-caption { font-family: "Instrument Sans", sans-serif; font-size: 9pt; text-transform: uppercase; letter-spacing: 0.1em; color: #222a36; font-weight: 600; margin-top: 16px; }
    .footnotes { border-top: 1px solid #222a36; margin-top: 22px; padding-top: 10px; font-size: 10pt; }
    .chapter-block { page-break-after: always; }
    .chapter-block:last-child { page-break-after: auto; }
    .case-block { border: 1px solid #222a36; background: #ffffff; padding: 16px 20px; margin: 20px 0; page-break-after: always; }
    .case-block:last-child { page-break-after: auto; }
    .pipeline { font-family: "IBM Plex Mono", monospace; font-size: 9pt; background: #edece8; padding: 6px 10px; border: 1px solid rgba(34,42,54,0.25); }
  </style>
</head>
<body>
  <div class="print-toolbar">
    <span><strong>${escapeHtml(RESEARCH_METADATA.editionTitle)} Volume I</strong> — ${formatHtmlDemopocrisy(scopeTitle)}</span>
    <button onclick="window.print()">Print / Save as PDF</button>
  </div>
  <div class="title-page">
    <div class="edition">${escapeHtml(RESEARCH_METADATA.editionTitle)} · ${escapeHtml(RESEARCH_METADATA.volume)}</div>
    <h1>Demo<em>pocrisy</em></h1>
    <p style="text-align:center;font-style:italic;color:rgba(34,42,54,0.7);">${formatHtmlDemopocrisy(RESEARCH_METADATA.monographTitle)}</p>
    <p style="text-align:center;font-size:10pt;color:rgba(34,42,54,0.7);">${escapeHtml(RESEARCH_METADATA.author)} · ${escapeHtml(RESEARCH_METADATA.date)}</p>
  </div>
  ${bodyContent}
</body>
</html>`;
}

export function buildMarkdownDocument(scope: ExportScope, activeChapterIndex: number): string {
  const lines: string[] = [
    `# ${RESEARCH_METADATA.monographTitle}`,
    `*${RESEARCH_METADATA.editionTitle} — ${RESEARCH_METADATA.volume}*`,
    `Author: ${RESEARCH_METADATA.author} | ${RESEARCH_METADATA.date}`,
    '',
    '---',
    '',
  ];

  const appendChapter = (chap: Chapter) => {
    lines.push(`## Chapter ${chap.romanNumeral}: ${chap.title}`);
    if (chap.germanSubtitle) lines.push(`*[${chap.germanSubtitle}]*`);
    lines.push(`**Epistemic Layer:** ${chap.epistemicLayer}`);
    lines.push('');
    lines.push(`> ${chap.summaryDeck}`);
    lines.push('');

    chap.sections.forEach((sec) => {
      lines.push(`### ${sec.title}`);
      lines.push('');
      sec.paragraphs.forEach((p) => {
        lines.push(p);
        lines.push('');
      });
      if (sec.callout) {
        lines.push(`> **${sec.callout.title}**${sec.callout.citation ? ` (${sec.callout.citation})` : ''}`);
        lines.push(`> ${sec.callout.text}`);
        lines.push('');
      }
      if (sec.table) {
        lines.push(`**${sec.table.caption}**`);
        lines.push('');
        lines.push(`| ${sec.table.headers.join(' | ')} |`);
        lines.push(`| ${sec.table.headers.map(() => '---').join(' | ')} |`);
        sec.table.rows.forEach((r) => {
          lines.push(`| ${r.map((c) => c.replace(/\|/g, '\\|')).join(' | ')} |`);
        });
        lines.push('');
      }
    });

    if (chap.marginalia.length > 0) {
      lines.push('#### Critical Apparatus & Marginalia');
      chap.marginalia.forEach((m) => {
        lines.push(`- **"${m.anchorText}"** — *${m.author}* (${m.pageRef || 'Apparat'}): ${m.note}`);
      });
      lines.push('');
    }
    lines.push('---', '');
  };

  const appendCaseAnalyses = () => {
    lines.push('## Nine-Dossier Case Analyses (2021–2026)', '');
    CASE_ANALYSES.forEach((ca) => {
      lines.push(`### Dossier ${ca.orderLabel} · Case ${ca.caseNumber}: ${ca.title} (D = ${ca.discrepancyScore}/100)`);
      lines.push(`- **Court:** ${ca.jurisdiction}`);
      lines.push(`- **Presiding Judge:** ${ca.presidingJudge}`);
      lines.push(`- **Custody Dates:** ${ca.custodyDates}`);
      lines.push(`- **Final Disposition:** ${ca.finalDisposition}`);
      lines.push(`- **Operational Pipeline:** \`${ca.operationalPipeline}\``);
      lines.push(`- **Governing Federal Precedents:** ${ca.governingFederalPrecedents.join('; ')}`);
      lines.push(`- **Prescribed Statutory Reforms:** ${ca.prescribedStatutoryReforms.join('; ')}`);
      lines.push('');
      lines.push('#### Executive Case Summary');
      ca.executiveSummary.forEach((p) => {
        lines.push(p);
        lines.push('');
      });
      lines.push('#### Chronological Timeline of Events');
      ca.timeline.forEach((ev) => {
        lines.push(`- **[${ev.timestamp}] ${ev.title}** (*${ev.category}*): ${ev.description}`);
      });
      lines.push('');
      ca.narrativeSections.forEach((sec) => {
        lines.push(`#### ${sec.number}. ${sec.title}`);
        sec.paragraphs.forEach((p) => {
          lines.push(p);
          lines.push('');
        });
      });
      lines.push('#### Citations & Legal Authorities');
      ca.citations.forEach((c) => {
        lines.push(`${c.index}. **${c.authority}** — ${c.notes}`);
      });
      lines.push('', '---', '');
    });
  };

  if (scope === 'current-chapter') {
    appendChapter(CHAPTERS[activeChapterIndex] || CHAPTERS[0]);
  } else if (scope === 'all-chapters') {
    CHAPTERS.forEach(appendChapter);
  } else if (scope === 'dockets') {
    appendCaseAnalyses();
  } else {
    CHAPTERS.forEach(appendChapter);
    appendCaseAnalyses();
    lines.push('## Concordance Glossary', '');
    CONCORDANCE_TERMS.forEach((t) => {
      lines.push(`- **${t.term}** (${t.category}, ${t.count} occurrences): ${t.definition}`);
    });
    lines.push('', '## Governing Precedent Citator', '');
    PRECEDENT_AUTHORITIES.forEach((p) => {
      lines.push(`- **${p.caseName}**, ${p.citation} (${p.axis}): ${p.rule}`);
    });
  }

  return lines.join('\n');
}

export function exportThesisFile(
  scope: ExportScope,
  format: ExportFormat,
  activeChapterIndex: number
): string {
  const chapSlug = `chapter-${(CHAPTERS[activeChapterIndex] || CHAPTERS[0]).number}`;
  const baseSlug =
    scope === 'current-chapter'
      ? `demopocrisy-${chapSlug}`
      : scope === 'all-chapters'
      ? 'demopocrisy-monograph-essays'
      : scope === 'dockets'
      ? 'demopocrisy-nine-case-analyses'
      : 'demopocrisy-comprehensive-edition-vol-1';

  if (format === 'html') {
    const html = buildHtmlDocument(scope, activeChapterIndex);
    const filename = `${baseSlug}.html`;
    triggerDownload(html, filename, 'text/html;charset=utf-8');
    return filename;
  }

  if (format === 'markdown') {
    const md = buildMarkdownDocument(scope, activeChapterIndex);
    const filename = `${baseSlug}.md`;
    triggerDownload(md, filename, 'text/markdown;charset=utf-8');
    return filename;
  }

  const payload =
    scope === 'current-chapter'
      ? { metadata: RESEARCH_METADATA, chapter: CHAPTERS[activeChapterIndex] || CHAPTERS[0] }
      : scope === 'all-chapters'
      ? { metadata: RESEARCH_METADATA, chapters: CHAPTERS }
      : scope === 'dockets'
      ? { metadata: RESEARCH_METADATA, caseAnalyses: CASE_ANALYSES }
      : {
          metadata: RESEARCH_METADATA,
          chapters: CHAPTERS,
          caseAnalyses: CASE_ANALYSES,
          concordance: CONCORDANCE_TERMS,
          precedents: PRECEDENT_AUTHORITIES,
        };

  const filename = `${baseSlug}.json`;
  triggerDownload(JSON.stringify(payload, null, 2), filename, 'application/json;charset=utf-8');
  return filename;
}
