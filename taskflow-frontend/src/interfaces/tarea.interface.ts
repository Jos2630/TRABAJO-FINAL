export type EstadoTarea = 'PENDIENTE' | 'EN_PROGRESO' | 'COMPLETADA';

export interface Tarea {
  id: number;
  titulo: string;
  descripcion: string | null;
  estado: EstadoTarea;
  proyectoId: number;
  usuarioId: number | null;
  creadoEn: string;
  proyecto?: { id: number; nombre: string };
  usuario?: { id: number; nombre: string };
}

export interface TareaCreate {
  titulo: string;
  descripcion?: string;
  proyectoId: number;
  usuarioId?: number | null;
  estado?: EstadoTarea;
}