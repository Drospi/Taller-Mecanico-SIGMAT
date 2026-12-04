import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Cog,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { useThemeStore } from '../../store';
import type {
  AlertaStock,
  DashboardResumen,
  MovimientoInventario,
  OrdenTrabajo,
  Producto,
} from '../../types/models';
import { apiRequest } from '../../utils/apiClient';
import { cn } from '../../utils/cn';
import { Badge, BaseButton, ThemeToggleButton } from '../../components/ui';
import { SlidePortada } from './slides/SlidePortada';
import { SlideRama1ApiDb } from './slides/SlideRama1ApiDb';
import { SlideRama2CoreUi } from './slides/SlideRama2CoreUi';
import { SlideRama3Inventario } from './slides/SlideRama3Inventario';
import { SlideRama4Servicio } from './slides/SlideRama4Servicio';
import { SlideRama5AdminAuth } from './slides/SlideRama5AdminAuth';
import { SlideCierreMain } from './slides/SlideCierreMain';

interface SlideDescriptor {
  index: string;
  shortLabel: string;
  branchTag: string;
  dotColor: string;
}

const SLIDES: SlideDescriptor[] = [
  { index: '01', shortLabel: 'Portada', branchTag: 'SIGMAT // 5 RAMAS', dotColor: '#F2491E' },
  { index: '02', shortLabel: '1. api-sqlite-db', branchTag: 'feat/api-sqlite-db', dotColor: '#F2491E' },
  { index: '03', shortLabel: '2. core-zustand-ui', branchTag: 'feat/core-zustand-ui', dotColor: '#A855F7' },
  { index: '04', shortLabel: '3. inventario', branchTag: 'feat/modulo-inventario', dotColor: '#8CE043' },
  { index: '05', shortLabel: '4. servicio-tecnico', branchTag: 'feat/modulo-servicio-tecnico', dotColor: '#F59E0B' },
  { index: '06', shortLabel: '5. admin-auth', branchTag: 'feat/modulo-admin-auth', dotColor: '#3B82F6' },
  { index: '07', shortLabel: 'Integración main', branchTag: 'merge → main', dotColor: '#8CE043' },
];

const FALLBACK_DASHBOARD: DashboardResumen = {
  totalProductos: 16,
  valorInventario: 5624.8,
  alertasPendientes: 3,
  ordenesAbiertas: 4,
  ordenesCerradas: 3,
  totalVehiculos: 8,
  movimientosHoy: 4,
  totalUsuariosActivos: 5,
  tablasConteo: [
    { tabla: 'roles', entidad: 'Rol', registros: 3 },
    { tabla: 'usuarios', entidad: 'Usuario', registros: 6 },
    { tabla: 'vehiculos', entidad: 'Vehiculo', registros: 8 },
    { tabla: 'categorias', entidad: 'Categoria', registros: 6 },
    { tabla: 'productos', entidad: 'Producto', registros: 16 },
    { tabla: 'ordenes_trabajo', entidad: 'OrdenTrabajo', registros: 7 },
    { tabla: 'detalle_orden_repuesto', entidad: 'DetalleOrdenRepuesto', registros: 12 },
    { tabla: 'movimientos_inventario', entidad: 'MovimientoInventario', registros: 18 },
    { tabla: 'alertas_stock', entidad: 'AlertaStock', registros: 4 },
    { tabla: 'reportes', entidad: 'Reporte', registros: 4 },
  ],
};

