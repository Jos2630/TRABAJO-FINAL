export interface Proyecto {
  id: number;
  nombre: string;
  descripcion: string | null;
  usuarioId: number;
  creadoEn: string;
  usuario?: { id: number; nombre: string };
}

export interface ProyectoCreate {
  nombre: string;
  descripcion?: string;
  usuarioId: number;
}