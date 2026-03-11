import type { ReactNode } from "react";

type PanelProps = {
  children: ReactNode;
};

export default function Panel({ children }: PanelProps) {
  return (
    <section
      style={{
        maxWidth: "700px",
        margin: "2rem auto",
        padding: "1.5rem",
        borderRadius: "12px",
        backgroundColor: "#ff2d2d",
      }}
    >
      {children}
    </section>
  );
}