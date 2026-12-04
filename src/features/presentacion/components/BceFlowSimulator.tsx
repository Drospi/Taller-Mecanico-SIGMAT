import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Database,
  Pause,
  Play,
  ShieldAlert,
  Wrench,
} from 'lucide-react';
import { Badge, BaseButton, Card } from '../../../components/ui';
import { cn } from '../../../utils/cn';

type ScenarioMode = 'ok_alert' | 'insufficient';

interface FlowStep {
  id: number;
  code: string;
  layer: 'ACTOR' | 'BOUNDARY' | 'CONTROL' | 'ENTITY' | 'ALERTA' | 'BLOQUEO';
  title: string;
  entity: string;
  detail: string;
  sqlPreview: string;
}

const STEPS_OK_ALERT: FlowStep[] = [
  {
    id: 0,
    code: '01',
    layer: 'BOUNDARY',
    title: 'Interfaz Asignar Repuesto',
    entity: 'Mecánico → OT-#6 (4418-CBB)',
    detail: 'El mecánico selecciona la Orden #6, elige "Filtro de Aire Mann" (Stock: 7, Mín: 6) e ingresa cantidad: 1.',
    sqlPreview: 'POST /api/ordenes/6/repuestos { id_producto: 8, cantidad: 1 }',
  },
  {
    id: 1,
    code: '02',
    layer: 'CONTROL',
    title: 'ControladorAsignacionRepuesto',
    entity: 'BEGIN IMMEDIATE (Transacción SQLite)',
    detail: 'Obtiene detalles de OrdenTrabajo (#6 ABIERTA) y verifica stock_actual (7) >= cantidad solicitada (1) → SÍ.',
    sqlPreview: 'SELECT stock_actual, nivel_minimo FROM productos WHERE id_producto = 8;',
  },
  {
    id: 2,
    code: '03',
    layer: 'ENTITY',
    title: 'Registrar Detalle Orden-Repuesto',
    entity: 'DetalleOrdenRepuesto',
    detail: 'Inserta el ítem en detalle_orden_repuesto con el precio histórico ($16.80) y pasa la orden a EN_PROCESO.',
    sqlPreview: 'INSERT INTO detalle_orden_repuesto (cantidad, precio_unitario, id_orden, id_producto) VALUES (1, 16.80, 6, 8);',
  },
  {
    id: 3,
    code: '04',
    layer: 'ENTITY',
    title: 'Salida «extend» + Actualizar Stock',
    entity: 'MovimientoInventario → Producto',
    detail: 'Registra SALIDA vinculada a OT-#6 y descuenta stock_actual automáticamente de 7 a 6 unidades.',
    sqlPreview: "INSERT INTO movimientos_inventario (..., 'SALIDA', 1, id_orden=6); UPDATE productos SET stock_actual = 6;",
  },
  {
    id: 4,
    code: '05',
    layer: 'CONTROL',
    title: 'ControladorAlertaStock',
    entity: '¿stock_actual (6) <= nivel_minimo (6)?',
    detail: 'Evalúa la regla de negocio «include»: el stock resultante alcanzó el umbral mínimo configurado.',
    sqlPreview: 'ProductoTable.verificarStockMinimo(8) === true  // 6 <= 6',
  },
  {
    id: 5,
    code: '06',
    layer: 'ALERTA',
    title: 'Alerta Generada y Confirmación',
    entity: 'AlertaStock (PENDIENTE) → COMMIT',
    detail: 'Crea alerta PENDIENTE para Almacén, confirma la transacción en SQLite y actualiza Zustand en toda la interfaz.',
    sqlPreview: "INSERT INTO alertas_stock (estado, id_producto) VALUES ('PENDIENTE', 8); COMMIT;",
  },
];

