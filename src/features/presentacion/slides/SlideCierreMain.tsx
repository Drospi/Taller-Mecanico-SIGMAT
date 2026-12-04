import { CheckCircle2, Cog, GitMerge } from 'lucide-react';
import { GITHUB_BRANCHES } from './branches.data';
import { Badge, Card } from '../../../components/ui';

interface SlideCierreMainProps {
  onJumpSlide: (index: number) => void;
}

export function SlideCierreMain({ onJumpSlide }: SlideCierreMainProps) {
  return (
    <div className="h-full flex flex-col justify-between gap-5">
      {/* Encabezado */}
      <div className="stagger-item stagger-1 flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <Badge tone="ok" dot>
              INTEGRACIÓN COMPLETA
            </Badge>
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
              GIT WORKFLOW · 5 RAMAS → MAIN
            </span>
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-[var(--text-primary)]">
            Integración limpia en <span className="text-[var(--accent)]">main</span>
          </h2>
        </div>
        <span className="font-mono-tech text-xs text-[var(--text-muted)]">
          0 errores TypeScript · 0 advertencias oxlint
        </span>
      </div>

      {/* Grafo Visual Animado de Merge en GitHub */}
      <Card
        index="GRAFO GIT · MERGE PROGRESIVO SIN CONFLICTOS"
        dotColor="#8CE043"
        title="Flujo de Ramas hacia main"
        headerRight={
          <Badge tone="ok" dot>
            <GitMerge className="w-3 h-3" />
            5 / 5 INTEGRADAS
          </Badge>
        }
        className="stagger-item stagger-2"
      >
        <div className="space-y-4">
          {/* SVG animado de commits y merges */}
          <div className="w-full overflow-x-auto pb-1">
            <svg viewBox="0 0 980 140" className="w-full min-w-[680px] h-[126px]" fill="none">
              {/* Línea base main */}
              <line x1="40" y1="34" x2="940" y2="34" stroke="var(--border-strong)" strokeWidth="4" />
              <line
                x1="40"
                y1="34"
                x2="940"
                y2="34"
                stroke="#F2491E"
                strokeWidth="3"
                className="animate-flow-dash"
              />

              {/* Nodo inicial main */}
              <circle cx="48" cy="34" r="9" fill="#0E1014" stroke="#CFD4DD" strokeWidth="3" />
              <text x="48" y="16" textAnchor="middle" fill="var(--text-muted)" fontSize="11" fontFamily="JetBrains Mono">
                init
              </text>

              {/* 5 arcos de ramas haciendo merge en main */}
              {GITHUB_BRANCHES.map((br, idx) => {
                const startX = 95 + idx * 162;
                const midX = startX + 72;
                const endX = startX + 144;
                return (
                  <g key={br.branch}>
                    <path
                      d={`M ${startX} 34 C ${startX + 14} 96, ${midX - 24} 96, ${midX} 96 C ${midX + 24} 96, ${endX - 14} 96, ${endX} 34`}
                      stroke={br.color}
                      strokeWidth="3"
                      strokeOpacity="0.85"
                      className="animate-flow-dash"
                    />
                    {/* Commit en rama */}
                    <circle cx={midX} cy="96" r="8" fill={br.color} stroke="var(--bg-surface)" strokeWidth="2.5" />
                    {/* Merge en main */}
                    <circle cx={endX} cy="34" r="8" fill="#8CE043" stroke="var(--bg-surface)" strokeWidth="2.5" />
                    <text
                      x={midX}
                      y="122"
                      textAnchor="middle"
                      fill="var(--text-primary)"
                      fontSize="10.5"
                      fontWeight="600"
                      fontFamily="JetBrains Mono"
                    >
                      {br.branch.replace('feat/', '')}
                    </text>
                  </g>
                );
              })}

              {/* Etiqueta final main */}
              <rect x="896" y="18" width="66" height="30" rx="4" fill="#F2491E" />
              <text
                x="929"
                y="37"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="12"
                fontWeight="700"
                fontFamily="JetBrains Mono"
              >
                main
              </text>
            </svg>
          </div>

          {/* Pills clickeables para volver a cualquier rama si alguien pregunta */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {GITHUB_BRANCHES.map((br, idx) => (
              <button
                key={br.branch}
                type="button"
                onClick={() => onJumpSlide(idx + 1)}
                className="p-2.5 rounded-[4px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--accent)] text-left transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-mono-tech text-[10px] font-bold" style={{ color: br.color }}>
                    RAMA {br.number}
                  </span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--status-ok)]" />
                </div>
                <div className="font-mono-tech text-[11px] font-semibold text-[var(--text-primary)] truncate mt-0.5">
                  {br.branch}
                </div>
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Banner de cierre industrial naranja AXIS WORKS (sin botón de redirección) */}
      <div className="stagger-item stagger-3 sigmat-cta-banner rounded-[4px] p-6 sm:p-8 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -bottom-14 w-56 h-56 opacity-20"
        >
          <Cog className="w-full h-full text-black animate-gear-slow" />
        </div>

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-white/80">
              SIGMAT // TALLER MECÁNICO AUTOMOTRIZ
            </div>
            <h3 className="font-display text-2xl sm:text-4xl font-bold text-white mt-2 leading-tight">
              Precisión técnica, datos reales y código 100% reutilizable.
            </h3>
            <p className="text-xs sm:text-sm text-white/90 mt-2 leading-relaxed">
              Gracias por su atención. Todo el sistema está respaldado por SQLite real, Zustand, 17 botones reutilizables y trazabilidad completa con los diagramas UML.
            </p>
          </div>

          <div className="grid grid-cols-4 gap-4 font-mono-tech shrink-0 border-t lg:border-t-0 lg:border-l border-white/25 pt-4 lg:pt-0 lg:pl-6">
            {[
              { v: '5', l: 'Ramas' },
              { v: '10', l: 'Tablas' },
              { v: '7', l: 'Stores' },
              { v: '17', l: 'Botones' },
            ].map((s) => (
              <div key={s.l}>
                <div className="text-2xl font-bold text-white">{s.v}</div>
                <div className="text-[10px] uppercase tracking-wider text-white/80">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
