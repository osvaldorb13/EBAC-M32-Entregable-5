import { useState, type FormEvent } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addGuide } from "../store/guidesSlice";
import type { RootState } from "../store/store";
import type { Guia } from "../types";

function RegistroGuias() {
  const dispatch = useDispatch();
  const guias = useSelector((state: RootState) => state.guides.guias);

  const [destinatario, setDestinatario] = useState("");
  const [numero, setNumero] = useState("");
  const [origen, setOrigen] = useState("");
  const [destino, setDestino] = useState("");
  const [error, setError] = useState(false);

  const validarNumeroGuia = (valor: string): boolean => {
    if (valor.trim() === "") {
      setError(false);
      return true;
    }

    const existe = guias.some((guia) => guia.numero === valor);
    setError(existe);
    return !existe;
  };

  const handleNumeroChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const valor = e.target.value;
    setNumero(valor);
    validarNumeroGuia(valor);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!validarNumeroGuia(numero)) {
      return;
    }

    const hoy = new Date().toISOString().split("T")[0];
    const fechaHora = new Date().toLocaleString();

    const nuevaGuia: Guia = {
      destinatario,
      estado: "Pendiente",
      numero,
      origen,
      destino,
      fecha: hoy,
      historialEstado: [{ estado: "Pendiente", fechaHora }],
    };

    dispatch(addGuide(nuevaGuia));

    // Limpiar formulario
    setDestinatario("");
    setNumero("");
    setOrigen("");
    setDestino("");
    setError(false);
  };

  const hoy = new Date().toISOString().split("T")[0];

  return (
    <section id="registro">
      <h2>Registro de Guías</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Destinatario"
          value={destinatario}
          onChange={(e) => setDestinatario(e.target.value)}
          required
        />

        <input type="text" value="Pendiente" disabled />

        <input
          type="number"
          placeholder="Número de guía"
          value={numero}
          onChange={handleNumeroChange}
          style={{ borderColor: error ? "red" : "" }}
          required
        />
        {error && (
          <span className="error" style={{ display: "inline" }}>
            Número de guía registrado, coloca otro número
          </span>
        )}

        <input
          type="text"
          placeholder="Origen"
          value={origen}
          onChange={(e) => setOrigen(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Destino"
          value={destino}
          onChange={(e) => setDestino(e.target.value)}
          required
        />

        <input type="date" value={hoy} disabled />

        <button type="submit">Registrar</button>
      </form>
    </section>
  );
}

export default RegistroGuias;
