import {
  CHAPTERS,
  CASE_STUDIES,
  CONCORDANCE_TERMS,
  PRECEDENT_AUTHORITIES,
  RESEARCH_METADATA,
  Chapter,
} from '../data/thesisContent';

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
        .map((p, idx) => `<p class="${idx === 0 ? 'lead-para' : ''}">${escapeHtml(p)}</p>`)
        .join('\n');

      const calloutHtml = sec.callout
        ? `<blockquote class="callout">
            <div class="callout-title">${escapeHtml(sec.callout.title)}${
            sec.callout.citation ? ` <span class="citation">${escapeHtml(sec.callout.citation)}</span>` : ''
          }</div>
            <p>${escapeHtml(sec.callout.text)}</p>
          </blockquote>`
        : '';

      const tableHtml = sec.table
        ? `<div class="table-wrap">
            <div class="table-caption">${escapeHtml(sec.table.caption)}</div>
            <table>
              <thead>
                <tr>${sec.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr>
              </thead>
              <tbody>
                ${sec.table.rows
                  .map(
                    (row) =>
                      `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`
                  )
                  .join('\n')}
              </tbody>
            </table>
          </div>`
        : '';

      return `<section>
        <h3>${escapeHtml(sec.title)}</h3>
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
                  `<li><strong>“${escapeHtml(m.anchorText)}”</strong> — <em>${escapeHtml(m.author)}</em>${
                    m.pageRef ? ` (${escapeHtml(m.pageRef)})` : ''
                  }: ${escapeHtml(m.note)}</li>`
              )
              .join('\n')}
          </ol>
        </aside>`
      : '';

  return `<article class="chapter-block">
    <div class="kicker">CHAPTER ${escapeHtml(chap.romanNumeral)} · ${escapeHtml(chap.epistemicLayer)}</div>
    <h2>${escapeHtml(chap.title)}</h2>
    ${chap.germanSubtitle ? `<p class="german-sub">[${escapeHtml(chap.germanSubtitle)}]</p>` : ''}
    <p class="deck">${escapeHtml(chap.summaryDeck)}</p>
    ${sectionsHtml}
    ${marginaliaHtml}
  </article>`;
}

function renderDocketsHtml(): string {
  const casesHtml = CASE_STUDIES.map(
    (cs) => `<div class="case-block">
      <div class="kicker">${escapeHtml(cs.caseNumber)} · ${escapeHtml(cs.court)} (${escapeHtml(cs.year)}) · Discrepancy D = ${cs.discrepancyScore}/100</div>
      <h3>${escapeHtml(cs.title)}</h3>
      <p class="meta-line"><strong>Dates:</strong> ${escapeHtml(cs.dates)} &nbsp;|&nbsp; <strong>Judge:</strong> ${escapeHtml(cs.judge)} &nbsp;|&nbsp; <strong>Disposition:</strong> ${escapeHtml(cs.disposition)}</p>
      <p><strong>Primary Mechanism:</strong> ${escapeHtml(cs.primaryMechanism)}</p>
      <p>${escapeHtml(cs.summary)}</p>
      <p class="pipeline"><strong>Operational Pipeline:</strong> ${escapeHtml(cs.proceduralCollapse)}</p>
      <p><strong>Constitutional Breaches:</strong> ${cs.constitutionalViolations.map(escapeHtml).join('; ')}</p>
      <p><strong>Governing Precedents:</strong> ${cs.governingPrecedents.map(escapeHtml).join('; ')}</p>
    </div>`
  ).join('\n');

  return `<section class="dockets-section">
    <div class="kicker">EMPIRICAL SUBSTRATE · EIGHT-DOCKET ARCHIVE</div>
    <h2>King County Judicial Proceedings (2021–2026)</h2>
    ${casesHtml}
  </section>`;
}