export function PresentacionView() {
  const toggleTheme = useThemeStore((s) => s.toggleTheme);

  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [isFullscreen, setIsFullscreen] = useState(false);

  const [dashboard, setDashboard] = useState<DashboardResumen>(FALLBACK_DASHBOARD);
  const [productos, setProductos] = useState<Producto[]>([]);
  const [ordenes, setOrdenes] = useState<OrdenTrabajo[]>([]);
  const [movimientos, setMovimientos] = useState<MovimientoInventario[]>([]);
  const [alertas, setAlertas] = useState<AlertaStock[]>([]);
  const [liveConnected, setLiveConnected] = useState(false);

  const touchStartX = useRef<number | null>(null);

  const goToSlide = useCallback((target: number) => {
    setCurrentSlide((prev) => {
      const clamped = Math.max(0, Math.min(SLIDES.length - 1, target));
      if (clamped === prev) return prev;
      setDirection(clamped > prev ? 'next' : 'prev');
      return clamped;
    });
  }, []);

  const goNext = useCallback(() => {
    setCurrentSlide((prev) => {
      if (prev >= SLIDES.length - 1) return prev;
      setDirection('next');
      return prev + 1;
    });
  }, []);

  const goPrev = useCallback(() => {
    setCurrentSlide((prev) => {
      if (prev <= 0) return prev;
      setDirection('prev');
      return prev - 1;
    });
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      void document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      void document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  // Escucha teclado: → / Space / PageDown (Siguiente), ← / PageUp (Anterior), 1-7 (Saltar), F (Fullscreen), T (Tema)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToSlide(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToSlide(SLIDES.length - 1);
      } else if (e.key >= '1' && e.key <= String(SLIDES.length)) {
        goToSlide(Number(e.key) - 1);
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key === 't' || e.key === 'T') {
        e.preventDefault();
        toggleTheme();
      }
    };

    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('fullscreenchange', onFsChange);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('fullscreenchange', onFsChange);
    };
  }, [goNext, goPrev, goToSlide, toggleFullscreen, toggleTheme]);

  // Carga en vivo de SQLite para que todas las diapositivas muestren datos reales
  useEffect(() => {
    let active = true;
    void Promise.all([
      apiRequest<DashboardResumen>('/dashboard'),
      apiRequest<Producto[]>('/productos'),
      apiRequest<OrdenTrabajo[]>('/ordenes'),
      apiRequest<MovimientoInventario[]>('/movimientos'),
      apiRequest<AlertaStock[]>('/alertas'),
    ])
      .then(([dash, prods, ords, movs, alrs]) => {
        if (!active) return;
        setDashboard(dash);
        setProductos(prods);
        setOrdenes(ords);
        setMovimientos(movs);
        setAlertas(alrs);
        setLiveConnected(true);
      })
      .catch(() => {
        if (!active) return;
        setLiveConnected(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const progressPct = ((currentSlide + 1) / SLIDES.length) * 100;
  const activeMeta = SLIDES[currentSlide];

  const renderSlide = () => {
    switch (currentSlide) {
      case 0:
        return <SlidePortada dashboard={dashboard} onJumpSlide={goToSlide} />;
      case 1:
        return <SlideRama1ApiDb dashboard={dashboard} />;
      case 2:
        return <SlideRama2CoreUi />;
      case 3:
        return (
          <SlideRama3Inventario
            productos={productos}
            movimientos={movimientos}
            alertas={alertas}
          />
        );
      case 4:
        return <SlideRama4Servicio ordenes={ordenes} />;
      case 5:
        return <SlideRama5AdminAuth />;
      case 6:
      default:
        return <SlideCierreMain onJumpSlide={goToSlide} />;
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col bg-[var(--bg-base)] text-[var(--text-primary)] sigmat-hero-surface relative overflow-x-hidden select-none"
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
        const delta = touchStartX.current - endX;
        touchStartX.current = null;
        if (delta > 50) goNext();
        else if (delta < -50) goPrev();
      }}
    >
      {/* Fondo de cuadrícula industrial */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 sigmat-grid-bg opacity-20"
      />

      {/* Barra superior de progreso */}
      <div className="fixed top-0 left-0 right-0 h-[3px] z-50 bg-[var(--border-subtle)]">
        <div
          className="h-full bg-[var(--accent)] transition-all duration-400 ease-out"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Barra superior Keynote (SIN ningún botón ni enlace que redirija fuera de /presentacion) */}
      <header className="relative z-30 h-14 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/92 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="w-7 h-7 rounded-[4px] bg-[var(--accent)] text-white flex items-center justify-center">
            <Cog className="w-4 h-4 animate-gear-slow" />
          </div>
          <span className="font-display font-bold text-xs sm:text-sm tracking-[0.16em]">
            SIGMAT
          </span>
          <span className="hidden sm:inline-block h-4 w-px bg-[var(--border-strong)]" />
          <span className="hidden sm:inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[var(--accent)] font-semibold">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: activeMeta.dotColor }}
            />
            {activeMeta.branchTag}
          </span>
        </div>

        {/* Riel superior de las 7 diapositivas (clic directo en cada rama) */}
        <nav className="hidden xl:flex items-center gap-1">
          {SLIDES.map((s, idx) => {
            const isActive = idx === currentSlide;
            return (
              <button
                key={s.index}
                type="button"
                onClick={() => goToSlide(idx)}
                className={cn(
                  'px-2.5 py-1 rounded-[3px] font-mono-tech text-[10px] uppercase tracking-wider transition-all cursor-pointer border',
                  isActive
                    ? 'bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--text-primary)] font-bold'
                    : 'bg-transparent border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
                )}
              >
                {s.shortLabel}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <Badge tone={liveConnected ? 'ok' : 'accent'} dot className="hidden md:inline-flex">
            {liveConnected ? 'SQLITE VIVO' : 'DEMO'}
          </Badge>
          <ThemeToggleButton compact />
          <BaseButton
            size="sm"
            variant="secondary"
            onClick={toggleFullscreen}
            title="Pantalla completa (tecla F)"
            aria-label="Pantalla completa"
            leftIcon={
              isFullscreen ? (
                <Minimize2 className="w-3.5 h-3.5" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5" />
              )
            }
          />
        </div>
      </header>

      {/* Escenario principal de la Diapositiva Activa (re-monta con key para disparar animaciones) */}
      <main className="relative z-10 flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div
          key={`${currentSlide}-${direction}`}
          className={cn(
            'w-full max-w-[1320px] mx-auto',
            direction === 'next' ? 'animate-slide-right' : 'animate-slide-left'
          )}
        >
          {renderSlide()}
        </div>
      </main>

      {/* Dock inferior de navegación Keynote */}
      <footer className="relative z-30 h-14 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-2">
          <BaseButton
            size="sm"
            variant="secondary"
            disabled={currentSlide === 0}
            onClick={goPrev}
            leftIcon={<ChevronLeft className="w-4 h-4" />}
          >
            Anterior
          </BaseButton>
          <BaseButton
            size="sm"
            variant="primary"
            disabled={currentSlide === SLIDES.length - 1}
            onClick={goNext}
            rightIcon={<ChevronRight className="w-4 h-4" />}
          >
            Siguiente
          </BaseButton>
        </div>

        {/* Puntos indicadores de diapositivas */}
        <div className="flex items-center gap-2">
          {SLIDES.map((s, idx) => {
            const isActive = idx === currentSlide;
            return (
              <button
                key={s.index}
                type="button"
                onClick={() => goToSlide(idx)}
                title={`${s.index} · ${s.branchTag}`}
                aria-label={`Ir a diapositiva ${idx + 1}: ${s.branchTag}`}
                className={cn(
                  'h-2 rounded-full transition-all duration-300 cursor-pointer',
                  isActive
                    ? 'w-7 bg-[var(--accent)]'
                    : 'w-2 bg-[var(--border-strong)] hover:bg-[var(--text-secondary)]'
                )}
              />
            );
          })}
        </div>

        <div className="flex items-center gap-3 font-mono-tech text-[11px] text-[var(--text-muted)]">
          <span className="hidden lg:inline">
            ← → Navegar · 1–7 Saltar · F Fullscreen · T Tema
          </span>
          <span className="px-2 py-0.5 rounded-[3px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)] font-bold">
            {String(currentSlide + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
          </span>
        </div>
      </footer>
    </div>
  );
}
