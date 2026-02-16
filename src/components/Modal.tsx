import { useState, useEffect } from "react";
import type { Guia } from "../types";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  guia: Guia | null;
  tipo: "editar" | "historial";
  onGuardarCambios?: (nuevoEstado: string) => void;
}

function Modal({ isOpen, onClose, guia, tipo, onGuardarCambios }: ModalProps) {
  const [estadoSeleccionado, setEstadoSeleccionado] = useState<string>("");

  // Actualizar el estado cuando cambia la guía
  useEffect(() => {
    if (guia) {
      setEstadoSeleccionado(guia.estado);
    }
  }, [guia]);

  if (!isOpen || !guia) return null;

  const handleGuardar = () => {
    if (onGuardarCambios) {
      onGuardarCambios(estadoSeleccionado);
    }
  };

  return (
    <div className="modal" style={{ display: "block" }}>
      <div className="modal-content">
        <span className="modal-close" onClick={onClose}>
          &times;
        </span>

        {tipo === "editar" ? (
          <>
            <h2>Detalles de la Guía</h2>
            <div id="modal-body">
              <p>
                <strong>Destinatario:</strong> {guia.destinatario}
              </p>
              <p>
                <strong>Estado:</strong>{" "}
                <select
                  id="estado-select"
                  className="select-modal"
                  value={estadoSeleccionado}
                  onChange={(e) => setEstadoSeleccionado(e.target.value)}
                >
                  <option value="Pendiente">Pendiente</option>
                  <option value="En Transito">En Transito</option>
                  <option value="Entregado">Entregado</option>
                </select>
              </p>
              <p>
                <strong>Número:</strong> {guia.numero}
              </p>
              <p>
                <strong>Origen:</strong> {guia.origen}
              </p>
              <p>
                <strong>Destino:</strong> {guia.destino}
              </p>
              <p>
                <strong>Fecha de registro:</strong> {guia.fecha}
              </p>
              <button className="botones-modal" onClick={handleGuardar}>
                Guardar Cambios
              </button>
            </div>
          </>
        ) : (
          <>
            <h2>Detalles de la Guía</h2>
            <h3>Historial de Estado</h3>
            {guia.historialEstado && guia.historialEstado.length > 0 ? (
              <ul>
                {guia.historialEstado.map((item, index) => (
                  <li key={index}>
                    <strong>{item.estado}</strong> - {item.fechaHora}
                  </li>
                ))}
              </ul>
            ) : (
              <p>No hay historial de cambios.</p>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default Modal;