export function buildHtmlDocument(scope: ExportScope, activeChapterIndex: number): string {
  let bodyContent = '';
  let scopeTitle = 'Complete Standard Edition';

  if (scope === 'current-chapter') {
    const chap = CHAPTERS[activeChapterIndex] || CHAPTERS[0];
    scopeTitle = `Chapter ${chap.number}: ${chap.title}`;
    bodyContent = renderChapterHtml(chap);
  } else if (scope === 'all-chapters') {
    scopeTitle = 'Monograph Essays (Chapters I–VIII)';
    bodyContent = CHAPTERS.map(renderChapterHtml).join('\n');
  } else if (scope === 'dockets') {
    scopeTitle = 'The Eight-Docket Forensic Case Vault';
    bodyContent = renderDocketsHtml();
  } else {
    scopeTitle = 'Complete Standard Edition (Monograph, Dockets & Apparatus)';
    const chaptersHtml = CHAPTERS.map(renderChapterHtml).join('\n');
    const docketsHtml = renderDocketsHtml();
    const concordanceHtml = `<section class="appendix">
      <div class="kicker">CRITICAL APPARATUS</div>
      <h2>Concordance Glossary &amp; Governing Precedents</h2>
      <ul>
        ${CONCORDANCE_TERMS.map(
          (t) => `<li><strong>${escapeHtml(t.term)}</strong> (${escapeHtml(t.category)}, ${t.count} occurrences): ${escapeHtml(t.definition)}</li>`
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
  <style>
    @page { size: letter; margin: 0.85in; }
    body {
      font-family: "EB Garamond", "Georgia", serif;
      background: #FAF8F3;
      color: #141414;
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
      border: 1px solid #141414;
      background: #F5F2EB;
      font-size: 13px;
    }
    .print-toolbar button {
      background: #141414;
      color: #FAF8F3;
      border: none;
      padding: 6px 14px;
      font-family: inherit;
      cursor: pointer;
    }
    @media print {
      .print-toolbar { display: none; }
      body { background: #ffffff; padding: 0; max-width: none; }
    }
    .title-page {
      text-align: center;
      border: 1px solid #141414;
      background: #F5F2EB;
      padding: 36px 28px;
      margin-bottom: 40px;
    }
    .edition { color: #C84B31; text-transform: uppercase; letter-spacing: 0.2em; font-size: 9.5pt; font-weight: bold; }
    h1 { color: #141414; font-weight: 500; font-size: 26pt; margin: 10px 0 6px; letter-spacing: 0.04em; }
    h2 { color: #1F4E5F; font-weight: 600; font-size: 17pt; margin-top: 28px; border-bottom: 1px solid #141414; padding-bottom: 6px; }
    h3 { color: #1F4E5F; font-weight: 600; font-size: 13pt; margin-top: 20px; }
    h4 { color: #785008; text-transform: uppercase; letter-spacing: 0.12em; font-size: 9.5pt; margin-top: 18px; }
    .kicker { color: #C84B31; font-size: 9pt; text-transform: uppercase; letter-spacing: 0.16em; font-weight: bold; margin-top: 20px; }
    .german-sub { font-style: italic; color: #785008; font-size: 10.5pt; margin-top: -4px; }
    .deck { font-style: italic; border-top: 1px solid #E2DDD2; border-bottom: 1px solid #E2DDD2; padding: 10px 14px; background: #F5F2EB; margin: 14px 0 18px; }
    p { text-align: justify; margin: 0 0 12px; }
    .callout { border: 1px solid #141414; border-top: 2px solid #1F4E5F; background: #F5F2EB; padding: 12px 16px; margin: 18px 0; }
    .callout-title { font-size: 9.5pt; text-transform: uppercase; letter-spacing: 0.1em; color: #1F4E5F; font-weight: bold; margin-bottom: 6px; }
    .citation { color: #785008; font-family: monospace; font-size: 8.5pt; }
    table { width: 100%; border-collapse: collapse; margin: 14px 0 22px; font-size: 9.5pt; }
    th, td { border: 1px solid #E2DDD2; padding: 6px 8px; text-align: left; vertical-align: top; }
    th { background: #F5F2EB; color: #141414; border-bottom: 1.5px solid #141414; }
    .table-caption { font-size: 9.5pt; text-transform: uppercase; letter-spacing: 0.1em; color: #1F4E5F; font-weight: bold; margin-top: 16px; }
    .footnotes { border-top: 1px solid #141414; margin-top: 22px; padding-top: 10px; font-size: 10pt; }
    .chapter-block { page-break-after: always; }
    .chapter-block:last-child { page-break-after: auto; }
    .case-block { border: 1px solid #141414; padding: 14px 18px; margin: 16px 0; break-inside: avoid; }
    .pipeline { font-family: monospace; font-size: 9pt; background: #F5F2EB; padding: 6px 10px; border: 1px solid #E2DDD2; }
  </style>
</head>
<body>
  <div class="print-toolbar">
    <span><strong>${escapeHtml(RESEARCH_METADATA.editionTitle)}</strong> — ${escapeHtml(scopeTitle)}</span>
    <button onclick="window.print()">Print / Save as PDF</button>
  </div>
  <div class="title-page">
    <div class="edition">${escapeHtml(RESEARCH_METADATA.editionTitle)} · ${escapeHtml(RESEARCH_METADATA.volume)}</div>
    <h1>DEMOPOCRISY</h1>
    <p style="text-align:center;font-style:italic;color:#785008;">${escapeHtml(RESEARCH_METADATA.monographTitle)}</p>
    <p style="text-align:center;font-size:10pt;color:#6E6A61;">${escapeHtml(RESEARCH_METADATA.author)} · ${escapeHtml(RESEARCH_METADATA.date)}</p>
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

  const appendDockets = () => {
    lines.push('## The Eight-Docket Forensic Case Vault (2021–2026)', '');
    CASE_STUDIES.forEach((cs) => {
      lines.push(`### ${cs.caseNumber}: ${cs.title} (D = ${cs.discrepancyScore}/100)`);
      lines.push(`- **Court & Year:** ${cs.court} (${cs.year})`);
      lines.push(`- **Dates:** ${cs.dates}`);
      lines.push(`- **Judge:** ${cs.judge}`);
      lines.push(`- **Disposition:** ${cs.disposition}`);
      lines.push(`- **Primary Mechanism:** ${cs.primaryMechanism}`);
      lines.push(`- **Operational Pipeline:** \`${cs.proceduralCollapse}\``);
      lines.push('');
      lines.push(cs.summary);
      lines.push('');
      lines.push(`**Constitutional Breaches:** ${cs.constitutionalViolations.join('; ')}`);
      lines.push(`**Governing Precedents:** ${cs.governingPrecedents.join('; ')}`);
      lines.push('');
    });
  };

  if (scope === 'current-chapter') {
    appendChapter(CHAPTERS[activeChapterIndex] || CHAPTERS[0]);
  } else if (scope === 'all-chapters') {
    CHAPTERS.forEach(appendChapter);
  } else if (scope === 'dockets') {
    appendDockets();
  } else {
    CHAPTERS.forEach(appendChapter);
    appendDockets();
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
      ? 'demopocrisy-eight-dockets'
      : 'demopocrisy-standard-edition-complete';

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
      ? { metadata: RESEARCH_METADATA, dockets: CASE_STUDIES }
      : {
          metadata: RESEARCH_METADATA,
          chapters: CHAPTERS,
          dockets: CASE_STUDIES,
          concordance: CONCORDANCE_TERMS,
          precedents: PRECEDENT_AUTHORITIES,
        };

  const filename = `${baseSlug}.json`;
  triggerDownload(JSON.stringify(payload, null, 2), filename, 'application/json;charset=utf-8');
  return filename;
}
