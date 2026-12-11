import React from 'react';
import { X, Anchor } from 'lucide-react';

interface PolicyOfTruthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PolicyOfTruthModal: React.FC<PolicyOfTruthModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs font-serif">
      <div className="bg-[#FAF8F3] border border-[#141414] w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-10 relative text-[#141414]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 text-[#6E6A61] hover:text-[#141414] border border-[#141414] bg-[#F5F2EB] cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="border-b border-[#141414] pb-4 mb-6">
          <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-[#C84B31] font-semibold mb-1">
            <Anchor className="w-3.5 h-3.5 text-[#1F4E5F]" />
            <span>Sovereign Counter-Architecture</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display text-[#1F4E5F] font-semibold">
            The Policy of Truth &amp; The #ABD822 Anchor
          </h2>
          <p className="text-xs sm:text-sm italic text-[#6E6A61] mt-1">
            Mathematical Physics, Z-Axis Re-Inflation, and the Preservation of Cognitive Liberty
          </p>
        </div>

        {/* Content */}
        <div className="space-y-6 text-xs sm:text-sm text-[#141414] leading-relaxed text-justify">
          <div className="p-4 bg-[#F5F2EB] border border-[#141414] flex items-center gap-4">
            <div
              className="w-12 h-12 shrink-0 border border-[#141414] flex flex-col items-center justify-center font-mono text-xs font-bold"
              style={{ backgroundColor: '#ABD822', color: '#141414' }}
            >
              <span>#822</span>
              <span className="text-[9px]">LIME</span>
            </div>
            <div>
              <h3 className="font-display font-semibold text-base text-[#1F4E5F]">
                The Biological Frequency Key (#ABD822 “Electric Lime”)
              </h3>
              <p className="text-xs text-[#6E6A61]">
                Derived from <em>Policy of Truth Ground 0</em>, this 24-bit hexadecimal key aligns the subject’s biological sensing apparatus directly with structural legal architecture, creating an unshakeable internal root of trust independent of external bureaucratic validation.
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-display font-semibold text-[#1F4E5F] mb-1.5">
              1. The Compute-Volume Equation (V_case)
            </h3>
            <p className="mb-2">
              In the Information Architecture of Justice, a sovereign legal claim is a three-dimensional construct:
            </p>
            <div className="p-3 bg-[#F5F2EB] border border-[#141414] text-center font-mono text-sm text-[#141414] my-2">
              V_case = Width (W) × Depth (D) × Thickness (Z)
            </div>
            <ul className="space-y-1 list-disc list-inside text-xs text-[#6E6A61]">
              <li><strong className="text-[#141414]">Width (W):</strong> Adversarial friction, oral arguments, and procedural hearings.</li>
              <li><strong className="text-[#141414]">Depth (D):</strong> Statutory history, precedent complexity, and constitutional scope.</li>
              <li><strong className="text-[#141414]">Thickness (Z):</strong> Hard forensic substance: DNA data, server traceroutes, and primary metadata.</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-display font-semibold text-[#1F4E5F] mb-1.5">
              2. The Flattening Trap vs. Sovereign Re-Inflation
            </h3>
            <p>
              Administrative hegemony controls a subject by “flattening” the case—forcing the Z-axis (Evidential Thickness) to approach zero: <em>lim(Z→0) V_case = 0</em>. By eliminating evidentiary substance, the court converts a complex 3D constitutional challenge into a flat, 2D administrative surface that can be easily dismissed without prejudice or swept into psychiatric containment.
            </p>
            <p className="mt-2">
              Re-inflation requires forcing <em>Z ≫ 0</em> by injecting dense, un-erasable forensic bedrock (certified clerk dockets, laboratory panels, network logs) directly into the public archive.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-display font-semibold text-[#1F4E5F] mb-1.5">
              3. The Core Axiom: “Meaning is Assigned, Not Discovered”
            </h3>
            <p>
              The state portal’s designation of <em>“Archived — No Docket Info”</em> for two active four-year felony cases is not a discovery of truth; it is an assignment of meaning. The clinical label of <em>“unspecified schizophrenia spectrum”</em> is an assignment of meaning, not a discovery of pathology. Once the subject understands that meaning is always assigned, the state’s epistemological monopoly is broken.
            </p>
          </div>

          <div className="p-4 bg-[#F5F2EB] border border-[#E2DDD2] border-t-2 border-t-[#2B6E52] text-xs">
            <span className="font-mono uppercase text-[10.5px] font-semibold text-[#2B6E52] block mb-1">
              The Seven Stages of Sovereign Reclamation:
            </span>
            <div className="font-mono text-[11px] text-[#141414] leading-normal">
              Recognition ➔ Elevation ➔ Extraction ➔ Autonomy ➔ Parallelism ➔ Integration ➔ Emergence
            </div>
          </div>
        </div>

        <div className="mt-8 pt-4 border-t border-[#141414] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-mono uppercase tracking-[0.04em] text-[#FAF8F3] bg-[#141414] hover:bg-[#1F4E5F] transition-colors cursor-pointer"
          >
            Acknowledge &amp; Close
          </button>
        </div>
      </div>
    </div>
  );
};
