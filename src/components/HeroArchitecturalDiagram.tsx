import React, { useRef, useState } from 'react';
import { BrandLogo } from './BrandLogo';

type LayerId = 'build' | 'test' | 'secure';

interface LayerInfo {
  id: LayerId;
  index: string;
  label: string;
  axis: string;
  detail: string;
  deliverable: string;
}

const layers: LayerInfo[] = [
  {
    id: 'build',
    index: '01',
    label: 'Build / Surface',
    axis: 'X-01 · Application Interface & Architecture',
    detail: 'Semantic markup, clean TypeScript boundaries, predictable state management.',
    deliverable: 'Production web apps & responsive architecture',
  },
  {
    id: 'test',
    index: '02',
    label: 'Test / Verification',
    axis: 'Y-02 · Functional QA & API Contracts',
    detail: 'Edge-case probing, malformed payloads, responsive and keyboard verification.',
    deliverable: 'Reproducible QA & API boundary findings',
  },
  {
    id: 'secure',
    index: '03',
    label: 'Secure / Boundary',
    axis: 'Z-03 · Auth, Access Control & Headers',
    detail: 'Trust boundary auditing, object-level permissions, practical remediation.',
    deliverable: 'Authorized manual security report & retest',
  },
];

export function HeroArchitecturalDiagram() {
  const [activeLayer, setActiveLayer] = useState<LayerId>('secure');
  const [pointerCoords, setPointerCoords] = useState<{ x: number; y: number } | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const current = layers.find((l) => l.id === activeLayer) ?? layers[2];

  const handleMouseMove = (event: React.MouseEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const x = Math.round(((event.clientX - rect.left) / rect.width) * 420);
    const y = Math.round(((event.clientY - rect.top) / rect.height) * 270);
    setPointerCoords({
      x: Math.max(0, Math.min(420, x)),
      y: Math.max(0, Math.min(270, y)),
    });
  };

  return (
    <div className="border border-[#E2E0D8] bg-[#FDFCF9] p-5 sm:p-6 flex flex-col justify-between h-full">
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E2E0D8]">
        <div className="flex items-center gap-2.5">
          <BrandLogo variant="mark-dark" className="h-5!" />
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6C727D]">
            System Architecture
          </span>
        </div>
        <span className="font-mono text-[11px] tabular-nums text-[#0047FF]">
          {pointerCoords ? `X:${pointerCoords.x} Y:${pointerCoords.y}` : 'Grid 12 · 48px'}
        </span>
      </div>

      {/* Interactive SVG architectural plane diagram */}
      <div className="relative my-5 py-1">
        <svg
          ref={svgRef}
          viewBox="0 0 420 270"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setPointerCoords(null)}
          className="w-full h-auto overflow-visible"
          role="img"
          aria-label="Interactive architectural diagram showing Build, Test, and Secure boundary layers"
        >
          {/* Subtle crosshair guide lines on hover */}
          {pointerCoords && (
            <g aria-hidden="true" opacity="0.45">
              <line
                x1={pointerCoords.x}
                y1="15"
                x2={pointerCoords.x}
                y2="255"
                stroke="#0047FF"
                strokeWidth="0.75"
                strokeDasharray="2 3"
              />
              <line
                x1="20"
                y1={pointerCoords.y}
                x2="405"
                y2={pointerCoords.y}
                stroke="#0047FF"
                strokeWidth="0.75"
                strokeDasharray="2 3"
              />
            </g>
          )}

          {/* Reference coordinate axes */}
          <line x1="20" y1="15" x2="20" y2="255" stroke="#D8D5CB" strokeWidth="1" />
          <line x1="20" y1="255" x2="405" y2="255" stroke="#D8D5CB" strokeWidth="1" />

          {/* Axis ticks */}
          {[60, 120, 180, 240].map((y) => (
            <line key={y} x1="16" y1={y} x2="20" y2={y} stroke="#9E9B90" strokeWidth="1" />
          ))}
          {[90, 180, 270, 360].map((x) => (
            <line key={x} x1={x} y1="255" x2={x} y2="259" stroke="#9E9B90" strokeWidth="1" />
          ))}

          {/* Fine background guide lines */}
          <line x1="20" y1="65" x2="395" y2="65" stroke="#EAE8E0" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="20" y1="135" x2="395" y2="135" stroke="#EAE8E0" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="20" y1="205" x2="395" y2="205" stroke="#EAE8E0" strokeWidth="1" strokeDasharray="3 3" />

          {/* Layer 01: Build */}
          <g
            onClick={() => setActiveLayer('build')}
            onMouseEnter={() => setActiveLayer('build')}
            className="cursor-pointer"
          >
            <rect
              x="54"
              y="32"
              width="320"
              height="52"
              fill={activeLayer === 'build' ? '#EEF3FF' : '#F7F6F2'}
              stroke={activeLayer === 'build' ? '#0047FF' : '#B9B5A8'}
              strokeWidth={activeLayer === 'build' ? '1.5' : '1'}
              style={{ transition: 'fill 180ms ease, stroke 180ms ease' }}
            />
            <text
              x="70"
              y="54"
              fill={activeLayer === 'build' ? '#0047FF' : '#6C727D'}
              fontSize="10"
              fontFamily="IBM Plex Mono, monospace"
            >
              01 / BUILD
            </text>
            <text
              x="70"
              y="72"
              fill="#0E1014"
              fontSize="13"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Web Interface & Application Surface
            </text>
            <circle
              cx="354"
              cy="58"
              r="3.5"
              fill={activeLayer === 'build' ? '#0047FF' : '#B9B5A8'}
            />
          </g>

          {/* Vertical connector */}
          <line
            x1="214"
            y1="84"
            x2="214"
            y2="104"
            stroke={activeLayer === 'test' || activeLayer === 'build' ? '#0047FF' : '#9E9B90'}
            strokeWidth="1.25"
          />

          {/* Layer 02: Test */}
          <g
            onClick={() => setActiveLayer('test')}
            onMouseEnter={() => setActiveLayer('test')}
            className="cursor-pointer"
          >
            <rect
              x="54"
              y="104"
              width="320"
              height="52"
              fill={activeLayer === 'test' ? '#EEF3FF' : '#F7F6F2'}
              stroke={activeLayer === 'test' ? '#0047FF' : '#B9B5A8'}
              strokeWidth={activeLayer === 'test' ? '1.5' : '1'}
              style={{ transition: 'fill 180ms ease, stroke 180ms ease' }}
            />
            <text
              x="70"
              y="126"
              fill={activeLayer === 'test' ? '#0047FF' : '#6C727D'}
              fontSize="10"
              fontFamily="IBM Plex Mono, monospace"
            >
              02 / TEST
            </text>
            <text
              x="70"
              y="144"
              fill="#0E1014"
              fontSize="13"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              QA Verification & API Contract Layer
            </text>
            <circle
              cx="354"
              cy="130"
              r="3.5"
              fill={activeLayer === 'test' ? '#0047FF' : '#B9B5A8'}
            />
          </g>

          {/* Vertical connector */}
          <line
            x1="214"
            y1="156"
            x2="214"
            y2="176"
            stroke={activeLayer === 'secure' || activeLayer === 'test' ? '#0047FF' : '#9E9B90'}
            strokeWidth="1.25"
          />

          {/* Layer 03: Secure */}
          <g
            onClick={() => setActiveLayer('secure')}
            onMouseEnter={() => setActiveLayer('secure')}
            className="cursor-pointer"
          >
            <rect
              x="54"
              y="176"
              width="320"
              height="52"
              fill={activeLayer === 'secure' ? '#EEF3FF' : '#F7F6F2'}
              stroke={activeLayer === 'secure' ? '#0047FF' : '#B9B5A8'}
              strokeWidth={activeLayer === 'secure' ? '1.5' : '1'}
              style={{ transition: 'fill 180ms ease, stroke 180ms ease' }}
            />
            <text
              x="70"
              y="198"
              fill={activeLayer === 'secure' ? '#0047FF' : '#6C727D'}
              fontSize="10"
              fontFamily="IBM Plex Mono, monospace"
            >
              03 / SECURE
            </text>
            <text
              x="70"
              y="216"
              fill="#0E1014"
              fontSize="13"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Authorization & Trust Boundaries
            </text>
            <circle
              cx="354"
              cy="202"
              r="3.5"
              fill={activeLayer === 'secure' ? '#0047FF' : '#B9B5A8'}
            />
          </g>

          {/* Coordinate label */}
          <text
            x="388"
            y="248"
            textAnchor="end"
            fill="#6C727D"
            fontSize="9"
            fontFamily="IBM Plex Mono, monospace"
          >
            SCOPE: REMOTE · GLOBAL
          </text>
        </svg>
      </div>

      {/* Interactive layer readout */}
      <div className="pt-4 border-t border-[#E2E0D8] space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1" role="group" aria-label="Select architecture layer">
            {layers.map((layer) => (
              <button
                key={layer.id}
                type="button"
                onClick={() => setActiveLayer(layer.id)}
                className={`px-2.5 py-1 text-[11px] font-mono transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  activeLayer === layer.id
                    ? 'bg-[#0E1014] text-[#F7F6F2]'
                    : 'bg-transparent text-[#6C727D] hover:text-[#0E1014]'
                }`}
              >
                {layer.index}
              </button>
            ))}
          </div>
          <span className="font-mono text-[11px] text-[#0047FF] truncate">{current.label}</span>
        </div>
        <p className="font-mono text-[11px] text-[#6C727D]">{current.axis}</p>
        <p className="text-xs text-[#4A4F57] leading-relaxed">{current.detail}</p>
        <p className="font-mono text-[11px] text-[#0E1014] pt-1">
          Output: {current.deliverable}
        </p>
      </div>
    </div>
  );
}
