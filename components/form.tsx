"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle, Send } from "lucide-react";
import { cn } from "@/lib/utils";

type Status = "idle" | "sending" | "success" | "error";

const assuntos = ["Vaga ou estágio", "Projeto", "Outro assunto"] as const;

export default function Contato() {
  const [form, setForm] = useState({ name: "", email: "", message: "", subject: assuntos[0] as string });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error ?? "Algo deu errado. Tente de novo.");
        setStatus("error");
        return;
      }
      setStatus("success");
      setForm({ name: "", email: "", message: "", subject: assuntos[0] });
    } catch {
      setErrorMsg("Não consegui enviar. Confira sua internet e tente de novo.");
      setStatus("error");
    }
  }

  const campo =
    "w-full rounded-md border border-input bg-background/60 px-4 py-3 text-[15px] text-foreground " +
    "placeholder:text-muted-foreground/60 outline-none transition-[border-color,box-shadow] duration-200 " +
    "focus:border-ring focus:ring-[3px] focus:ring-ring/25 disabled:cursor-not-allowed disabled:opacity-50";

  const desativado = status === "sending";

  return (
    <div className="rounded-lg bg-card/90 p-6 ring-1 ring-white/[0.05] shadow-[0_30px_70px_-40px_rgb(0_0_0/0.9)] sm:p-9">
      <h2 className="text-display text-3xl text-foreground">Mande uma mensagem</h2>
      <p className="mt-2 text-sm text-muted-foreground">Chega direto no meu e-mail.</p>

      {status === "success" ? (
        <div className="mt-8 flex flex-col items-start gap-3 rounded-md bg-background/50 px-6 py-8" role="status">
          <CheckCircle size={28} className="text-success" aria-hidden />
          <p className="text-[15px] font-medium text-foreground">Mensagem enviada.</p>
          <p className="text-sm text-muted-foreground">Obrigado! Respondo no e-mail que você deixou.</p>
          <button
            onClick={() => setStatus("idle")}
            className="mt-2 text-sm text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
          >
            Enviar outra mensagem
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-8 flex flex-col gap-5">
          <fieldset className="flex flex-col gap-2">
            <legend className="mb-2 text-sm text-muted-foreground">Sobre o que é?</legend>
            <div className="flex flex-wrap gap-2">
              {assuntos.map((a) => (
                <label
                  key={a}
                  className={cn(
                    "cursor-pointer rounded-md px-3.5 py-2 text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring",
                    form.subject === a
                      ? "bg-foreground text-background"
                      : "bg-background/60 text-muted-foreground ring-1 ring-input hover:text-foreground",
                  )}
                >
                  <input
                    type="radio"
                    name="subject"
                    value={a}
                    checked={form.subject === a}
                    onChange={handleChange}
                    disabled={desativado}
                    className="sr-only"
                  />
                  {a}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className="text-sm text-muted-foreground">
                Nome
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Seu nome"
                value={form.name}
                onChange={handleChange}
                disabled={desativado}
                required
                className={campo}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-sm text-muted-foreground">
                E-mail
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="voce@empresa.com"
                value={form.email}
                onChange={handleChange}
                disabled={desativado}
                required
                className={campo}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="message" className="text-sm text-muted-foreground">
              Mensagem
            </label>
            <textarea
              id="message"
              name="message"
              rows={6}
              maxLength={2000}
              placeholder="Conte um pouco sobre a vaga, o projeto ou a ideia."
              value={form.message}
              onChange={handleChange}
              disabled={desativado}
              required
              className={`${campo} resize-none`}
            />
            <span className="self-end text-xs tabular-nums text-muted-foreground">{form.message.length}/2000</span>
          </div>

          {status === "error" && (
            <div role="alert" className="flex items-center gap-2 rounded-md bg-destructive/10 px-3 py-2.5 ring-1 ring-destructive/30">
              <AlertCircle size={15} className="shrink-0 text-destructive" aria-hidden />
              <p className="text-sm text-destructive">{errorMsg}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={desativado}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "sending" ? (
              <>
                <span className="size-3.5 animate-spin rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground" />
                Enviando…
              </>
            ) : (
              <>
                <Send size={15} aria-hidden />
                Enviar mensagem
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
