export interface Task {
  id?: string;      // El ID es opcional porque Firebase lo genera solo
  titulo: string;
  descripcion: string;
}