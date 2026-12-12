import React from 'react';
import { X, Anchor } from 'lucide-react';

interface PolicyOfTruthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PolicyOfTruthModal: React.FC<PolicyOfTruthModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="no-print fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#222a36]/55 backdrop-blur-xs font-serif">
      <div className="bg-[#ffffff] border border-[#222a36] w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl p-4 sm:p-10 relative text-[#222a36]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 text-[#222a36]/70 hover:text-[#222a36] border border-[#222a36] bg-[#edece8] cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="border-b border-[#222a36] pb-4 mb-6 pr-8">
          <div className="flex items-center gap-2 text-[10.5px] font-sans uppercase tracking-[0.14em] text-[#fc5a5a] font-semibold mb-1">
            <Anchor className="w-3.5 h-3.5 text-[#fc5a5a]" />
            <span>Sovereign Counter-Architecture</span>
          </div>
          <h2 className="text-2xl sm:text-[34px] font-display text-[#222a36] font-medium leading-tight">
            The Policy of Truth &amp; The <span className="font-mono text-[0.85em]">#ABD822</span> Anchor
          </h2>
          <p className="text-xs sm:text-sm italic text-[#222a36]/70 mt-1">
            Mathematical Physics, Z-Axis Re-Inflation, and the Preservation of Cognitive Liberty
          </p>
        </div>

        {/* Content */}
        <div className="space-y-6 text-xs sm:text-sm text-[#222a36] leading-relaxed text-left sm:text-justify">
          <div className="p-4 bg-[#edece8] border border-[#222a36] flex flex-col sm:flex-row sm:items-center gap-4">
            <div
              className="w-12 h-12 shrink-0 border border-[#222a36] flex flex-col items-center justify-center font-mono text-xs font-bold"
              style={{ backgroundColor: '#ABD822', color: '#222a36' }}
            >
              <span>#822</span>
              <span className="text-[9px]">LIME</span>
            </div>
            <div>
              <h3 className="font-display font-medium text-lg text-[#222a36]">
                The Biological Frequency Key (#ABD822 “Electric Lime”)
              </h3>
              <p className="text-xs text-[#222a36]/75">
                Derived from <em>Policy of Truth Ground 0</em>, this 24-bit hexadecimal key aligns the subject’s biological sensing apparatus directly with structural legal architecture, creating an unshakeable internal root of trust independent of external bureaucratic validation.
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-display font-medium text-[#222a36] mb-1.5">
              1. The Compute-Volume Equation (V_case)
            </h3>
            <p className="mb-2">
              In the Information Architecture of Justice, a sovereign legal claim is a three-dimensional construct:
            </p>
            <div className="p-3 bg-[#edece8] border border-[#222a36] text-center font-mono text-sm text-[#222a36] my-2">
              V_case = Width (W) × Depth (D) × Thickness (Z)
            </div>
            <ul className="space-y-1 list-disc list-inside text-xs text-[#222a36]/75">
              <li><strong className="text-[#222a36]">Width (W):</strong> Adversarial friction, oral arguments, and procedural hearings.</li>
              <li><strong className="text-[#222a36]">Depth (D):</strong> Statutory history, precedent complexity, and constitutional scope.</li>
              <li><strong className="text-[#222a36]">Thickness (Z):</strong> Hard forensic substance: DNA data, server traceroutes, and primary metadata.</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-display font-medium text-[#222a36] mb-1.5">
              2. The Flattening Trap vs. Sovereign Re-Inflation
            </h3>
            <p>
              Administrative hegemony controls a subject by “flattening” the case—forcing the Z-axis (Evidential Thickness) to approach zero: <em className="text-[#fc5a5a]">lim(Z→0) V_case = 0</em>. By eliminating evidentiary substance, the court converts a complex 3D constitutional challenge into a flat, 2D administrative surface that can be easily dismissed without prejudice or swept into psychiatric containment.
            </p>
            <p className="mt-2">
              Re-inflation requires forcing <em>Z ≫ 0</em> by injecting dense, un-erasable forensic bedrock (certified clerk dockets, laboratory panels, network logs) directly into the public archive.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-display font-medium text-[#222a36] mb-1.5">
              3. The Core Axiom: “Meaning is Assigned, Not Discovered”
            </h3>
            <p>
              The state portal’s designation of <em>“Archived — No Docket Info”</em> for two active four-year felony cases is not a discovery of truth; it is an assignment of meaning. The clinical label of <em>“unspecified schizophrenia spectrum”</em> is an assignment of meaning, not a discovery of pathology. Once the subject understands that meaning is always assigned, the state’s epistemological monopoly is broken.
            </p>
          </div>

          <div className="p-4 bg-[#9cc4ff]/25 border border-[#222a36]/30 border-l-2 border-l-[#fc5a5a] text-xs">
            <span className="font-sans uppercase text-[10px] tracking-[0.12em] font-semibold text-[#fc5a5a] block mb-1">
              The Seven Stages of Sovereign Reclamation:
            </span>
            <div className="font-mono text-[11px] text-[#222a36] leading-normal">
              Recognition ➔ Elevation ➔ Extraction ➔ Autonomy ➔ Parallelism ➔ Integration ➔ Emergence
            </div>
          </div>
        </div>

        <div className="mt-8 pt-4 border-t border-[#222a36] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-sans uppercase tracking-[0.1em] text-[#ffffff] bg-[#222a36] hover:bg-[#fc5a5a] transition-colors cursor-pointer"
          >
            Acknowledge &amp; Close
          </button>
        </div>
      </div>
    </div>
  );
};
