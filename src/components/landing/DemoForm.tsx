import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, CircleCheck, LoaderCircle, MessageCircle } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { toast } from "sonner";

import { BROKER_COUNT_OPTIONS, ROLE_OPTIONS, demoRequestSchema } from "@/lib/demo-schema";
import { submitDemoRequest } from "@/lib/demo.functions";
import { cn } from "@/lib/utils";

type Errors = Partial<Record<string, string>>;

const fieldClass =
  "w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus-visible:border-brand focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-brand/20";

function formatPhone(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return digits.length ? `(${digits}` : "";
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

function Field({
  id,
  label,
  error,
  children,
  className,
}: {
  id: string;
  label: string;
  error: string | undefined;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("min-w-0", className)}>
      <label htmlFor={id} className="mb-1.5 block text-[13px] font-medium text-foreground">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-xs text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function DemoForm() {
  const submit = useServerFn(submitDemoRequest);
  const [errors, setErrors] = useState<Errors>({});
  const [phone, setPhone] = useState("");
  const [done, setDone] = useState(false);

  const mutation = useMutation({
    mutationFn: submit,
    onSuccess: (result) => {
      if (result.ok) setDone(true);
      else toast.error("Não foi possível enviar agora. Tente novamente em instantes.");
    },
    onError: () => toast.error("Não foi possível enviar agora. Tente novamente em instantes."),
  });

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mutation.isPending) return;
    const form = new FormData(event.currentTarget);
    const text = (name: string) => {
      const value = form.get(name);
      return typeof value === "string" ? value : "";
    };
    const currentProcess = text("currentProcess").trim();
    const trap = text("website");
    const parsed = demoRequestSchema.safeParse({
      fullName: text("fullName"),
      whatsapp: text("whatsapp"),
      email: text("email"),
      agencyName: text("agencyName"),
      role: text("role"),
      brokerCount: text("brokerCount"),
      ...(currentProcess ? { currentProcess } : {}),
      ...(trap ? { trap } : {}),
    });
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "");
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  }

  if (done) {
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center px-2 py-10 text-center" role="status">
        <span className="relative flex size-16 items-center justify-center rounded-full bg-mist text-brand">
          <span className="anim-ring absolute inset-0 rounded-full border-2 border-brand" />
          <CircleCheck className="size-8" />
        </span>
        <h2 className="mt-6 text-2xl font-bold text-foreground">Pedido recebido</h2>
        <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
          Um especialista entra em contato pelo WhatsApp para marcar o melhor horário.
        </p>
      </div>
    );
  }

  const describe = (id: string) => (errors[id] ? { "aria-invalid": true, "aria-describedby": `${id}-error` } : {});

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Agende sua demonstração</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Em 30 minutos, você vê a Imobitech rodando com o volume de vendas da sua imobiliária.
        </p>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2">
        <Field id="fullName" label="Nome completo" error={errors["fullName"]} className="sm:col-span-2">
          <input id="fullName" name="fullName" autoComplete="name" className={fieldClass} {...describe("fullName")} />
        </Field>
        <Field id="whatsapp" label="WhatsApp com DDD" error={errors["whatsapp"]}>
          <input
            id="whatsapp"
            name="whatsapp"
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            placeholder="(00) 00000-0000"
            value={phone}
            onChange={(event) => setPhone(formatPhone(event.target.value))}
            className={fieldClass}
            {...describe("whatsapp")}
          />
        </Field>
        <Field id="email" label="E-mail" error={errors["email"]}>
          <input id="email" name="email" type="email" autoComplete="email" className={fieldClass} {...describe("email")} />
        </Field>
        <Field id="agencyName" label="Nome da imobiliária" error={errors["agencyName"]} className="sm:col-span-2">
          <input id="agencyName" name="agencyName" autoComplete="organization" className={fieldClass} {...describe("agencyName")} />
        </Field>
        <Field id="role" label="Cargo" error={errors["role"]}>
          <select id="role" name="role" defaultValue="" className={fieldClass} {...describe("role")}>
            <option value="" disabled>
              Selecione
            </option>
            {ROLE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>
        <Field id="brokerCount" label="Quantos corretores atuam na imobiliária" error={errors["brokerCount"]}>
          <select id="brokerCount" name="brokerCount" defaultValue="" className={fieldClass} {...describe("brokerCount")}>
            <option value="" disabled>
              Selecione
            </option>
            {BROKER_COUNT_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>
        <Field
          id="currentProcess"
          label="Como vocês fazem o repasse de comissões hoje? (opcional)"
          error={errors["currentProcess"]}
          className="sm:col-span-2"
        >
          <textarea id="currentProcess" name="currentProcess" rows={2} className={cn(fieldClass, "resize-none")} {...describe("currentProcess")} />
        </Field>
      </div>

      {/* Hidden from people; bots that fill it are stored but not forwarded. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <button
        type="submit"
        disabled={mutation.isPending}
        className="group flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-base font-semibold text-primary-foreground shadow-float transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand/90 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-brand/30 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
      >
        Quero agendar minha demo
        {mutation.isPending ? (
          <LoaderCircle className="size-4 animate-spin" />
        ) : (
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        )}
      </button>

      <p className="flex items-start justify-center gap-2 text-center text-xs leading-relaxed text-muted-foreground">
        <MessageCircle className="mt-0.5 size-3.5 shrink-0 text-brand" />
        Um especialista entra em contato pelo WhatsApp para marcar o melhor horário.
      </p>
    </form>
  );
}