const STEPS_INSUFFICIENT: FlowStep[] = [
  {
    id: 0,
    code: '01',
    layer: 'BOUNDARY',
    title: 'Interfaz Asignar Repuesto',
    entity: 'Mecánico → OT-#6 (4418-CBB)',
    detail: 'El mecánico selecciona "Rótula de Suspensión 555" (Stock: 2) e intenta solicitar cantidad: 8 unidades.',
    sqlPreview: 'POST /api/ordenes/6/repuestos { id_producto: 11, cantidad: 8 }',
  },
  {
    id: 1,
    code: '02',
    layer: 'CONTROL',
    title: 'ControladorAsignacionRepuesto',
    entity: 'Validación de Integridad',
    detail: 'Consulta stock_actual en SQLite: 2 unidades disponibles vs 8 solicitadas.',
    sqlPreview: 'SELECT stock_actual FROM productos WHERE id_producto = 11; -- Resultado: 2',
  },
  {
    id: 2,
    code: '03',
    layer: 'BLOQUEO',
    title: 'Rama NO: Stock Insuficiente',
    entity: 'ROLLBACK Automático · 0 Cambios',
    detail: 'Bloquea el descuento, aborta la transacción y muestra aviso claro al Mecánico sin corromper inventario ni órdenes.',
    sqlPreview: 'ROLLBACK; -- HTTP 400: "Stock insuficiente. Disponible: 2, solicitado: 8"',
  },
];

