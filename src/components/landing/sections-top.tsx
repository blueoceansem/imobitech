import {
  Barcode,
  CircleAlert,
  FileText,
  Landmark,
  QrCode,
  Repeat,
  ScanSearch,
  Split,
  Users,
  type LucideIcon,
} from "lucide-react";

import logo from "@/assets/imobitech-logo.png.asset.json";

import { DemoForm } from "./DemoForm";
import { BrandShape, Container, CtaLink, Eyebrow, FORM_ANCHOR, Reveal } from "./shared";

const NAV = [
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#plataforma", label: "A plataforma" },
  { href: "#corretor", label: "Corretor" },
  { href: "#prova", label: "Prova" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4">
        <a href="#topo" className="shrink-0" aria-label="Imobitech">
          <img src={logo.url} alt="Imobitech" width={726} height={156} className="h-7 w-auto sm:h-8" fetchPriority="high" />
        </a>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Seções">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-mist/50 hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href={FORM_ANCHOR}
          className="rounded-full bg-brand px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand/90 sm:px-5"
        >
          Agendar minha demonstração
        </a>
      </Container>
    </header>
  );
}

const PROOF = [
  { value: "+18.000", label: "corretores" },
  { value: "+R$ 500 milhões", label: "em comissões por ano" },
  { value: "+970 mil", label: "splits" },
  { value: "17", label: "estados" },
];

export function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-32 size-[520px] rounded-full bg-mist/60 blur-3xl" />
        <div className="absolute top-20 right-[-180px] size-[560px] rounded-full bg-ice blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-[420px] bg-dots opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <BrandShape className="anim-spin-slower absolute -right-24 -bottom-32 size-[420px] text-brand-light/50" />
        <BrandShape className="anim-float absolute top-24 left-[46%] hidden size-24 text-aqua lg:block" />
      </div>

      <Container className="relative grid gap-12 py-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14 lg:py-20">
        <div className="min-w-0">
          <p className="anim-enter inline-flex max-w-full items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-brand">
            <span className="relative flex size-2 shrink-0">
              <span className="anim-ring absolute inset-0 rounded-full bg-brand" />
              <span className="relative size-2 rounded-full bg-brand" />
            </span>
            <span className="truncate">Pagadoria inteligente das imobiliárias</span>
          </p>

          <h1
            className="anim-enter mt-6 text-[2.6rem] leading-[1.04] font-bold text-foreground sm:text-6xl"
            style={{ animationDelay: "90ms" }}
          >
            Você vende uma vez. <span className="text-brand">O Leão cobra duas.</span>
          </h1>

          <p
            className="anim-enter mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
            style={{ animationDelay: "180ms" }}
          >
            A Imobitech é a pagadoria inteligente das imobiliárias. O cliente paga um boleto só, a plataforma divide a
            comissão na entrada e cada corretor recebe a parte dele direto na conta, sem passar pelo seu caixa.
          </p>

          <ul className="anim-enter mt-9 grid grid-cols-2 gap-3" style={{ animationDelay: "270ms" }}>
            {PROOF.map((item, index) => (
              <li
                key={item.label}
                className="card-soft min-w-0 rounded-2xl p-4 transition-transform duration-300 hover:-translate-y-1"
              >
                <p className="text-[10px] font-semibold tracking-[0.18em] text-brand">0{index + 1}</p>
                <p className="mt-1.5 text-xl font-bold text-foreground sm:text-2xl">{item.value}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">{item.label}</p>
              </li>
            ))}
          </ul>
        </div>

        <div id="agendar" className="anim-enter relative min-w-0 scroll-mt-24" style={{ animationDelay: "220ms" }}>
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-[2rem] bg-soft-gradient opacity-60 blur-2xl"
          />
          <div className="relative rounded-[1.75rem] border border-border bg-card p-6 shadow-card sm:p-8">
            <DemoForm />
          </div>
          <div
            aria-hidden="true"
            className="anim-float absolute -bottom-6 -left-6 hidden w-44 rounded-2xl border border-brand-light/60 bg-ice p-3.5 shadow-float xl:block"
          >
            <div className="flex items-center gap-2 text-brand">
              <Split className="size-4" />
              <span className="h-1.5 w-16 rounded-full bg-brand/30" />
            </div>
            <div className="mt-3 space-y-2">
              <span className="anim-bar block h-2 w-full rounded-full bg-brand" />
              <span className="anim-bar block h-2 w-3/4 rounded-full bg-teal-brand/70" style={{ animationDelay: "0.5s" }} />
              <span className="anim-bar block h-2 w-1/2 rounded-full bg-navy/70" style={{ animationDelay: "1s" }} />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

const COSTS: { icon: LucideIcon; anim: string; title: string; text: string }[] = [
  {
    icon: Landmark,
    anim: "anim-float",
    title: "Imposto sobre dinheiro que não é seu.",
    text: "A comissão inteira entra como receita da imobiliária e só depois vai para o corretor.",
  },
  {
    icon: Repeat,
    anim: "anim-spin-slow",
    title: "Dinheiro que só passa pelo caixa.",
    text: "O valor infla o faturamento da imobiliária e sai de novo no repasse.",
  },
  {
    icon: CircleAlert,
    anim: "anim-pulse",
    title: "Erro que sai do seu bolso.",
    text: "Uma fórmula trocada paga a mais para um corretor e a menos para outro. Quem banca o acerto é a imobiliária.",
  },
  {
    icon: Users,
    anim: "anim-swing",
    title: "Mais corretores, mais bagunça.",
    text: "Cada corretor novo é mais uma linha de planilha e mais um Pix manual no fim do mês.",
  },
];

