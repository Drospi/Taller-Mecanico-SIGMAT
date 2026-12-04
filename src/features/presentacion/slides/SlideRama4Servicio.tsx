import { Car, GitBranch, Wrench } from 'lucide-react';
import type { OrdenTrabajo } from '../../../types/models';
import { formatCurrency } from '../../../utils/formatters';
import { Badge, Card } from '../../../components/ui';
import { BceFlowSimulator } from '../components/BceFlowSimulator';

interface SlideRama4ServicioProps {
  ordenes: OrdenTrabajo[];
}

const FALLBACK_ORDERS: OrdenTrabajo[] = [
  {
    id_orden: 6,
    fecha_ingreso: '2026-11-23 08:10:00',
    fecha_cierre: null,
    diagnostico: 'Dificultad de arranque en frío y testigo de batería encendido.',
    estado: 'ABIERTA',
    id_mecanico: 2,
    id_vehiculo: 6,
    mecanico_nombre: 'Diego Rojas',
    vehiculo_placa: '4418-CBB',
    vehiculo_marca: 'Chevrolet',
    vehiculo_modelo: 'Tracker Turbo',
    vehiculo_anio: 2021,
    propietario_nombre: 'Marcelo Morales',
    total_repuestos: 0,
  },
  {
    id_orden: 4,
    fecha_ingreso: '2026-11-21 14:20:00',
    fecha_cierre: null,
    diagnostico: 'Golpeteo en tren delantero derecho. Rótula inferior vencida y amortiguador con fuga.',
    estado: 'EN_PROCESO',
    id_mecanico: 2,
    id_vehiculo: 4,
    mecanico_nombre: 'Diego Rojas',
    vehiculo_placa: '2984-LPZ',
    vehiculo_marca: 'Suzuki',
    vehiculo_modelo: 'Grand Vitara',
    vehiculo_anio: 2019,
    propietario_nombre: 'Paola Gutiérrez',
    total_repuestos: 215,
  },
  {
    id_orden: 1,
    fecha_ingreso: '2026-11-18 08:30:00',
    fecha_cierre: '2026-11-18 16:45:00',
    diagnostico: 'Mantenimiento preventivo 40.000 km: aceite sintético, filtros y frenos.',
    estado: 'CERRADA',
    id_mecanico: 2,
    id_vehiculo: 1,
    mecanico_nombre: 'Diego Rojas',
    vehiculo_placa: '4821-LPX',
    vehiculo_marca: 'Toyota',
    vehiculo_modelo: 'Hilux 2.8 SRV',
    vehiculo_anio: 2021,
    propietario_nombre: 'Roberto Alarcón',
    total_repuestos: 115.2,
  },
];

export function SlideRama4Servicio({ ordenes }: SlideRama4ServicioProps) {
  const displayOrders = (ordenes.length > 0 ? ordenes : FALLBACK_ORDERS).slice(0, 3);

  return (
    <div className="h-full flex flex-col justify-between gap-4">
      {/* Cabecera de Rama 4 */}
      <div className="stagger-item stagger-1 flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <Badge tone="warn" dot>
              RAMA 4 / 5
            </Badge>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[3px] bg-[var(--bg-elevated)] border border-[var(--border-strong)] font-mono-tech text-xs font-bold text-[#F59E0B]">
              <GitBranch className="w-3.5 h-3.5" />
              feat/modulo-servicio-tecnico
            </span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            Módulo Servicio Técnico — Actor: Mecánico
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
            Apertura y cierre de órdenes de trabajo, registro de diagnósticos, flujo transaccional BCE de asignación de repuestos e historial por vehículo.
          </p>
        </div>
        <Badge tone="accent" dot>
          3 VISTAS EN SRC/FEATURES/SERVICIO/
        </Badge>
      </div>

      {/* Simulador Animado BCE (AsignarRepuestoView) */}
      <div className="stagger-item stagger-2">
        <BceFlowSimulator />
      </div>

      {/* Tira de Órdenes Reales de SQLite */}
      <div className="stagger-item stagger-3 grid grid-cols-1 md:grid-cols-3 gap-3">
        {displayOrders.map((ord) => (
          <Card
            key={ord.id_orden}
            index={`OT-#${ord.id_orden} · ${ord.vehiculo_placa}`}
            dotColor={
              ord.estado === 'CERRADA'
                ? '#8CE043'
                : ord.estado === 'EN_PROCESO'
                  ? '#F2491E'
                  : '#3B82F6'
            }
            headerRight={
              <Badge
                tone={
                  ord.estado === 'CERRADA'
                    ? 'ok'
                    : ord.estado === 'EN_PROCESO'
                      ? 'accent'
                      : 'info'
                }
                dot
              >
                {ord.estado.replace('_', ' ')}
              </Badge>
            }
          >
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
                <Car className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
                <span className="truncate">
                  {ord.vehiculo_marca} {ord.vehiculo_modelo} ({ord.vehiculo_anio})
                </span>
              </div>
              <p className="text-[11px] text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                {ord.diagnostico}
              </p>
              <div className="flex items-center justify-between pt-2 border-t border-[var(--border-subtle)] font-mono-tech">
                <span className="text-[10px] text-[var(--text-muted)] flex items-center gap-1">
                  <Wrench className="w-3 h-3 text-[var(--accent)]" />
                  {ord.mecanico_nombre}
                </span>
                <span className="font-bold text-[var(--accent)]">
                  {formatCurrency(ord.total_repuestos)}
                </span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
