import { Boton, Contenedor } from "@/components/Bloques";

export default function NoEncontrada() {
  return (
    <Contenedor className="py-28">
      <p className="etiqueta"><span className="text-naranja">/ 404</span></p>
      <h1 className="titular mt-6 text-[clamp(2.6rem,7vw,6rem)]">Página no encontrada</h1>
      <Boton href="/" className="mt-10">Volver al inicio</Boton>
    </Contenedor>
  );
}
