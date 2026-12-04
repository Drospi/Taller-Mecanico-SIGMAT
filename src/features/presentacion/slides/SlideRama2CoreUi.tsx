import { useState } from 'react';
import { Cpu, GitBranch, Palette, Sparkles, Wrench } from 'lucide-react';
import { THEME_PALETTES } from '../../../config/theme.config';
import { useThemeStore } from '../../../store';
import {
  AssignPartButton,
  Badge,
  CancelButton,
  Card,
  CloseOrderButton,
  CreateButton,
  DeleteButton,
  EditButton,
  ExportExcelButton,
  ExportPdfButton,
  RefreshButton,
  ResolveAlertButton,
  SaveButton,
  StockMovementButton,
  ThemeToggleButton,
  ViewDetailButton,
} from '../../../components/ui';

const ZUSTAND_STORES = [
  { name: 'useThemeStore', role: 'Modo Negro / Modo Claro persistido' },
  { name: 'useAuthStore', role: 'Sesión activa, login, logout y rol' },
  { name: 'useNavigationStore', role: 'Navegación filtrada por actor UML' },
  { name: 'useInventoryStore', role: 'Productos, categorías, kardex y alertas' },
  { name: 'useServiceStore', role: 'Vehículos, órdenes y asignación BCE' },
  { name: 'useAdminStore', role: 'Roles, usuarios y reportes PDF/Excel' },
  { name: 'useToastStore', role: 'Alertas visuales globales en tiempo real' },
];

