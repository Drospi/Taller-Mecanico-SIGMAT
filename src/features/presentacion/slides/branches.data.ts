export interface BranchSlideMeta {
  number: string;
  branch: string;
  label: string;
  color: string;
  shortDesc: string;
}

export const GITHUB_BRANCHES: BranchSlideMeta[] = [
  {
    number: '01',
    branch: 'feat/api-sqlite-db',
    label: 'SQLite & API REST',
    color: '#F2491E',
    shortDesc: '10 tablas UML, seed real, controladores BCE y API Vite',
  },
  {
    number: '02',
    branch: 'feat/core-zustand-ui',
    label: 'Zustand & UI Kit',
    color: '#A855F7',
    shortDesc: 'Config, utils PDF/Excel, 7 stores, temas y 17 botones',
  },
  {
    number: '03',
    branch: 'feat/modulo-inventario',
    label: 'Módulo Inventario',
    color: '#8CE043',
    shortDesc: 'Catálogo, kardex entradas/salidas, categorías y alertas',
  },
  {
    number: '04',
    branch: 'feat/modulo-servicio-tecnico',
    label: 'Servicio Técnico',
    color: '#F59E0B',
    shortDesc: 'Órdenes, diagnóstico, asignación BCE e historial vehicular',
  },
  {
    number: '05',
    branch: 'feat/modulo-admin-auth',
    label: 'Admin, Auth & Main',
    color: '#3B82F6',
    shortDesc: 'Login 3 actores, dashboard, usuarios, reportes y main',
  },
];
