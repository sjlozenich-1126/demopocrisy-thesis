import React from 'react';
import { Annotation } from '../data/thesisContent';
import { X, Bookmark } from 'lucide-react';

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
    <div className="no-print fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#141414]/55 backdrop-blur-xs font-serif">
      <div className="bg-[#FAF8F4] border border-[#141414] w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-2xl p-5 sm:p-8 relative text-[#141414]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 text-[#5E5B55] hover:text-[#141414] border border-[#141414] bg-[#F4F1EA] cursor-pointer"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex flex-wrap items-center gap-2 text-[10.5px] font-sans uppercase tracking-[0.12em] text-[#5E5B55] font-semibold mb-2 pr-8">
          <Bookmark className="w-3.5 h-3.5 text-[#7A1F1F]" />
          <span className="text-[#7A1F1F]">{annotation.author}</span>
          {annotation.pageRef && <span className="font-mono text-[#5E5B55]">· {annotation.pageRef}</span>}
        </div>

        <h3 className="text-xl font-display font-normal text-[#141414] mb-3">
          “{annotation.anchorText}”
        </h3>

        <div className="p-4 bg-[#F4F1EA] border border-[#D9D4C7] border-l-2 border-l-[#7A1F1F] text-sm text-[#141414] leading-relaxed mb-6 text-left sm:text-justify">
          {annotation.note}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5E5B55] pt-3 border-t border-[#D9D4C7]">
          <span className="italic">Comprehensive &amp; Coherent Edition · Vol. I Apparatus · Type: {annotation.type}</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-[#141414] text-[#F4F1EA] font-sans text-[11px] uppercase tracking-[0.1em] hover:bg-[#7A1F1F] transition-colors cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
};
