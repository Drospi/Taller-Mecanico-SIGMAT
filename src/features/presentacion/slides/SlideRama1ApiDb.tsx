import { useState } from 'react';
import { Database, GitBranch, Layers, Server, ShieldCheck } from 'lucide-react';
import { DB_SCHEMA_METADATA, type TableSchemaDescriptor } from '../../../config/db.config';
import type { DashboardResumen } from '../../../types/models';
import { Badge, Card } from '../../../components/ui';
import { cn } from '../../../utils/cn';

interface SlideRama1ApiDbProps {
  dashboard: DashboardResumen;
}

export function SlideRama1ApiDb({ dashboard }: SlideRama1ApiDbProps) {
  const [selectedTable, setSelectedTable] = useState<TableSchemaDescriptor>(DB_SCHEMA_METADATA[4]);
  const counts = new Map(dashboard.tablasConteo.map((t) => [t.tabla, t.registros]));

  return (
    <div className="h-full flex flex-col justify-between gap-5">
      {/* Cabecera de Rama 1 */}
      <div className="stagger-item stagger-1 flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <Badge tone="accent" dot>
              RAMA 1 / 5
            </Badge>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[3px] bg-[var(--bg-elevated)] border border-[var(--border-strong)] font-mono-tech text-xs font-bold text-[var(--accent)]">
              <GitBranch className="w-3.5 h-3.5" />
              feat/api-sqlite-db
            </span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            Base de Datos SQLite, 10 Tablas UML, Controladores BCE y API REST
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
            Esquema relacional nativo en <code className="font-mono-tech text-[var(--text-primary)]">db/sigmat.sqlite</code> con 10 archivos independientes en{' '}
            <code className="font-mono-tech text-[var(--text-primary)]">db/tables/</code>, datos reales de taller y API integrada en Vite.
          </p>
        </div>
        <Badge tone="ok" dot>
          PRAGMA foreign_keys = ON · WAL
        </Badge>
      </div>

      {/* Cuerpo interactivo: 10 tablas a la izquierda + Inspector a la derecha */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1 items-start">
        <div className="stagger-item stagger-2 lg:col-span-7 grid grid-cols-2 gap-2">
          {DB_SCHEMA_METADATA.map((tbl, idx) => {
            const isSel = selectedTable.tableName === tbl.tableName;
            const rowCount = counts.get(tbl.tableName) ?? 0;
            return (
              <button
                key={tbl.tableName}
                type="button"
                onClick={() => setSelectedTable(tbl)}
                className={cn(
                  'p-3 rounded-[4px] border text-left transition-all cursor-pointer flex items-center justify-between gap-2',
                  isSel
                    ? 'bg-[var(--accent-soft)] border-[var(--accent)] shadow-md'
                    : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                )}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono-tech text-[10px] font-bold text-[var(--accent)]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-[var(--text-primary)] truncate">
                      {tbl.className}
                    </span>
                  </div>
                  <div className="font-mono-tech text-[10px] text-[var(--text-muted)] truncate">
                    {tbl.fileName}
                  </div>
                </div>
                <Badge tone={isSel ? 'accent' : 'ok'} dot>
                  {rowCount}
                </Badge>
              </button>
            );
          })}
        </div>

        <div className="stagger-item stagger-3 lg:col-span-5">
          <Card
            key={selectedTable.tableName}
            index={`INSPECTOR SQLITE · ${selectedTable.module.toUpperCase()}`}
            dotColor="#F2491E"
            title={`${selectedTable.className} → ${selectedTable.tableName}`}
            subtitle={selectedTable.fileName}
            headerRight={
              <Badge tone="ok" dot>
                {counts.get(selectedTable.tableName) ?? 0} FILAS
              </Badge>
            }
            className="animate-fade-up"
          >
            <div className="space-y-3 text-xs">
              <div className="flex flex-wrap gap-1.5">
                <Badge tone="accent" pill={false}>
                  PK: {selectedTable.primaryKey}
                </Badge>
                {selectedTable.foreignKeys.map((fk) => (
                  <Badge key={fk} tone="info" pill={false}>
                    FK: {fk}
                  </Badge>
                ))}
              </div>

              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)] mb-1">
                  ATRIBUTOS ({selectedTable.columns.length})
                </div>
                <div className="p-2.5 rounded-[4px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] font-mono-tech text-[11px] text-[var(--text-primary)] leading-relaxed">
                  {selectedTable.columns.join(', ')}
                </div>
              </div>

              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)] mb-1">
                  MÉTODOS DEL DIAGRAMA DE CLASES
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedTable.methods.map((m) => (
                    <span
                      key={m}
                      className="px-2 py-0.5 rounded-[3px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] font-mono-tech text-[11px] text-[var(--status-ok)]"
                    >
                      +{m}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Pilares de la Rama 1 */}
      <div className="stagger-item stagger-4 grid grid-cols-1 md:grid-cols-3 gap-3">
        {[
          {
            icon: <Database className="w-4 h-4 text-[var(--accent)]" />,
            title: 'db/seed.ts & db/reset.ts',
            desc: 'Datos automotrices reales: 16 repuestos, 8 vehículos, 7 órdenes, 18 movimientos, 4 alertas y hashes scrypt.',
          },
          {
            icon: <Layers className="w-4 h-4 text-[#8CE043]" />,
            title: 'db/controllers/ (BCE)',
            desc: 'ControladorAsignacionRepuesto, ControladorAlertaStock y ControladorInventario con transacciones SQLite.',
          },
          {
            icon: <Server className="w-4 h-4 text-[#3B82F6]" />,
            title: 'db/apiRouter.ts + Vite Plugin',
            desc: 'Más de 25 endpoints REST bajo /api/* integrados automáticamente en npm run dev y preview.',
          },
        ].map((item) => (
          <div
            key={item.title}
            className="sigmat-card rounded-[4px] p-3.5 flex items-start gap-3"
          >
            <div className="w-8 h-8 rounded-[4px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0">
              {item.icon}
            </div>
            <div>
              <div className="font-mono-tech text-xs font-bold text-[var(--text-primary)] flex items-center gap-1.5">
                {item.title}
                <ShieldCheck className="w-3.5 h-3.5 text-[var(--status-ok)]" />
              </div>
              <p className="text-[11px] text-[var(--text-secondary)] mt-0.5 leading-relaxed">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
