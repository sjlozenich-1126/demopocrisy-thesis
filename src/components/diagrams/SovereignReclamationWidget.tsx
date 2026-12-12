import React, { useState } from 'react';

type TrackMode = 'decoupled' | 'collapsed';

const RECLAMATION_STAGES = [
  {
    step: '01',
    name: 'Recognition',
    desc: 'Recognizing that public portal "Archived" claims conflict with internal 60+ hearing clerk registers.',
  },
  {
    step: '02',
    name: 'Elevation',
    desc: 'Raising the Z-axis above noise by cataloguing exact SHA-256 docket artifacts, lab panels, and PRA returns.',
  },
  {
    step: '03',
    name: 'Extraction',
    desc: 'Isolating the Extraction Bridge (Ψbridge) conversion between diagnostic labels and detention bed-line revenue.',
  },
  {
    step: '04',
    name: 'Autonomy',
    desc: 'Reclaiming biological grounding via the #ABD822 key against institutional projective identification.',
  },
  {
    step: '05',
    name: 'Parallelism',
    desc: 'Enforcing clinical-vs-evidentiary separation so triage notes can never suspend CrR 4.7 discovery.',
  },
  {
    step: '06',
    name: 'Integration',
    desc: 'Synthesizing civil Quiet Title (#26-2-01443-4) and federal habeas/§ 1983 filings into one unified record.',
  },
  {
    step: '07',
    name: 'Emergence',
    desc: 'Acting as Charioteer-Administrator of an uncompressible public counter-archive.',
  },
];