export function HiddenCost() {
  return (
    <section className="py-20 lg:py-24">
      <Container>
        <Reveal className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-14">
          <div>
            <Eyebrow>O custo escondido</Eyebrow>
            <h2 className="mt-3 text-3xl leading-tight font-bold text-foreground sm:text-[2.5rem]">
              Comissão de corretor não é faturamento. Mas no seu caixa, ela vira.
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Todo mês, a mesma venda cobra três vezes da sua imobiliária: no imposto, na planilha e no erro.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COSTS.map((item, index) => (
            <Reveal key={item.title} delay={index * 90} className="h-full">
              <article className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-light hover:shadow-card">
                <span className="absolute top-5 right-6 text-lg font-bold text-foreground/10">0{index + 1}</span>
                <span className="flex size-12 items-center justify-center rounded-2xl bg-mist text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-primary-foreground">
                  <item.icon className={`size-5 ${item.anim}`} />
                </span>
                <h3 className="mt-6 text-base leading-snug font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                <span className="mt-6 block h-0.5 w-8 rounded-full bg-brand-light transition-all duration-500 group-hover:w-16 group-hover:bg-brand" />
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function StepVisual({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div className="flex items-end gap-[3px] rounded-xl bg-navy-foreground/10 px-4 py-3" aria-hidden="true">
        {[14, 22, 10, 26, 18, 8, 24, 14, 20, 10, 26, 16, 22, 12, 24, 18].map((h, i) => (
          <span key={i} className="anim-blink w-1 rounded-sm bg-brand-light" style={{ height: h, animationDelay: `${i * 90}ms` }} />
        ))}
      </div>
    );
  }
  if (index === 1) {
    return (
      <div className="flex flex-wrap gap-2 rounded-xl bg-navy-foreground/10 px-4 py-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3 py-1 text-xs font-medium text-navy">
          <QrCode className="size-3.5" /> Pix
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-aqua px-3 py-1 text-xs font-medium text-navy">
          <Barcode className="size-3.5" /> código de barras
        </span>
      </div>
    );
  }
  if (index === 2) {
    return (
      <div className="space-y-2 rounded-xl bg-navy-foreground/10 px-4 py-3" aria-hidden="true">
        {["w-full bg-brand-light", "w-3/4 bg-aqua", "w-1/2 bg-ice"].map((bar, i) => (
          <div key={bar} className="flex items-center gap-2">
            <span className="size-4 shrink-0 rounded-full bg-navy-foreground/30" />
            <span className={`anim-bar block h-2 rounded-full ${bar}`} style={{ animationDelay: `${i * 0.4}s` }} />
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="space-y-2 rounded-xl bg-navy-foreground/10 px-4 py-3" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <div key={i} className="flex items-center gap-2">
          <span className="anim-pulse size-2 shrink-0 rounded-full bg-brand-light" style={{ animationDelay: `${i * 0.5}s` }} />
          <span className="h-1.5 flex-1 rounded-full bg-navy-foreground/25" />
          <span className="h-1.5 w-8 rounded-full bg-aqua/70" />
        </div>
      ))}
    </div>
  );
}

const STEPS: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: FileText,
    title: "Venda fechada, boleto gerado.",
    text: "O boleto sai direto do CRM ou ERP que você já usa, sem digitar tudo de novo.",
  },
  { icon: QrCode, title: "O cliente paga uma vez.", text: "Por Pix ou código de barras, em um boleto único." },
  {
    icon: Split,
    title: "Split na entrada.",
    text: "Cada parte vai para quem tem direito, conforme a divisão que você definiu.",
  },
  {
    icon: ScanSearch,
    title: "Tudo rastreável.",
    text: "Cada valor fica registrado, e o corretor acompanha pelo app.",
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="bg-navy-glow relative scroll-mt-16 overflow-hidden py-20 text-navy-foreground lg:py-24">
      <BrandShape className="anim-spin-slower pointer-events-none absolute -top-24 -right-24 size-96 text-navy-foreground/5" />
      <Container className="relative">
        <Reveal className="max-w-2xl">
          <Eyebrow className="text-brand-light">Como funciona</Eyebrow>
          <h2 className="mt-3 text-3xl leading-tight font-bold sm:text-[2.5rem]">
            O dinheiro já chega dividido. Ninguém precisa repassar nada.
          </h2>
        </Reveal>

        <div className="relative mt-14">
          <div aria-hidden="true" className="absolute top-9 right-[12%] left-[12%] hidden h-px bg-navy-foreground/15 lg:block">
            <span className="anim-travel absolute -top-1 size-2 rounded-full bg-brand-light shadow-float" />
          </div>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, index) => (
              <li key={step.title} className="min-w-0">
                <Reveal delay={index * 110} className="h-full">
                  <div className="group flex h-full flex-col rounded-3xl border border-navy-foreground/10 bg-navy-foreground/[0.06] p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-light/50 hover:bg-navy-foreground/10">
                    <div className="flex items-center justify-between">
                      <span className="relative flex size-12 items-center justify-center rounded-2xl bg-brand text-primary-foreground">
                        <step.icon className="anim-pulse size-5" style={{ animationDelay: `${index * 0.4}s` }} />
                      </span>
                      <span className="rounded-full bg-navy-foreground/10 px-2.5 py-0.5 text-[11px] font-medium tracking-widest text-navy-foreground/70">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-6 text-lg leading-snug font-semibold">{step.title}</h3>
                    <p className="mt-2 mb-6 text-sm leading-relaxed text-navy-foreground/70">{step.text}</p>
                    <div className="mt-auto">
                      <StepVisual index={index} />
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <Reveal className="mt-12 flex justify-center">
          <CtaLink variant="white">Quero ver o split funcionando</CtaLink>
        </Reveal>
      </Container>
    </section>
  );
}
