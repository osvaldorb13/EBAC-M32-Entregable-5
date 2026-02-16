import { useState, type FormEvent } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../store/store";

function BuscarGuias() {
  const guias = useSelector((state: RootState) => state.guides.guias);
  const [numeroBusqueda, setNumeroBusqueda] = useState("");
  const [resultado, setResultado] = useState<React.ReactNode>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!numeroBusqueda.trim()) {
      setResultado(
        <p style={{ color: "red" }}>
          Por favor, ingresa un número de guía para buscar.
        </p>,
      );
      return;
    }

    const guiaEncontrada = guias.find(
      (guia) => guia.numero === numeroBusqueda.trim(),
    );

    if (!guiaEncontrada) {
      setResultado(
        <p style={{ color: "red" }}>
          No se encontró ninguna guía con el número {numeroBusqueda}.
        </p>,
      );
      return;
    }

    let ultimaActualizacion = "No disponible";
    if (
      guiaEncontrada.historialEstado &&
      guiaEncontrada.historialEstado.length > 0
    ) {
      const ultimo =
        guiaEncontrada.historialEstado[
          guiaEncontrada.historialEstado.length - 1
        ];
      ultimaActualizacion = `${ultimo.estado} - ${ultimo.fechaHora}`;
    }

    setResultado(
      <div>
        <h3>Datos de la Guía Número {guiaEncontrada.numero}</h3>
        <p>
          <strong>Destinatario:</strong> {guiaEncontrada.destinatario}
        </p>
        <p>
          <strong>Estado actual:</strong> {guiaEncontrada.estado}
        </p>
        <p>
          <strong>Última actualización:</strong> {ultimaActualizacion}
        </p>
        <p>
          <strong>Origen:</strong> {guiaEncontrada.origen}
        </p>
        <p>
          <strong>Destino:</strong> {guiaEncontrada.destino}
        </p>
        <p>
          <strong>Fecha de registro:</strong> {guiaEncontrada.fecha}
        </p>
      </div>,
    );
  };

  return (
    <section id="buscar-guias" className="buscar-guias-section">
      <h2>Buscar Guías</h2>
      <form id="form-buscar-guia" onSubmit={handleSubmit}>
        <input
          type="number"
          placeholder="Ingrese un número de guía"
          value={numeroBusqueda}
          onChange={(e) => setNumeroBusqueda(e.target.value)}
        />
        <button type="submit">Buscar</button>
      </form>
      <div id="resultado-busqueda" style={{ marginTop: "10px" }}>
        {resultado}
      </div>
    </section>
  );
}

export default BuscarGuias;
