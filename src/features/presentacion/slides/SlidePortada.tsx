import { ArrowRight, GitBranch, Keyboard } from 'lucide-react';
import { APP_CONFIG } from '../../../config/app.config';
import type { DashboardResumen } from '../../../types/models';
import { Badge } from '../../../components/ui';
import { AnimatedNumber } from '../components/Reveal';
import { GITHUB_BRANCHES } from './branches.data';

interface SlidePortadaProps {
  dashboard: DashboardResumen;
  onJumpSlide: (index: number) => void;
}

export function SlidePortada({ dashboard, onJumpSlide }: SlidePortadaProps) {
  return (
    <div className="relative h-full flex flex-col justify-between gap-6">
      {/* Engranajes metálicos contrarrotantes estilo AXIS WORKS */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute -right-4 top-0 w-[390px] h-[390px] opacity-90"
      >
        <svg viewBox="0 0 420 420" fill="none" className="w-full h-full">
          <defs>
            <linearGradient id="slideSteel" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D8DCE4" stopOpacity="0.82" />
              <stop offset="50%" stopColor="#4A505E" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#181A20" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="slideOrange" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF6B42" />
              <stop offset="60%" stopColor="#F2491E" />
              <stop offset="100%" stopColor="#992306" />
            </linearGradient>
          </defs>

          <g className="animate-gear-slow" style={{ transformOrigin: '245px 190px' }}>
            <circle cx="245" cy="190" r="115" stroke="url(#slideSteel)" strokeWidth="22" strokeDasharray="18 11" />
            <circle cx="245" cy="190" r="92" stroke="url(#slideSteel)" strokeWidth="14" />
            <circle cx="245" cy="190" r="54" stroke="url(#slideOrange)" strokeWidth="12" />
            <circle cx="245" cy="190" r="22" fill="var(--bg-surface)" stroke="#F2491E" strokeWidth="5" />
          </g>

          <g className="animate-gear-reverse" style={{ transformOrigin: '102px 108px' }}>
            <circle cx="102" cy="108" r="60" stroke="url(#slideSteel)" strokeWidth="15" strokeDasharray="14 9" />
            <circle cx="102" cy="108" r="42" stroke="url(#slideSteel)" strokeWidth="8" />
            <circle cx="102" cy="108" r="16" fill="var(--bg-surface)" stroke="url(#slideSteel)" strokeWidth="5" />
          </g>

          <g className="animate-gear-fast" style={{ transformOrigin: '132px 300px' }}>
            <circle cx="132" cy="300" r="50" stroke="url(#slideOrange)" strokeWidth="13" strokeDasharray="12 8" />
            <circle cx="132" cy="300" r="33" stroke="url(#slideSteel)" strokeWidth="7" />
            <circle cx="132" cy="300" r="13" fill="var(--bg-surface)" stroke="#8CE043" strokeWidth="4" />
          </g>

          <path
            d="M 102 108 L 245 190 L 132 300"
            stroke="#F2491E"
            strokeWidth="2"
            strokeOpacity="0.75"
            className="animate-flow-dash"
          />
        </svg>
      </div>

      {/* Hero principal */}
      <div className="relative z-10 max-w-2xl space-y-4 pt-2">
        <div className="stagger-item stagger-1 flex flex-wrap items-center gap-2.5">
          <Badge tone="accent" dot>
            SIGMAT · v{APP_CONFIG.version}
          </Badge>
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
            TALLER MECÁNICO · ESTRUCTURA DE 5 RAMAS EN GITHUB
          </span>
        </div>

        <h1 className="stagger-item stagger-2 font-display text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.03] tracking-tight text-[var(--text-primary)]">
          Arquitectura modular en{' '}
          <span className="text-[var(--accent)]">5 ramas UML.</span>
        </h1>

        <p className="stagger-item stagger-3 text-sm sm:text-base text-[var(--text-secondary)] max-w-xl leading-relaxed">
          Sistema de Gestión de Inventario y Servicio Técnico construido con{' '}
          <strong className="text-[var(--text-primary)]">React 19, TypeScript, Zustand y SQLite real</strong>,
          dividido por capas arquitectónicas y actores desde la base de datos hasta la integración final en{' '}
          <code className="font-mono-tech text-[var(--accent)]">main</code>.
        </p>

        {/* 4 KPIs vivos de SQLite */}
        <div className="stagger-item stagger-4 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 max-w-2xl">
          {[
            { label: 'RAMAS GITHUB', val: 5, suffix: '', dot: '#F2491E' },
            { label: 'TABLAS SQLITE', val: 10, suffix: '', dot: '#8CE043' },
            { label: 'ACTORES UML', val: 3, suffix: '', dot: '#3B82F6' },
            { label: 'VALOR STOCK', val: dashboard.valorInventario, prefix: '$', decimals: 0, dot: '#F59E0B' },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="sigmat-card sigmat-scan-card rounded-[4px] p-3"
            >
              <div className="flex items-center gap-1.5 font-mono-tech text-[9px] uppercase tracking-widest text-[var(--text-muted)]">
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: kpi.dot }} />
                {kpi.label}
              </div>
              <div className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)] mt-1">
                <AnimatedNumber
                  value={kpi.val}
                  prefix={kpi.prefix}
                  suffix={kpi.suffix}
                  decimals={kpi.decimals ?? 0}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mapa interactivo de las 5 ramas (clic para ir a la diapositiva de esa rama) */}
      <div className="relative z-10 stagger-item stagger-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)] flex items-center gap-2">
            <GitBranch className="w-3.5 h-3.5 text-[var(--accent)]" />
            HOJA DE RUTA DE RAMAS (HAZ CLIC O PRESIONA LA TECLA →)
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[var(--accent)]">
            <Keyboard className="w-3.5 h-3.5" />
            Presiona → para avanzar
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {GITHUB_BRANCHES.map((br, idx) => (
            <button
              key={br.branch}
              type="button"
              onClick={() => onJumpSlide(idx + 1)}
              className="sigmat-card rounded-[4px] p-3.5 text-left hover:border-[var(--accent)] hover:-translate-y-0.5 transition-all cursor-pointer group flex flex-col justify-between gap-2"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-1.5">
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: br.color }}
                    />
                    <span className="font-mono-tech text-[10px] font-bold text-[var(--text-muted)]">
                      RAMA {br.number}
                    </span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 transition-all" />
                </div>
                <div className="font-mono-tech text-xs font-bold text-[var(--accent)] truncate">
                  {br.branch}
                </div>
                <div className="text-xs font-semibold text-[var(--text-primary)] mt-0.5">
                  {br.label}
                </div>
              </div>
              <p className="text-[11px] text-[var(--text-secondary)] leading-snug">
                {br.shortDesc}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
