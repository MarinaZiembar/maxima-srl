"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { FlechaDer } from "./Iconos";

const API = process.env.NEXT_PUBLIC_API_BASE ?? "/api";
const TURNSTILE = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

type Estado = "listo" | "enviando" | "ok" | "error";

declare global {
  interface Window {
    turnstile?: { render: (el: HTMLElement, o: Record<string, unknown>) => string; reset: (id?: string) => void };
  }
}

const campo =
  "mt-2 block w-full border-0 border-b border-tinta/25 bg-transparent px-0 py-3 text-base text-tinta transition-colors placeholder:text-humo focus:border-naranja focus:outline-none focus:ring-0";

export function FormularioContacto({ className = "" }: { className?: string }) {
  const params = useSearchParams();
  const producto = params.get("producto")?.slice(0, 120) ?? "";
  const [estado, setEstado] = useState<Estado>("listo");
  const [mensajeError, setMensajeError] = useState("");
  const token = useRef<string>("");
  const captcha = useRef<HTMLDivElement>(null);
  const captchaId = useRef<string | undefined>(undefined);

  // Token firmado por el servidor: prueba que el formulario se abrió (y cuándo).
  useEffect(() => {
    fetch(`${API}/form-token.php`, { credentials: "same-origin" })
      .then((r) => r.json())
      .then((j: { token?: string }) => (token.current = j.token ?? ""))
      .catch(() => {});
  }, []);

  // Cloudflare Turnstile (opcional y gratuito)
  useEffect(() => {
    if (!TURNSTILE || !captcha.current) return;
    const montar = () => {
      if (window.turnstile && captcha.current && !captchaId.current) {
        captchaId.current = window.turnstile.render(captcha.current, { sitekey: TURNSTILE, language: "es", theme: "light" });
      }
    };
    if (window.turnstile) return montar();
    const s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    s.async = true;
    s.onload = montar;
    document.head.appendChild(s);
  }, []);

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const datos = Object.fromEntries(new FormData(form).entries());
    setEstado("enviando");
    setMensajeError("");
    try {
      const res = await fetch(`${API}/contacto.php`, {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...datos, token: token.current }),
      });
      const j = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !j.ok) throw new Error(j.error || "No pudimos enviar el mensaje.");
      setEstado("ok");
      form.reset();
    } catch (err) {
      setEstado("error");
      setMensajeError(err instanceof Error ? err.message : "No pudimos enviar el mensaje.");
      if (captchaId.current) window.turnstile?.reset(captchaId.current);
    }
  }

  if (estado === "ok") {
    return (
      <div role="status" className={`border-t-2 border-naranja bg-white p-10 ${className}`}>
        <p className="titular text-4xl">¡Gracias!</p>
        <p className="mt-4 text-lg">Recibimos tu mensaje. Te vamos a responder a la brevedad.</p>
        <button type="button" onClick={() => setEstado("listo")} className="mt-8 text-sm font-medium text-tinta underline underline-offset-4">
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={enviar} className={`grid gap-8 sm:grid-cols-2 sm:grid-rows-[auto_auto_1fr] ${className}`}>
      <label className="text-sm font-medium text-tinta">
        Nombre *
        <input name="nombre" required maxLength={100} autoComplete="name" className={campo} />
      </label>
      <label className="text-sm font-medium text-tinta">
        Empresa
        <input name="empresa" maxLength={120} autoComplete="organization" className={campo} />
      </label>
      <label className="text-sm font-medium text-tinta">
        Email *
        <input name="email" type="email" required maxLength={150} autoComplete="email" className={campo} />
      </label>
      <label className="text-sm font-medium text-tinta">
        Teléfono
        <input name="telefono" type="tel" maxLength={40} autoComplete="tel" className={campo} />
      </label>
      <label className="flex flex-col text-sm font-medium text-tinta sm:col-span-2">
        Mensaje *
        <textarea
          name="mensaje"
          required
          minLength={10}
          maxLength={3000}
          rows={6}
          defaultValue={producto ? `Hola, quisiera una cotización de: ${producto}.\n` : ""}
          className={`${campo} min-h-40 flex-1 resize-none`}
        />
      </label>

      {/* Trampa para bots: invisible para personas */}
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label>
          No completar este campo
          <input name="sitio_web" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {TURNSTILE && <div ref={captcha} className="sm:col-span-2" />}

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-humo">* Campos obligatorios. Usamos tus datos solo para responderte.</p>
        <button
          type="submit"
          disabled={estado === "enviando"}
          className="chaflan c-br group inline-flex min-h-12 items-center justify-center gap-3 bg-tinta pl-7 pr-9 text-sm font-bold text-white transition-colors duration-300 hover:bg-naranja disabled:opacity-60"
          style={{ ["--c" as string]: "12px" }}
        >
          {estado === "enviando" ? "Enviando…" : "Enviar mensaje"} <FlechaDer width={16} height={16} className="flecha" />
        </button>
      </div>

      {estado === "error" && (
        <p role="alert" className="border-l-2 border-naranja bg-white px-4 py-3 text-sm text-tinta sm:col-span-2">
          {mensajeError}
        </p>
      )}
    </form>
  );
}
