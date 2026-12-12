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
    <div className="no-print fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#222a36]/55 backdrop-blur-xs font-serif">
      <div className="bg-[#edece8] border border-[#222a36] w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-2xl p-5 sm:p-8 relative text-[#222a36]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 text-[#222a36]/70 hover:text-[#222a36] border border-[#222a36] bg-[#edece8] cursor-pointer"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex flex-wrap items-center gap-2 text-[10.5px] font-sans uppercase tracking-[0.12em] text-[#222a36]/70 font-semibold mb-2 pr-8">
          <Bookmark className="w-3.5 h-3.5 text-[#fa3636]" />
          <span className="text-[#fa3636]">{annotation.author}</span>
          {annotation.pageRef && <span className="font-mono text-[#222a36]/70">· {annotation.pageRef}</span>}
        </div>

        <h3 className="text-[21px] sm:text-[23px] font-display font-normal text-[#222a36] mb-3 leading-[1.22]">
          “{renderDemopocrisy(annotation.anchorText)}”
        </h3>

        <div className="p-4 bg-[#edece8] border border-[#222a36]/25 border-l-2 border-l-[#fa3636] text-sm text-[#222a36] leading-relaxed mb-6 text-left sm:text-justify">
          {renderDemopocrisy(annotation.note)}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#222a36]/70 pt-3 border-t border-[#222a36]/25">
          <span className="italic">Comprehensive &amp; Coherent Edition · Vol. I Apparatus · Type: {annotation.type}</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-[#222a36] text-[#edece8] font-sans text-[11px] uppercase tracking-[0.1em] hover:bg-[#fa3636] transition-colors cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
};
