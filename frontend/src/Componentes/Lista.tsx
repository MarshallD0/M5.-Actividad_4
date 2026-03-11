type Alumno = {
  id: number;
  nombre: string;
  grupo: string;
};

type ListaProps = {
  items: Alumno[];
};




export default function Lista({ items }: ListaProps) {

  return (
    <ul style={{ marginTop: "1rem", paddingLeft: "1.2rem" }}>
      {items.map((item) => (
        <li key={item.id}>
          {item.nombre} - Grupo {item.grupo}
        </li>
      ))}
    </ul>
  );
}
