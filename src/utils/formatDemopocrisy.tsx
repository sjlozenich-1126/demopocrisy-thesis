import React from 'react';

/**
 * Formats any occurrence of "Demopocrisy" (case-insensitive) so that "pocrisy"
 * is consistently set in italics (e.g., Demo<em className="italic">pocrisy</em>).
 */
export function renderDemopocrisy(text: string): React.ReactNode {
  if (!text || !/demopocrisy/i.test(text)) {
    return text;
  }

  const parts = text.split(/(demopocrisy)/gi);
  return (
    <>
      {parts.map((part, idx) => {
        if (/^demopocrisy$/i.test(part)) {
          const demo = part.slice(0, 4);
          const pocrisy = part.slice(4);
          return (
            <React.Fragment key={idx}>
              {demo}
              <em className="italic">{pocrisy}</em>
            </React.Fragment>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
}
