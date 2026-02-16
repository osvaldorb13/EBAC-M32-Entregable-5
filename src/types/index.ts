export interface HistorialEstado {
  estado: string;
  fechaHora: string;
}

export interface Guia {
  destinatario: string;
  estado: "Pendiente" | "En Transito" | "Entregado";
  numero: string;
  origen: string;
  destino: string;
  fecha: string;
  historialEstado: HistorialEstado[];
}

export interface EstadisticasPanel {
  total: number;
  pendientes: number;
  enTransito: number;
  entregadas: number;
}
