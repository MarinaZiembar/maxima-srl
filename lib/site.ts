export const SITE = {
  nombre: "Máxima srl",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://maximasrl.com.ar",
  titulo: "Máxima srl | Máquinas industriales especiales",
  descripcion:
    "Diseño y construcción de máquinas industriales especiales. Empresa familiar desde 1992 con 30 años de experiencia en mantenimiento y automatización de industrias.",
  direccion: {
    linea1: "Felipe Pastre 2090",
    linea2: "Villa Tesei, Hurlingham",
    linea3: "Pcia. de Buenos Aires, Argentina",
    mapa: "https://www.google.com/maps/search/?api=1&query=Felipe+Pastre+2090,+Villa+Tesei,+Hurlingham,+Buenos+Aires,+Argentina",
    embed:
      "https://www.google.com/maps?q=Felipe+Pastre+2090,+Villa+Tesei,+Hurlingham,+Buenos+Aires,+Argentina&output=embed",
  },
  email: "info@maximasrl.com.ar",
  telefono: { texto: "4459 - 5533", href: "tel:+541144595533" },
  redes: {
    linkedin: "https://www.linkedin.com/company/maximasrl/",
    facebook: "https://www.facebook.com/profile.php?id=100009984099185",
  },
  autora: { nombre: "Mar!na", url: "https://www.linkedin.com/in/marina-ziembar/" },
} as const;

export const NAV = [
  { href: "/", label: "Inicio" },
  { href: "/sobre-nosotros/", label: "Sobre nosotros" },
  { href: "/productos/", label: "Productos" },
  { href: "/desarrollos/", label: "Desarrollos" },
  { href: "/novedades/", label: "Novedades" },
  { href: "/contacto/", label: "Contacto" },
] as const;

export const CLIENTES = [
  ["foscari", "Foscari"],
  ["de-marzio", "Miguel Ángel De Marzio S.A."],
  ["inelpa", "Inelpa Transformadores"],
  ["sullair", "Sullair Argentina"],
  ["rheem", "Rheem"],
  ["chiquetas", "Chiquetas de La Moderna Tahona"],
  ["trafomen", "Trafomen Transformadores"],
  ["miron", "Transformadores Miron"],
  ["tubos-trans-electric", "Tubos Trans Electric"],
  ["ypf", "YPF"],
  ["fohama", "Fohama"],
  ["zagert", "Zagert Guitarras Clásicas"],
  ["los-conce", "Los Conce Transformadores"],
  ["block-hnos", "Electrotécnica Block Hnos"],
  ["alergom", "Alergom"],
  ["dalafer", "Industrias Dalafer"],
  ["econat", "Econat IT Consulting"],
  ["lrm-electronica", "LRM Electrónica"],
  ["interforming", "Interforming"],
  ["inarteco", "Inarteco"],
  ["kern", "Kern Electromecánica"],
  ["barack-mercosul", "Barack Mercosul"],
  ["lozafer", "Lozafer Artículos Gastronómicos"],
  ["fricciones-universales", "Fricciones Universales"],
  ["clinica-dr-nano", "Clínica de Ojos Dr. Nano"],
  ["dpec", "DPEC — Dirección Provincial de Energía de Corrientes"],
  ["lampack", "Lampack"],
  ["howest", "Howest"],
] as const;
