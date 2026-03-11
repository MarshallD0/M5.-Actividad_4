type TituloProps = {
  texto: string;
};

export default function Titulo({ texto }: TituloProps) {
  return (
    <h1
      style={{
        margin: 0,
        fontSize: "2rem",
        fontWeight: 700,
        textAlign: "center",
      }}
    >
      {texto}
    </h1>
  );
}