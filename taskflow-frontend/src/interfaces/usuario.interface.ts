export interface Usuario {
  id: number;
  nombre: string;
  email: string;
  creadoEn: string;
}

export interface UsuarioCreate {
  nombre: string;
  email: string;
  password: string;
}