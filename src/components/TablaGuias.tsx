import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateGuideStatus } from "../store/guidesSlice";
import type { RootState } from "../store/store";
import type { Guia } from "../types";
import Modal from "./Modal";

function TablaGuias() {
  const dispatch = useDispatch();
  const guias = useSelector((state: RootState) => state.guides.guias);

  const [modalAbierto, setModalAbierto] = useState(false);
  const [guiaSeleccionada, setGuiaSeleccionada] = useState<Guia | null>(null);
  const [indiceSeleccionado, setIndiceSeleccionado] = useState<number | null>(
    null,
  );
  const [tipoModal, setTipoModal] = useState<"editar" | "historial">("editar");

  const abrirModalEditar = (guia: Guia, index: number) => {
    setGuiaSeleccionada(guia);
    setIndiceSeleccionado(index);
    setTipoModal("editar");
    setModalAbierto(true);
  };

  const abrirModalHistorial = (guia: Guia, index: number) => {
    setGuiaSeleccionada(guia);
    setIndiceSeleccionado(index);
    setTipoModal("historial");
    setModalAbierto(true);
  };

  const cerrarModal = () => {
    setModalAbierto(false);
    setGuiaSeleccionada(null);
    setIndiceSeleccionado(null);
  };

  const handleGuardarCambios = (nuevoEstado: string) => {
    if (indiceSeleccionado !== null) {
      dispatch(
        updateGuideStatus({
          index: indiceSeleccionado,
          nuevoEstado: nuevoEstado as Guia["estado"],
        }),
      );
      cerrarModal();
    }
  };

  return (
    <>
      <section id="estado-general">
        <table>
          <caption>Guías Registradas</caption>
          <thead>
            <tr>
              <th>Destinatario</th>
              <th>Estado</th>
              <th>Número</th>
              <th>Origen</th>
              <th>Destino</th>
              <th>Fecha registro</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {guias.length === 0 ? (
              <tr>
                <td className="no-data" colSpan={7}>
                  No hay guías registradas.
                </td>
              </tr>
            ) : (
              guias.map((guia, index) => (
                <tr key={index}>
                  <td>{guia.destinatario}</td>
                  <td>{guia.estado}</td>
                  <td>{guia.numero}</td>
                  <td>{guia.origen}</td>
                  <td>{guia.destino}</td>
                  <td>{guia.fecha}</td>
                  <td>
                    <img
                      src="/img/refresh.png"
                      alt="Actualizar datos"
                      className="acciones refresh-btn"
                      title="Da clic para actualizar el estado"
                      style={{ cursor: "pointer", marginRight: "10px" }}
                      onClick={() => abrirModalEditar(guia, index)}
                    />
                    <img
                      src="/img/history.png"
                      alt="Historial"
                      className="acciones history-btn"
                      title="Da clic para ver el historial del estado"
                      style={{ cursor: "pointer" }}
                      onClick={() => abrirModalHistorial(guia, index)}
                    />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>

      <Modal
        isOpen={modalAbierto}
        onClose={cerrarModal}
        guia={guiaSeleccionada}
        tipo={tipoModal}
        onGuardarCambios={handleGuardarCambios}
      />
    </>
  );
}

export default TablaGuias;
