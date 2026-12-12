import React from 'react';
import { Annotation } from '../data/thesisContent';
import { X, Bookmark } from 'lucide-react';
import { renderDemopocrisy } from '../utils/formatDemopocrisy';

interface AnnotationModalProps {
  annotation: Annotation | null;
  onClose: () => void;
  onJumpToCase?: (caseId: string) => void;
}

export const AnnotationModal: React.FC<AnnotationModalProps> = ({
  annotation,
  onClose,
}) => {
  if (!annotation) return null;

  return (
    <div className="no-print fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#010101]/55 backdrop-blur-xs font-serif">
      <div className="bg-[#fbfbf9] border border-[#010101] w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-2xl p-5 sm:p-8 relative text-[#010101]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 text-[#010101]/70 hover:text-[#010101] border border-[#010101] bg-[#ecece7] cursor-pointer"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex flex-wrap items-center gap-2 text-[10.5px] font-sans uppercase tracking-[0.12em] text-[#010101]/70 font-semibold mb-2 pr-8">
          <Bookmark className="w-3.5 h-3.5 text-[#4f1117]" />
          <span className="text-[#4f1117]">{annotation.author}</span>
          {annotation.pageRef && <span className="font-mono text-[#010101]/70">· {annotation.pageRef}</span>}
        </div>

        <h3 className="text-xl font-display font-medium text-[#010101] mb-3">
          “{renderDemopocrisy(annotation.anchorText)}”
        </h3>

        <div className="p-4 bg-[#ecece7] border border-[#010101]/25 border-l-2 border-l-[#4f1117] text-sm text-[#010101] leading-relaxed mb-6 text-left sm:text-justify">
          {renderDemopocrisy(annotation.note)}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#010101]/70 pt-3 border-t border-[#010101]/25">
          <span className="italic">Comprehensive &amp; Coherent Edition · Vol. I Apparatus · Type: {annotation.type}</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-[#010101] text-[#fbfbf9] font-sans text-[11px] uppercase tracking-[0.1em] hover:bg-[#4f1117] transition-colors cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
};