export function BceFlowSimulator() {
  const [scenario, setScenario] = useState<ScenarioMode>('ok_alert');
  const [activeStep, setActiveStep] = useState(0);
  const [playing, setPlaying] = useState(true);

  const steps = scenario === 'ok_alert' ? STEPS_OK_ALERT : STEPS_INSUFFICIENT;
  const safeStep = activeStep < steps.length ? activeStep : 0;
  const current = steps[safeStep];

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [playing, steps.length]);

  const handleChangeScenario = (next: ScenarioMode) => {
    setScenario(next);
    setActiveStep(0);
  };

  const simulatedStock =
    scenario === 'insufficient' ? 2 : safeStep >= 3 ? 6 : 7;
  const simulatedMin = scenario === 'insufficient' ? 4 : 6;
  const alertFired = scenario === 'ok_alert' && safeStep >= 5;

  return (
    <Card
      index="SIMULADOR EN VIVO · DIAGRAMA DE ROBUSTEZ (BCE) & ACTIVIDADES"
      dotColor={scenario === 'ok_alert' ? '#F2491E' : '#EF4444'}
      title="Flujo Transaccional: Asignar Repuesto a Orden de Trabajo"
      subtitle="Observa en tiempo real cómo SIGMAT ejecuta los diagramas UML de forma atómica en SQLite."
      headerRight={
        <div className="flex flex-wrap items-center gap-2">
          <BaseButton
            size="xs"
            variant={scenario === 'ok_alert' ? 'primary' : 'secondary'}
            onClick={() => handleChangeScenario('ok_alert')}
          >
            Rama SÍ + Alerta
          </BaseButton>
          <BaseButton
            size="xs"
            variant={scenario === 'insufficient' ? 'danger' : 'secondary'}
            onClick={() => handleChangeScenario('insufficient')}
          >
            Rama NO (Insuficiente)
          </BaseButton>
          <BaseButton
            size="xs"
            variant="ghost"
            leftIcon={playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            onClick={() => setPlaying(!playing)}
          >
            {playing ? 'Pausar' : 'Reproducir'}
          </BaseButton>
        </div>
      }
    >
      <div className="space-y-6">
        {/* Línea de pasos animada */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {steps.map((step, idx) => {
            const isCurrent = idx === safeStep;
            const isDone = idx < safeStep;
            const isDanger = step.layer === 'BLOQUEO';
            const isAlert = step.layer === 'ALERTA';

            return (
              <button
                key={`${scenario}-${step.code}`}
                type="button"
                onClick={() => {
                  setActiveStep(idx);
                  setPlaying(false);
                }}
                className={cn(
                  'relative text-left p-4 rounded-[4px] border transition-all duration-300 cursor-pointer',
                  isCurrent
                    ? isDanger
                      ? 'bg-[var(--status-danger-soft)] border-[var(--status-danger)] scale-[1.01] shadow-lg'
                      : 'bg-[var(--accent-soft)] border-[var(--accent)] scale-[1.01] shadow-lg'
                    : isDone
                      ? 'bg-[var(--bg-elevated)] border-[var(--status-ok)]/40'
                      : 'bg-[var(--bg-elevated)]/40 border-[var(--border-subtle)] opacity-75 hover:opacity-100'
                )}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        'w-6 h-6 rounded-[3px] font-mono-tech text-[11px] font-bold flex items-center justify-center',
                        isCurrent
                          ? isDanger
                            ? 'bg-[var(--status-danger)] text-white'
                            : 'bg-[var(--accent)] text-white'
                          : isDone
                            ? 'bg-[var(--status-ok)] text-[#0A0A0C]'
                            : 'bg-[var(--bg-muted)] text-[var(--text-muted)]'
                      )}
                    >
                      {step.code}
                    </span>
                    <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
                      {step.layer}
                    </span>
                  </div>

                  {isDone && <CheckCircle2 className="w-4 h-4 text-[var(--status-ok)]" />}
                  {isCurrent && !isDanger && (
                    <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-ping" />
                  )}
                  {isCurrent && isDanger && (
                    <ShieldAlert className="w-4 h-4 text-[var(--status-danger)]" />
                  )}
                  {isAlert && !isCurrent && (
                    <AlertTriangle className="w-3.5 h-3.5 text-[var(--accent)]" />
                  )}
                </div>

                <div className="text-sm font-semibold text-[var(--text-primary)] leading-snug">
                  {step.title}
                </div>
                <div className="font-mono-tech text-[11px] text-[var(--accent)] mt-1 truncate">
                  {step.entity}
                </div>
              </button>
            );
          })}
        </div>

        {/* Panel inferior de estado vivo + traza SQLite */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          <div className="lg:col-span-8 p-4 rounded-[4px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex flex-col justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-wider text-[var(--accent)]">
                <Wrench className="w-3.5 h-3.5" />
                PASO ACTIVO {current.code} / {String(steps.length).padStart(2, '0')} — {current.title}
              </div>
              <p className="text-sm text-[var(--text-primary)] mt-2 leading-relaxed">
                {current.detail}
              </p>
            </div>

            <div className="p-3 rounded-[4px] bg-[#0A0A0C] border border-[#262930] font-mono-tech text-xs text-[#8CE043] overflow-x-auto flex items-center gap-2">
              <Database className="w-3.5 h-3.5 text-[#F2491E] shrink-0" />
              <code className="whitespace-nowrap">{current.sqlPreview}</code>
            </div>
          </div>

          <div className="lg:col-span-4 p-4 rounded-[4px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
                TELEMETRÍA EN VIVO
              </span>
              <Badge
                tone={
                  scenario === 'insufficient' && safeStep === 2
                    ? 'danger'
                    : alertFired
                      ? 'accent'
                      : 'ok'
                }
                dot
              >
                {scenario === 'insufficient' && safeStep === 2
                  ? 'RECHAZADO'
                  : alertFired
                    ? 'ALERTA ACTIVA'
                    : 'VALIDANDO'}
              </Badge>
            </div>

            <div className="space-y-2 font-mono-tech text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[var(--text-muted)]">Stock Producto</span>
                <span className="text-lg font-bold text-[var(--text-primary)]">
                  {simulatedStock} <span className="text-xs font-normal text-[var(--text-muted)]">/ mín {simulatedMin}</span>
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-[var(--bg-muted)] overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.min(100, Math.round((simulatedStock / 10) * 100))}%`,
                    backgroundColor:
                      simulatedStock <= simulatedMin ? 'var(--accent)' : 'var(--status-ok)',
                  }}
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] font-mono-tech text-[var(--text-secondary)] pt-2 border-t border-[var(--border-subtle)]">
              <span>Estado BD</span>
              <span className="inline-flex items-center gap-1 text-[var(--text-primary)]">
                Atomicity OK <ArrowRight className="w-3 h-3 text-[var(--accent)]" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
