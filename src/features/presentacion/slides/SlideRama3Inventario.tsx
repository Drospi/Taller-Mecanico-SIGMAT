import { AlertTriangle, ArrowDownLeft, ArrowUpRight, FolderTree, GitBranch, Package } from 'lucide-react';
import type { AlertaStock, MovimientoInventario, Producto } from '../../../types/models';
import { formatCurrency, formatDateTime, getStockPercentage } from '../../../utils/formatters';
import { Badge, Card } from '../../../components/ui';
import { cn } from '../../../utils/cn';

interface SlideRama3InventarioProps {
  productos: Producto[];
  movimientos: MovimientoInventario[];
  alertas: AlertaStock[];
}

const FALLBACK_PRODUCTS: Producto[] = [
  { id_producto: 1, nombre: 'Aceite Sintético 5W-30 Castrol EDGE', unidad_medida: 'Litro', precio_unitario: 14.5, descripcion: '', stock_actual: 36, nivel_minimo: 12, id_categoria: 1, categoria_nombre: 'Lubricantes y Fluidos', stock_bajo: false },
  { id_producto: 3, nombre: 'Refrigerante Orgánico Prestone 50/50', unidad_medida: 'Galón', precio_unitario: 18.75, descripcion: '', stock_actual: 4, nivel_minimo: 6, id_categoria: 1, categoria_nombre: 'Lubricantes y Fluidos', stock_bajo: true },
  { id_producto: 5, nombre: 'Pastillas de Freno Cerámicas Brembo', unidad_medida: 'Juego', precio_unitario: 68.5, descripcion: '', stock_actual: 3, nivel_minimo: 4, id_categoria: 2, categoria_nombre: 'Sistema de Frenos', stock_bajo: true },
  { id_producto: 7, nombre: 'Filtro de Aceite Bosch P3312', unidad_medida: 'Unidad', precio_unitario: 11.4, descripcion: '', stock_actual: 25, nivel_minimo: 10, id_categoria: 3, categoria_nombre: 'Filtros y Admisión', stock_bajo: false },
  { id_producto: 11, nombre: 'Rótula de Suspensión Inferior 555', unidad_medida: 'Unidad', precio_unitario: 31.5, descripcion: '', stock_actual: 2, nivel_minimo: 4, id_categoria: 4, categoria_nombre: 'Suspensión y Dirección', stock_bajo: true },
  { id_producto: 12, nombre: 'Bujía NGK Laser Iridium IX', unidad_medida: 'Unidad', precio_unitario: 15.25, descripcion: '', stock_actual: 28, nivel_minimo: 12, id_categoria: 5, categoria_nombre: 'Sistema Eléctrico', stock_bajo: false },
];

const FALLBACK_MOVS: MovimientoInventario[] = [
  { id_movimiento: 18, tipo_movimiento: 'ENTRADA', cantidad: 10, fecha: '2026-11-22 16:10:00', motivo: 'Reposición bujías NGK Laser Iridium', id_producto: 12, id_usuario: 3, id_orden: null, producto_nombre: 'Bujía NGK Laser Iridium IX', unidad_medida: 'Unidad', usuario_nombre: 'Valeria Quiroga' },
  { id_movimiento: 17, tipo_movimiento: 'SALIDA', cantidad: 1, fecha: '2026-11-22 09:45:00', motivo: 'Asignación a OT-#5 (6107-SCZ)', id_producto: 9, id_usuario: 4, id_orden: 5, producto_nombre: 'Filtro de Combustible Diésel Sakurá', unidad_medida: 'Unidad', usuario_nombre: 'Javier Torres' },
  { id_movimiento: 16, tipo_movimiento: 'SALIDA', cantidad: 2, fecha: '2026-11-22 09:40:00', motivo: 'Asignación a OT-#5 (6107-SCZ)', id_producto: 3, id_usuario: 4, id_orden: 5, producto_nombre: 'Refrigerante Orgánico Prestone 50/50', unidad_medida: 'Galón', usuario_nombre: 'Javier Torres' },
];