export const SovereignReclamationWidget: React.FC<{ embedded?: boolean }> = ({ embedded = false }) => {
  const [widthW, setWidthW] = useState<number>(85);
  const [depthD, setDepthD] = useState<number>(90);
  const [thicknessZ, setThicknessZ] = useState<number>(88);
  const [trackMode, setTrackMode] = useState<TrackMode>('decoupled');
  const [activeStageIdx, setActiveStageIdx] = useState<number>(4);

  const volumePct = Math.round((widthW * depthD * thicknessZ) / 10000);
  const isFlattened = thicknessZ <= 12;

  const applyPreset = (mode: 'flat' | 'sovereign') => {
    if (mode === 'flat') {
      setWidthW(40);
      setDepthD(75);
      setThicknessZ(4);
    } else {
      setWidthW(90);
      setDepthD(92);
      setThicknessZ(90);
    }
  };

  // Isometric wireframe scaling
  const boxW = 45 + (widthW / 100) * 155;
  const boxH = 35 + (depthD / 100) * 105;
  const zOffset = 6 + (thicknessZ / 100) * 72;
  const originX = 68;
  const originY = 195 - boxH;

  return (
    <section className={`${embedded ? '' : 'max-w-[1200px] mx-auto'} text-[#222a36]`}>
      <div className="mb-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#222a36] pb-2 mb-3 font-sans text-[10.5px] uppercase tracking-[0.12em] text-[#222a36]/70">
          <span>FIG 08.1 · SOVEREIGN RECLAMATION &amp; Z-AXIS VOLUME SIMULATOR</span>
          <span>CHAPTER VIII · COUNTER-ARCHITECTURE &amp; #ABD822</span>
        </div>
        <h3 className="font-display text-[26px] sm:text-[34px] leading-[1.12] font-medium tracking-tight text-[#222a36] mb-2">
          Compute-Volume Equation (V<sub>case</sub> = W × D × Z) &amp; Parallel Review
        </h3>
        <p className="text-sm text-[#222a36]/75 max-w-3xl leading-relaxed">
          Adjust Evidential Thickness (Z) to observe how administrative flattening (Z → 0) collapses a three-dimensional constitutional claim into an easily dismissed 2D surface—and test the Dual-Track Parallel Review solution anchored by #ABD822.
        </p>
      </div>

      {/* Upper Split: V_case Isometric Simulator + Parallel Review Switch */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start mb-5">
        {/* Left: Z-Axis Isometric Simulator */}
        <div className="lg:col-span-6 min-w-0 bg-[#ffffff] border border-[#222a36] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#222a36]/25 pb-2.5">
            <span className="font-sans text-[10.5px] uppercase tracking-[0.1em] font-semibold text-[#222a36]">
              Isometric Case-Volume Engine
            </span>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => applyPreset('flat')}
                className={`px-2.5 py-1 border font-sans text-[10px] uppercase tracking-[0.06em] cursor-pointer ${
                  isFlattened
                    ? 'bg-[#c3715f] border-[#222a36] text-[#ffffff] font-semibold'
                    : 'bg-[#edece8] border-[#222a36]/25 text-[#222a36]'
                }`}
              >
                Flatten (Z → 0)
              </button>
              <button
                type="button"
                onClick={() => applyPreset('sovereign')}
                className={`px-2.5 py-1 border font-sans text-[10px] uppercase tracking-[0.06em] cursor-pointer ${
                  !isFlattened
                    ? 'bg-[#222a36] border-[#222a36] text-[#ffffff] font-semibold'
                    : 'bg-[#edece8] border-[#222a36]/25 text-[#222a36]'
                }`}
              >
                Re-Inflate (Z ≫ 0)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-6 bg-[#edece8] border border-[#222a36]/25 p-2">
              <svg viewBox="0 0 340 225" className="w-full h-auto block" role="img" aria-label="3D isometric legal case volume model">
                {/* Back face */}
                <polygon
                  points={`${originX + zOffset},${originY - zOffset * 0.55} ${originX + boxW + zOffset},${originY - zOffset * 0.55} ${originX + boxW + zOffset},${originY + boxH - zOffset * 0.55} ${originX + zOffset},${originY + boxH - zOffset * 0.55}`}
                  fill={isFlattened ? '#c3715f' : '#9cc4ff'}
                  fillOpacity={isFlattened ? 0.14 : 0.3}
                  stroke="#222a36"
                  strokeOpacity={0.55}
                  strokeWidth="1"
                  strokeDasharray="3,2"
                />
                {/* Top face (anchored with #ABD822 when thick) */}
                <polygon
                  points={`${originX},${originY} ${originX + zOffset},${originY - zOffset * 0.55} ${originX + boxW + zOffset},${originY - zOffset * 0.55} ${originX + boxW},${originY}`}
                  fill={isFlattened ? '#c3715f' : '#ABD822'}
                  fillOpacity={isFlattened ? 0.28 : 0.45}
                  stroke="#222a36"
                  strokeWidth="1.2"
                />
                {/* Right face */}
                <polygon
                  points={`${originX + boxW},${originY} ${originX + boxW + zOffset},${originY - zOffset * 0.55} ${originX + boxW + zOffset},${originY + boxH - zOffset * 0.55} ${originX + boxW},${originY + boxH}`}
                  fill={isFlattened ? '#c3715f' : '#c3715f'}
                  fillOpacity={isFlattened ? 0.25 : 0.2}
                  stroke="#222a36"
                  strokeWidth="1.2"
                />
                {/* Front face */}
                <rect
                  x={originX}
                  y={originY}
                  width={boxW}
                  height={boxH}
                  fill="#ffffff"
                  fillOpacity="0.92"
                  stroke={isFlattened ? '#c3715f' : '#222a36'}
                  strokeWidth="1.8"
                />
                <text x={originX + 10} y={originY + 22} fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="600" fill="#222a36">
                  V = {volumePct}%
                </text>
                <text x={originX + 10} y={originY + 38} fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fill={isFlattened ? '#c3715f' : '#222a36'}>
                  {isFlattened ? 'FLATTENED 2D SURFACE' : 'SOVEREIGN 3D ARCHIVE'}
                </text>
              </svg>
            </div>

            <div className="sm:col-span-6 space-y-3 text-xs">
              <div>
                <div className="flex justify-between font-mono text-[10.5px] mb-1">
                  <span>Width (W · Adversarial Process)</span>
                  <span className="font-semibold tabular-nums">{widthW}</span>
                </div>
                <input
                  type="range"
                  min={15}
                  max={100}
                  value={widthW}
                  onChange={(e) => setWidthW(Number(e.target.value))}
                  className="w-full accent-[#222a36] cursor-pointer"
                />
              </div>
              <div>
                <div className="flex justify-between font-mono text-[10.5px] mb-1">
                  <span>Depth (D · Statutory Scope)</span>
                  <span className="font-semibold tabular-nums">{depthD}</span>
                </div>
                <input
                  type="range"
                  min={15}
                  max={100}
                  value={depthD}
                  onChange={(e) => setDepthD(Number(e.target.value))}
                  className="w-full accent-[#c3715f] cursor-pointer"
                />
              </div>
              <div>
                <div className="flex justify-between font-mono text-[10.5px] mb-1">
                  <span className="text-[#c3715f] font-semibold">Thickness (Z · Lab &amp; Logs)</span>
                  <span className="font-semibold tabular-nums text-[#c3715f]">{thicknessZ}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={100}
                  value={thicknessZ}
                  onChange={(e) => setThicknessZ(Number(e.target.value))}
                  className="w-full accent-[#c3715f] cursor-pointer"
                />
              </div>
              <div className="p-2.5 bg-[#edece8] border border-[#222a36]/25 flex items-center gap-2.5">
                <div
                  className="w-7 h-7 shrink-0 border border-[#222a36] flex items-center justify-center font-mono text-[8.5px] font-bold"
                  style={{ backgroundColor: '#ABD822', color: '#222a36' }}
                >
                  #822
                </div>
                <span className="text-[11px] text-[#222a36]/75 leading-snug">
                  Biological Key <strong>#ABD822</strong> locks Z ≫ 0 against administrative erasure.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Parallel Review Architecture */}
        <div className="lg:col-span-6 min-w-0 bg-[#ffffff] border border-[#222a36] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#222a36]/25 pb-2.5">
            <span className="font-sans text-[10.5px] uppercase tracking-[0.1em] font-semibold text-[#222a36]">
              Parallel Review Governance Model
            </span>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setTrackMode('decoupled')}
                className={`px-2.5 py-1 border font-sans text-[10px] uppercase tracking-[0.06em] cursor-pointer ${
                  trackMode === 'decoupled'
                    ? 'bg-[#9cc4ff] border-[#222a36] text-[#222a36] font-semibold'
                    : 'bg-[#edece8] border-[#222a36]/25 text-[#222a36]'
                }`}
              >
                Decoupled Dual-Track
              </button>
              <button
                type="button"
                onClick={() => setTrackMode('collapsed')}
                className={`px-2.5 py-1 border font-sans text-[10px] uppercase tracking-[0.06em] cursor-pointer ${
                  trackMode === 'collapsed'
                    ? 'bg-[#c3715f] border-[#222a36] text-[#ffffff] font-semibold'
                    : 'bg-[#edece8] border-[#222a36]/25 text-[#222a36]'
                }`}
              >
                Conflated Status Quo
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 border border-[#222a36] border-t-2 border-t-[#9cc4ff] bg-[#edece8]">
              <span className="font-sans text-[10px] uppercase tracking-[0.08em] text-[#222a36] font-semibold block mb-1">
                Track A · Clinical Triage
              </span>
              <p className="text-[#222a36] leading-relaxed">
                {trackMode === 'decoupled'
                  ? 'Isolated strictly to voluntary care, safety triage, and Dusky competence check—statutorily barred from tolling CrR 3.3 or halting discovery.'
                  : 'Weaponized via RCW 10.77 / 71.05 to absorb courtroom hearings, justify 22-day holds, and reclassify breach claims as delusions.'}
              </p>
            </div>

            <div className="p-3.5 border border-[#222a36] border-t-2 border-t-[#c3715f] bg-[#edece8]">
              <span className="font-sans text-[10px] uppercase tracking-[0.08em] text-[#c3715f] font-semibold block mb-1">
                Track B · Evidentiary Audit
              </span>
              <p className="text-[#222a36] leading-relaxed">
                {trackMode === 'decoupled'
                  ? 'Independent technical verification of CAD flags, voicemail recordings, server logs, and chain-of-custody records on strict 30-day CrR 4.7 clocks.'
                  : 'Frozen for 1,300+ days whenever Track A labels are entered; primary audio, BWC, and warrant logs remain unproduced.'}
              </p>
            </div>
          </div>

          {/* 7-Stage Sovereign Reclamation Stepper */}
          <div className="pt-2 border-t border-[#222a36]/25">
            <div className="font-sans text-[10px] uppercase tracking-[0.1em] text-[#c3715f] font-semibold mb-2">
              Seven Stages of Sovereign Reclamation
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-1 mb-2.5">
              {RECLAMATION_STAGES.map((st, idx) => (
                <button
                  key={st.step}
                  type="button"
                  onClick={() => setActiveStageIdx(idx)}
                  className={`py-1.5 px-1 border font-mono text-[10px] text-center cursor-pointer transition-colors ${
                    activeStageIdx === idx
                      ? 'bg-[#222a36] border-[#222a36] text-[#ffffff] font-semibold'
                      : 'bg-[#edece8] border-[#222a36]/25 text-[#222a36]/70 hover:border-[#222a36]'
                  }`}
                >
                  {st.step}
                </button>
              ))}
            </div>
            <div className="p-3 bg-[#edece8] border border-[#222a36]/25 text-xs">
              <strong className="font-mono text-[#c3715f] uppercase mr-2">
                {RECLAMATION_STAGES[activeStageIdx].step} · {RECLAMATION_STAGES[activeStageIdx].name}:
              </strong>
              <span className="text-[#222a36]">{RECLAMATION_STAGES[activeStageIdx].desc}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
