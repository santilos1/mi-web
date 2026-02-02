export const metadata = {
  title: "Inicio | Mi Web Personal",
};

export default function Home() {
  return (
    <>
      <h1>Inicio</h1>
      <p>
        Esta es una web sencilla hecha con Next.js para aprender lo básico:
        páginas, componentes y despliegue.
      </p>

      <ul>
        <li>Página Home</li>
        <li>Página About</li>
        <li>Layout común</li>
        <li>Componentes reutilizables</li>
      </ul>
    </>
  );
}
