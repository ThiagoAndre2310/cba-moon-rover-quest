import { createFileRoute, Link, redirect, useRouter } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { withBaseUrl } from "../lib/base-url";
import { getCurrentAdmin } from "../lib/auth-functions";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/admin/login")({
  beforeLoad: async () => {
    if (await getCurrentAdmin()) throw redirect({ to: "/admin" });
  },
  head: () => ({
    meta: [
      { title: "Acceso administrativo | CBA NASA HERC" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminLoginPage,
});

function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setIsSubmitting(true);
    try {
      const response = await fetch(withBaseUrl("/api/auth/login"), {
        method: "POST",
        headers: { "content-type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ email, password }),
      });
      const result = (await response.json()) as { error?: { message?: string } };
      if (!response.ok) {
        setMessage(result.error?.message ?? "No fue posible iniciar sesión.");
        return;
      }
      setPassword("");
      await router.navigate({ to: "/admin" });
    } catch {
      setMessage("No se pudo conectar con el servidor. Intenta nuevamente.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="bg-gradient-sky px-5 py-20 sm:py-28">
      <Reveal>
        <div className="mx-auto max-w-md rounded-tl-[2rem] rounded-br-[2rem] border border-navy/12 bg-white p-7 shadow-float sm:p-10">
          <p className="eyebrow text-azure">Acceso restringido</p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-navy">
            Panel administrativo
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-navy/70">
            Ingresa con una cuenta autorizada de CBA NASA HERC.
          </p>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="admin-email" className="mb-2 block text-sm font-medium text-navy">
                Correo electrónico
              </label>
              <input
                id="admin-email"
                type="email"
                name="email"
                autoComplete="username"
                required
                maxLength={254}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full rounded-xl border border-navy/20 bg-background px-4 py-3 text-sm text-navy outline-none transition focus:border-azure focus:ring-2 focus:ring-azure/20"
              />
            </div>
            <div>
              <label htmlFor="admin-password" className="mb-2 block text-sm font-medium text-navy">
                Contraseña
              </label>
              <input
                id="admin-password"
                type="password"
                name="password"
                autoComplete="current-password"
                required
                maxLength={128}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full rounded-xl border border-navy/20 bg-background px-4 py-3 text-sm text-navy outline-none transition focus:border-azure focus:ring-2 focus:ring-azure/20"
              />
            </div>
            {message ? (
              <p
                className="rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive"
                role="alert"
              >
                {message}
              </p>
            ) : null}
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-navy px-6 text-sm font-medium text-white transition hover:bg-deep focus-visible:outline-2 focus-visible:outline-azure focus-visible:outline-offset-4 disabled:cursor-wait disabled:opacity-60"
            >
              {isSubmitting ? "Verificando…" : "Iniciar sesión"}
            </button>
          </form>
          <Link to="/" className="link-sweep mt-7 inline-block text-sm text-navy/70">
            Volver al sitio
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
