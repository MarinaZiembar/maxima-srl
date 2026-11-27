/** Divide un texto plano en párrafos (línea en blanco = nuevo párrafo). Nunca se interpreta HTML. */
export const parrafos = (t: string) =>
  t
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

/** Una línea = un ítem de lista. */
export const lineas = (t: string) =>
  t
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

export const fechaLarga = (iso: string) => {
  const [a, m, d] = iso.split("-").map(Number);
  if (!a || !m || !d) return iso;
  return new Date(a, m - 1, d).toLocaleDateString("es-AR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

export const resumen = (t: string, max = 160) => {
  const limpio = t.replace(/\s+/g, " ").trim();
  return limpio.length > max ? `${limpio.slice(0, max).replace(/\s+\S*$/, "")}…` : limpio;
};
