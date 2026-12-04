import { useState } from 'react';
import {
  Check,
  Database,
  FileSpreadsheet,
  FileText,
  GitBranch,
  LayoutDashboard,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { ROLE_PERMISSIONS, TEST_ACTOR_ACCOUNTS } from '../../../config/roles.config';
import { Badge, Card } from '../../../components/ui';
import { cn } from '../../../utils/cn';

export function SlideRama5AdminAuth() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const actor = TEST_ACTOR_ACCOUNTS[selectedIdx];
  const perms = ROLE_PERMISSIONS[actor.rol];

  return (
    <div className="h-full flex flex-col justify-between gap-4">
      {/* Cabecera de Rama 5 */}
      <div className="stagger-item stagger-1 flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <Badge tone="info" dot>
              RAMA 5 / 5
            </Badge>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[3px] bg-[var(--bg-elevated)] border border-[var(--border-strong)] font-mono-tech text-xs font-bold text-[#60A5FA]">
              <GitBranch className="w-3.5 h-3.5" />
              feat/modulo-admin-auth
            </span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            Login 3 Actores, Dashboard, Usuarios, Reportes PDF/Excel e Integración en main
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
            Autenticación con usuarios de prueba, panel adaptativo por rol, administración de cuentas, exportación PDF/Excel y vista de trazabilidad BD/UML.
          </p>
        </div>
        <Badge tone="info" dot>
          AUTH · ADMIN · DASHBOARD · SISTEMA
        </Badge>
      </div>

      {/* 3 Actores de Prueba seleccionables */}
      <div className="stagger-item stagger-2 grid grid-cols-1 md:grid-cols-3 gap-3">
        {TEST_ACTOR_ACCOUNTS.map((acc, idx) => {
          const active = idx === selectedIdx;
          return (
            <button
              key={acc.email}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={cn(
                'p-4 rounded-[4px] border text-left transition-all cursor-pointer',
                active
                  ? 'sigmat-card border-[var(--accent)] -translate-y-0.5 shadow-lg'
                  : 'sigmat-card opacity-80 hover:opacity-100'
              )}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: acc.dotColor }}
                  />
                  <span className="font-mono-tech text-xs font-bold text-[var(--text-muted)]">
                    ACTOR {acc.index}
                  </span>
                </div>
                <span className="font-mono-tech text-[10px] uppercase text-[var(--text-muted)]">
                  {acc.tag}
                </span>
              </div>
              <div className="font-display text-lg font-bold text-[var(--text-primary)]">
                {acc.rol}
              </div>
              <div className="text-xs text-[var(--text-secondary)] mt-0.5">
                {acc.nombreCompleto}
              </div>
              <div className="mt-2.5 p-2 rounded-[3px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] font-mono-tech text-[11px] flex justify-between gap-2">
                <span className="truncate text-[var(--text-primary)]">{acc.email}</span>
                <span className="text-[var(--accent)] shrink-0">{acc.password}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Detalle de permisos + Módulos de la Rama 5 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1 items-start">
        <Card
          key={actor.email}
          index={`CONTROL DE ACCESO · ${actor.rol.toUpperCase()}`}
          dotColor={actor.dotColor}
          title={`Permisos Dinámicos para ${actor.nombreCompleto}`}
          headerRight={<ShieldCheck className="w-4 h-4 text-[var(--accent)]" />}
          className="stagger-item stagger-3 lg:col-span-6 animate-fade-up"
        >
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'Gestionar Usuarios', ok: perms.canManageUsers },
              { label: 'Gestionar Categorías', ok: perms.canManageCategories },
              { label: 'CRUD Productos', ok: perms.canManageProducts },
              { label: 'Entradas / Salidas', ok: perms.canRegisterMovements },
              { label: 'Órdenes de Trabajo', ok: perms.canCreateOrders },
              { label: 'Asignar Repuestos BCE', ok: perms.canAssignParts },
              { label: 'Resolver Alertas', ok: perms.canResolveAlerts },
              { label: 'Reportes PDF / Excel', ok: perms.canExportReports },
            ].map((p) => (
              <div
                key={p.label}
                className={cn(
                  'px-2.5 py-2 rounded-[4px] border text-xs flex items-center gap-2',
                  p.ok
                    ? 'bg-[var(--status-ok-soft)] border-[var(--status-ok)]/35 text-[var(--text-primary)]'
                    : 'bg-[var(--bg-elevated)]/40 border-[var(--border-subtle)] text-[var(--text-muted)] opacity-60'
                )}
              >
                <span
                  className={cn(
                    'w-4 h-4 rounded-full flex items-center justify-center shrink-0',
                    p.ok ? 'bg-[var(--status-ok)] text-[#0A0A0C]' : 'bg-[var(--bg-muted)]'
                  )}
                >
                  <Check className="w-2.5 h-2.5" />
                </span>
                <span className="truncate font-medium">{p.label}</span>
              </div>
            ))}
          </div>
        </Card>

        <div className="stagger-item stagger-4 lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            {
              icon: <LayoutDashboard className="w-4 h-4 text-[var(--accent)]" />,
              title: 'Dashboard Adaptativo',
              desc: 'KPIs, tarjetas 01/02/03 y accesos rápidos filtrados según el actor autenticado.',
            },
            {
              icon: <Users className="w-4 h-4 text-[#3B82F6]" />,
              title: 'Usuarios y Roles',
              desc: 'CRUD completo, activación/desactivación y cambio de contraseña con hash scrypt.',
            },
            {
              icon: <FileText className="w-4 h-4 text-[var(--accent)]" />,
              title: 'Exportación PDF',
              desc: 'Reporte.exportarPDF() con encabezado corporativo SIGMAT y tablas autoTable.',
            },
            {
              icon: <FileSpreadsheet className="w-4 h-4 text-[#8CE043]" />,
              title: 'Exportación Excel (.xlsx)',
              desc: 'Reporte.exportarExcel() en libros .xlsx reales + vista BD/UML en ArquitecturaView.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="sigmat-card rounded-[4px] p-3.5 flex flex-col justify-between gap-2"
            >
              <div className="flex items-center gap-2 font-semibold text-xs text-[var(--text-primary)]">
                {item.icon}
                {item.title}
              </div>
              <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
          <div className="sm:col-span-2 p-3 rounded-[4px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex items-center justify-between gap-2 font-mono-tech text-xs">
            <span className="flex items-center gap-2 text-[var(--text-primary)]">
              <Database className="w-4 h-4 text-[var(--accent)]" />
              Integración final: App.tsx + main.tsx + README.md → main
            </span>
            <Badge tone="ok" dot>
              LISTO
            </Badge>
          </div>
        </div>
      </div>
    </div>
  );
}
