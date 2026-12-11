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
    <div className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs font-serif">
      <div className="bg-[#FAF8F3] border border-[#141414] w-full max-w-xl shadow-2xl p-6 sm:p-8 relative text-[#141414]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 text-[#6E6A61] hover:text-[#141414] border border-[#141414] bg-[#F5F2EB] cursor-pointer"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#785008] font-semibold mb-2">
          <Bookmark className="w-3.5 h-3.5 text-[#C84B31]" />
          <span>{annotation.author}</span>
          {annotation.pageRef && <span className="text-[#6E6A61]">· {annotation.pageRef}</span>}
        </div>

        <h3 className="text-xl font-display font-semibold text-[#1F4E5F] mb-3">
          “{annotation.anchorText}”
        </h3>

        <div className="p-4 bg-[#F5F2EB] border border-[#E2DDD2] border-t-2 border-t-[#1F4E5F] text-sm text-[#141414] leading-relaxed mb-6 text-justify">
          {annotation.note}
        </div>

        <div className="flex items-center justify-between text-xs text-[#6E6A61] pt-3 border-t border-[#E2DDD2]">
          <span className="italic">Standard Edition Apparatus · Type: {annotation.type}</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-[#141414] text-[#FAF8F3] font-mono text-[11px] uppercase tracking-[0.04em] hover:bg-[#1F4E5F] transition-colors cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
};