const FALLBACK_ALERTS: AlertaStock[] = [
  { id_alerta: 1, fecha_generada: '2026-11-19 11:05:01', estado: 'PENDIENTE', id_producto: 5, producto_nombre: 'Pastillas de Freno Cerámicas Brembo', stock_actual: 3, nivel_minimo: 4, unidad_medida: 'Juego' },
  { id_alerta: 2, fecha_generada: '2026-11-21 15:30:02', estado: 'PENDIENTE', id_producto: 11, producto_nombre: 'Rótula de Suspensión Inferior 555', stock_actual: 2, nivel_minimo: 4, unidad_medida: 'Unidad' },
  { id_alerta: 3, fecha_generada: '2026-11-22 09:40:01', estado: 'PENDIENTE', id_producto: 3, producto_nombre: 'Refrigerante Orgánico Prestone 50/50', stock_actual: 4, nivel_minimo: 6, unidad_medida: 'Galón' },
];

export function SlideRama3Inventario({
  productos,
  movimientos,
  alertas,
}: SlideRama3InventarioProps) {
  const displayProducts = (productos.length > 0 ? productos : FALLBACK_PRODUCTS).slice(0, 6);
  const displayMovs = (movimientos.length > 0 ? movimientos : FALLBACK_MOVS).slice(0, 3);
  const pendingAlerts = (alertas.length > 0 ? alertas : FALLBACK_ALERTS).filter(
    (a) => a.estado === 'PENDIENTE'
  );

  return (
    <div className="h-full flex flex-col justify-between gap-4">
      {/* Cabecera de Rama 3 */}
      <div className="stagger-item stagger-1 flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <Badge tone="ok" dot>
              RAMA 3 / 5
            </Badge>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[3px] bg-[var(--bg-elevated)] border border-[var(--border-strong)] font-mono-tech text-xs font-bold text-[#8CE043]">
              <GitBranch className="w-3.5 h-3.5" />
              feat/modulo-inventario
            </span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            Módulo Inventario — Actor: Encargado de Almacén
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
            Catálogo CRUD de productos, consulta de stock en vivo, kardex de entradas/salidas con anulación, categorías y alertas automáticas de stock mínimo.
          </p>
        </div>
        <Badge tone="ok" dot>
          4 VISTAS EN SRC/FEATURES/INVENTARIO/
        </Badge>
      </div>

      {/* Flujo del Diagrama de Actividades — Módulo Inventario */}
      <div className="stagger-item stagger-2 grid grid-cols-2 sm:grid-cols-5 gap-2">
        {[
          { step: '01', text: 'Gestionar Catálogo y Categorías' },
          { step: '02', text: 'Consultar Stock Disponible' },
          { step: '03', text: 'Registrar Entrada o Salida' },
          { step: '04', text: 'Actualizar stock_actual' },
          { step: '05', text: '¿≤ Mínimo? Generar Alerta' },
        ].map((item, idx) => (
          <div
            key={item.step}
            className="p-2.5 rounded-[4px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center gap-2"
          >
            <span
              className="w-5 h-5 rounded-[3px] font-mono-tech text-[10px] font-bold flex items-center justify-center shrink-0"
              style={{
                backgroundColor: idx === 4 ? 'var(--accent-soft)' : 'var(--status-ok-soft)',
                color: idx === 4 ? 'var(--accent)' : 'var(--status-ok)',
              }}
            >
              {item.step}
            </span>
            <span className="text-[11px] font-medium text-[var(--text-primary)] leading-tight">
              {item.text}
            </span>
          </div>
        ))}
      </div>

      {/* Contenido en vivo de SQLite */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1 items-start">
        {/* Catálogo con barras animadas */}
        <Card
          index="PRODUCTOSVIEW.TSX · STOCK EN VIVO"
          dotColor="#8CE043"
          title="Catálogo de Repuestos y Niveles Mínimos"
          headerRight={
            <Badge tone="neutral">{productos.length || 16} PRODUCTOS</Badge>
          }
          className="stagger-item stagger-3 lg:col-span-7"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {displayProducts.map((p) => {
              const isLow = p.stock_actual <= p.nivel_minimo;
              const pct = getStockPercentage(p.stock_actual, p.nivel_minimo);
              return (
                <div
                  key={p.id_producto}
                  className="p-3 rounded-[4px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]">
                        <Package className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
                        <span className="truncate">{p.nombre}</span>
                      </div>
                      <div className="text-[10px] text-[var(--text-muted)]">
                        {p.categoria_nombre}
                      </div>
                    </div>
                    <Badge tone={isLow ? 'danger' : 'ok'} dot>
                      {isLow ? 'BAJO' : 'OK'}
                    </Badge>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between font-mono-tech text-[11px]">
                      <span className="font-bold text-[var(--text-primary)]">
                        {p.stock_actual} / mín {p.nivel_minimo}
                      </span>
                      <span className="text-[var(--accent)] font-bold">
                        {formatCurrency(p.precio_unitario)}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-[var(--bg-muted)] overflow-hidden">
                      <div
                        className="h-full rounded-full animate-bar-grow"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: isLow ? 'var(--accent)' : 'var(--status-ok)',
                        }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Kardex + Alertas */}
        <div className="stagger-item stagger-4 lg:col-span-5 space-y-3">
          <Card
            index="MOVIMIENTOSVIEW.TSX · KARDEX"
            dotColor="#F2491E"
            title="Entradas, Salidas y Anulación"
            headerRight={<Badge tone="neutral">{movimientos.length || 18} REG.</Badge>}
          >
            <div className="space-y-2">
              {displayMovs.map((m) => (
                <div
                  key={m.id_movimiento}
                  className="p-2.5 rounded-[4px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex items-center justify-between gap-2 text-xs"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={cn(
                        'w-6 h-6 rounded-[3px] flex items-center justify-center shrink-0',
                        m.tipo_movimiento === 'ENTRADA'
                          ? 'bg-[var(--status-ok-soft)] text-[var(--status-ok)]'
                          : 'bg-[var(--accent-soft)] text-[var(--accent)]'
                      )}
                    >
                      {m.tipo_movimiento === 'ENTRADA' ? (
                        <ArrowDownLeft className="w-3.5 h-3.5" />
                      ) : (
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <div className="font-medium text-[var(--text-primary)] truncate">
                        {m.producto_nombre}
                      </div>
                      <div className="text-[10px] text-[var(--text-muted)]">
                        {formatDateTime(m.fecha)}
                      </div>
                    </div>
                  </div>
                  <Badge tone={m.tipo_movimiento === 'ENTRADA' ? 'ok' : 'accent'}>
                    {m.tipo_movimiento === 'ENTRADA' ? `+${m.cantidad}` : `-${m.cantidad}`}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>

          <Card
            index="ALERTASSTOCKVIEW.TSX & CATEGORIASVIEW.TSX"
            dotColor="#F2491E"
            title={`Alertas Activas (${pendingAlerts.length}) y 6 Categorías`}
            headerRight={<FolderTree className="w-4 h-4 text-[var(--accent)]" />}
          >
            <div className="space-y-1.5">
              {pendingAlerts.slice(0, 3).map((a) => (
                <div
                  key={a.id_alerta}
                  className="px-3 py-2 rounded-[4px] bg-[var(--accent-soft)] border border-[var(--accent-border)] flex items-center justify-between gap-2 text-xs"
                >
                  <span className="flex items-center gap-1.5 font-medium text-[var(--text-primary)] truncate">
                    <AlertTriangle className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
                    <span className="truncate">{a.producto_nombre}</span>
                  </span>
                  <span className="font-mono-tech text-[11px] font-bold text-[var(--accent)] shrink-0">
                    {a.stock_actual}/{a.nivel_minimo}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