export function SlideRama2CoreUi() {
  const theme = useThemeStore((s) => s.theme);
  const [selectedBtn, setSelectedBtn] = useState(
    'Haz clic en cualquier botón reutilizable para ver su firma TSX.'
  );

  return (
    <div className="h-full flex flex-col justify-between gap-5">
      {/* Cabecera de Rama 2 */}
      <div className="stagger-item stagger-1 flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <Badge tone="accent" dot>
              RAMA 2 / 5
            </Badge>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[3px] bg-[var(--bg-elevated)] border border-[var(--border-strong)] font-mono-tech text-xs font-bold text-[#C084FC]">
              <GitBranch className="w-3.5 h-3.5" />
              feat/core-zustand-ui
            </span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            Zustand, Config, Utils (PDF/Excel), Modo Claro/Negro y 17 Botones Reutilizables
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
            Núcleo arquitectónico del frontend: estado global desacoplado, utilidades puras y sistema de diseño industrial dual.
          </p>
        </div>
        <ThemeToggleButton />
      </div>

      {/* Grid central */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1 items-start">
        {/* 7 Stores Zustand */}
        <Card
          index="SRC/STORE/ · ZUSTAND v5"
          dotColor="#A855F7"
          title="7 Stores de Estado Global"
          className="stagger-item stagger-2 lg:col-span-5"
        >
          <div className="space-y-2">
            {ZUSTAND_STORES.map((st, idx) => (
              <div
                key={st.name}
                className="p-2.5 rounded-[4px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex items-center justify-between gap-2 text-xs"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-mono-tech text-[10px] font-bold text-[var(--accent)]">
                    0{idx + 1}
                  </span>
                  <span className="font-mono-tech font-bold text-[var(--text-primary)] truncate">
                    {st.name}
                  </span>
                </div>
                <span className="text-[11px] text-[var(--text-secondary)] text-right truncate">
                  {st.role}
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Columna derecha: Config/Utils + Temas + Botones */}
        <div className="lg:col-span-7 space-y-4">
          <div className="stagger-item stagger-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Card
              index="SRC/CONFIG/ & SRC/UTILS/"
              dotColor="#3B82F6"
              title="Configuración y Utilidades"
              headerRight={<Cpu className="w-4 h-4 text-[#3B82F6]" />}
            >
              <div className="space-y-2 text-xs">
                <div className="p-2 rounded-[3px] bg-[var(--bg-elevated)] font-mono-tech text-[11px]">
                  <strong className="text-[var(--accent)]">config/:</strong> app, theme, roles, db
                </div>
                <div className="p-2 rounded-[3px] bg-[var(--bg-elevated)] font-mono-tech text-[11px]">
                  <strong className="text-[#8CE043]">utils/:</strong> apiClient, formatters, validators,{' '}
                  <span className="text-[var(--text-primary)]">exportPdf.ts</span>,{' '}
                  <span className="text-[var(--text-primary)]">exportExcel.ts</span>
                </div>
              </div>
            </Card>

            <Card
              index={`TEMA ACTIVO: ${theme === 'dark' ? 'MODO NEGRO' : 'MODO CLARO'}`}
              dotColor="#F2491E"
              title="Paleta Dual AXIS WORKS"
              headerRight={<Palette className="w-4 h-4 text-[var(--accent)]" />}
            >
              <div className="grid grid-cols-2 gap-2 text-xs">
                {(['dark', 'light'] as const).map((m) => {
                  const p = THEME_PALETTES[m];
                  return (
                    <div
                      key={m}
                      className="p-2.5 rounded-[4px] border border-[var(--border-subtle)] space-y-1.5"
                      style={{ backgroundColor: p.bgBase, color: p.textPrimary }}
                    >
                      <div className="font-mono-tech text-[10px] font-bold uppercase">
                        {p.label}
                      </div>
                      <div className="flex gap-1">
                        {[p.bgSurface, p.bgElevated, p.accent, p.statusSuccess].map((hex) => (
                          <span
                            key={hex}
                            className="w-4 h-4 rounded-[2px] border border-white/15"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>

          {/* Galería viva de botones reutilizables */}
          <Card
            index="SRC/COMPONENTS/UI/BUTTONS/ · 17 COMPONENTES"
            dotColor="#8CE043"
            title="Galería Interactiva de Botones Reutilizables"
            headerRight={<Wrench className="w-4 h-4 text-[var(--accent)]" />}
            className="stagger-item stagger-4"
          >
            <div className="flex flex-wrap gap-2">
              <CreateButton
                size="xs"
                label="Crear"
                onClick={() => setSelectedBtn('<CreateButton label="Registrar Producto" />')}
              />
              <EditButton
                size="xs"
                onClick={() => setSelectedBtn('<EditButton iconOnly={false} />')}
              />
              <DeleteButton
                size="xs"
                onClick={() => setSelectedBtn('<DeleteButton label="Eliminar / Anular" />')}
              />
              <SaveButton
                type="button"
                size="xs"
                onClick={() => setSelectedBtn('<SaveButton loading={saving} />')}
              />
              <CancelButton
                size="xs"
                onClick={() => setSelectedBtn('<CancelButton onClick={onClose} />')}
              />
              <StockMovementButton
                size="xs"
                tipo="ENTRADA"
                onClick={() => setSelectedBtn('<StockMovementButton tipo="ENTRADA" />')}
              />
              <StockMovementButton
                size="xs"
                tipo="SALIDA"
                onClick={() => setSelectedBtn('<StockMovementButton tipo="SALIDA" />')}
              />
              <AssignPartButton
                size="xs"
                onClick={() => setSelectedBtn('<AssignPartButton label="Asignar Repuesto" />')}
              />
              <CloseOrderButton
                size="xs"
                onClick={() => setSelectedBtn('<CloseOrderButton />')}
              />
              <ResolveAlertButton
                size="xs"
                onClick={() => setSelectedBtn('<ResolveAlertButton />')}
              />
              <ExportPdfButton
                size="xs"
                onClick={() => setSelectedBtn('<ExportPdfButton onClick={exportarReportePDF} />')}
              />
              <ExportExcelButton
                size="xs"
                onClick={() => setSelectedBtn('<ExportExcelButton onClick={exportarReporteExcel} />')}
              />
              <ViewDetailButton
                size="xs"
                onClick={() => setSelectedBtn('<ViewDetailButton label="Ver detalle" />')}
              />
              <RefreshButton
                size="xs"
                onClick={() => setSelectedBtn('<RefreshButton spinning={loading} />')}
              />
            </div>

            <div className="mt-3 p-2.5 rounded-[4px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] font-mono-tech text-[11px] text-[var(--text-primary)] flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
              <span className="truncate">{selectedBtn}</span>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
