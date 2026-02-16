import { useSelector } from "react-redux";
import type { RootState } from "../store/store";

function PanelEstado() {
  const guias = useSelector((state: RootState) => state.guides.guias);

  const estadisticas = {
    total: guias.length,
    pendientes: guias.filter((g) => g.estado === "Pendiente").length,
    enTransito: guias.filter((g) => g.estado === "En Transito").length,
    entregadas: guias.filter((g) => g.estado === "Entregado").length,
  };

  return (
    <section id="panel-estado">
      <table>
        <caption>Panel de Estado General</caption>
        <thead>
          <tr>
            <th>Total de guías activas</th>
            <th>Guías pendientes</th>
            <th>Guías en tránsito</th>
            <th>Guías entregadas</th>
          </tr>
        </thead>
        <tbody>
          <tr id="totales-estado">
            <td>{estadisticas.total}</td>
            <td>{estadisticas.pendientes}</td>
            <td>{estadisticas.enTransito}</td>
            <td>{estadisticas.entregadas}</td>
          </tr>
        </tbody>
      </table>
    </section>
  );
}

export default PanelEstado;
