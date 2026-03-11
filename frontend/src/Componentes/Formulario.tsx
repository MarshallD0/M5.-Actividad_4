import { useState } from "react";

type FormularioProps = {
  onAgregar: (nuevo: { nombre: string; grupo: string }) => void;
  onEliminar?: (id: number) => void;
};

export default function Formulario({ onAgregar }: FormularioProps) {
  const [nombre, setNombre] = useState("");
  const [grupo, setGrupo] = useState("");

  const enviar = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!nombre.trim() || !grupo.trim()) {
      return;
    }

    onAgregar({ nombre: nombre.trim(), grupo: grupo.trim() });
    setNombre("");
    setGrupo("");
  };

  return (
    <form onSubmit={enviar} style={{ display: "grid", gap: "0.75rem", marginTop: "1rem" }}>
      <input
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        placeholder="Nombre"
        style={{ padding: "0.6rem", borderRadius: "8px", border: "1px solid #ccc" }}
      />
      <input
        value={grupo}
        onChange={(e) => setGrupo(e.target.value)}
        placeholder="Grupo"
        style={{ padding: "0.6rem", borderRadius: "8px", border: "1px solid #ccc" }}
        />
      <button
        type="submit"
        style={{ padding: "0.6rem", borderRadius: "8px", border: "none", background: "#111", color: "#fff" }}
       >
        Agregar
      </button>
    </form>
  );
}
