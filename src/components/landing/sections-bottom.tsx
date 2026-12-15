import {
  Check,
  LayoutDashboard,
  Plug,
  Receipt,
  ShieldCheck,
  Smartphone,
  Split,
  X,
  type LucideIcon,
} from "lucide-react";

import logo from "@/assets/imobitech-logo.png.asset.json";

import { BrandShape, Container, CtaLink, Eyebrow, Reveal } from "./shared";

const FEATURES: { icon: LucideIcon; anim: string; title: string; text: string }[] = [
  {
    icon: Receipt,
    anim: "anim-float",
    title: "Boleto único.",
    text: "Uma cobrança só, com Pix e código de barras, gerada a partir da venda fechada.",
  },
  {
    icon: Split,
    anim: "anim-pulse",
    title: "Split automático.",
    text: "Cada valor é distribuído entre imobiliária, corretores e gerentes conforme a divisão que você definiu.",
  },
  {
    icon: Plug,
    anim: "anim-swing",
    title: "Integração com o seu CRM ou ERP.",
    text: "O boleto sai do sistema que você já usa, sem digitar tudo de novo.",
  },
  {
    icon: LayoutDashboard,
    anim: "anim-float",
    title: "Painel da imobiliária.",
    text: "Todas as cobranças e repasses em um só lugar, com cada valor rastreável para conferência.",
  },
  {
    icon: Smartphone,
    anim: "anim-swing",
    title: "App do corretor.",
    text: "Cobranças e rateios no celular, para iOS e Android, como um extrato.",
  },
  {
    icon: ShieldCheck,
    anim: "anim-pulse",
    title: "Segurança e LGPD.",
    text: "Dados do seu cliente tratados em conformidade e suporte com time dedicado à sua operação.",
  },
];

export function Platform() {
  return (
    <section id="plataforma" className="scroll-mt-16 py-20 lg:py-24">
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow>A plataforma</Eyebrow>
          <h2 className="mt-3 text-3xl leading-tight font-bold text-foreground sm:text-[2.5rem]">
            Uma plataforma para a comissão sair certa sem ninguém encostar nela.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            A Imobitech conecta a cobrança do cliente, a divisão da comissão e o pagamento de cada corretor em um único
            fluxo. A imobiliária define as regras uma vez e a plataforma executa em toda venda.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((item, index) => (
            <Reveal key={item.title} delay={(index % 3) * 100} className="h-full">
              <article className="card-soft group h-full rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card">
                <span className="flex size-12 items-center justify-center rounded-2xl border border-border bg-card text-brand shadow-xs transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  <item.icon className={`size-5 ${item.anim}`} style={{ animationDelay: `${index * 0.3}s` }} />
                </span>
                <h3 className="mt-6 text-base font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-6">
          <div className="relative flex flex-col gap-8 overflow-hidden rounded-[1.75rem] border border-border bg-card p-8 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
            <BrandShape className="anim-spin-slower pointer-events-none absolute -right-16 -bottom-24 size-72 text-mist" />
            <p className="relative max-w-2xl text-2xl leading-snug font-bold text-foreground sm:text-3xl">
              <span className="text-brand">+970 mil</span> splits já passaram pela plataforma. Nenhum precisou de
              planilha.
            </p>
            <CtaLink className="relative shrink-0">Quero ver a plataforma por dentro</CtaLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

const COMPARISON = [
  ["Monta o rateio venda por venda", "A divisão é definida uma vez e aplicada sozinha"],
  ["Confere cada valor à mão antes de pagar", "Cada repasse fica registrado e rastreável"],
  ["Faz um Pix para cada corretor", "O pagamento do cliente já sai dividido"],
  ['Atende ligação de "quando cai a minha comissão?"', "O corretor consulta no app"],
  ["Vê o trabalho dobrar a cada corretor novo", "O volume cresce sem mais horas de planilha"],
] as const;

export function Secretary() {
  return (
    <section className="bg-soft-gradient relative overflow-hidden py-20 lg:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 -left-20 size-72 rounded-full bg-card/40" />
      <div aria-hidden="true" className="anim-float pointer-events-none absolute right-10 bottom-10 size-28 rounded-full bg-card/40" />
      <Container className="relative">
        <Reveal className="max-w-3xl">
          <p className="inline-flex rounded-full bg-navy px-4 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-brand-light uppercase">
            Secretária de comissão
          </p>
          <h2 className="mt-5 text-3xl leading-tight font-bold text-foreground sm:text-[2.5rem]">
            Secretária de comissão não é calculadora humana.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Ela está aí para cuidar da operação, não para passar o fim do mês conferindo planilha e atendendo corretor
            ansioso.
          </p>
        </Reveal>

        <Reveal className="mt-12">
          <div className="overflow-hidden rounded-[1.75rem] border border-card/70 bg-card/80 shadow-card backdrop-blur-sm">
            <div className="hidden grid-cols-2 md:grid">
              <p className="px-8 py-5 text-sm font-semibold tracking-[0.16em] text-muted-foreground uppercase">Hoje</p>
              <p className="bg-navy px-8 py-5 text-sm font-semibold tracking-[0.16em] text-brand-light uppercase">
                Com a Imobitech
              </p>
            </div>
            <ul>
              {COMPARISON.map(([before, after]) => (
                <li key={before} className="grid border-t border-border/70 first:border-t-0 md:grid-cols-2 md:first:border-t">
                  <div className="flex items-start gap-3 px-6 py-5 md:px-8">
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
                      <X className="size-3.5" />
                    </span>
                    <p className="min-w-0 text-[15px] leading-relaxed text-muted-foreground">
                      <span className="mb-0.5 block text-[11px] font-semibold tracking-widest uppercase md:hidden">Hoje</span>
                      {before}
                    </p>
                  </div>
                  <div className="flex items-start gap-3 bg-mist/45 px-6 py-5 md:px-8">
                    <span className="anim-pulse mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-brand text-primary-foreground">
                      <Check className="size-3.5" />
                    </span>
                    <p className="min-w-0 text-[15px] leading-relaxed font-medium text-foreground">
                      <span className="mb-0.5 block text-[11px] font-semibold tracking-widest text-brand uppercase md:hidden">
                        Com a Imobitech
                      </span>
                      {after}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal className="mt-10">
          <p className="text-center text-2xl font-bold text-foreground sm:text-3xl">
            Com a Imobitech, o fim do mês vira só mais um dia.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}

const BROKER_POINTS = [
  "Comissão direto na conta, sem esperar o repasse da imobiliária.",
  "Extrato de cada venda no app, para iOS e Android.",
  "Nota fiscal e impostos do CNPJ resolvidos pelo app, com contador especialista em mercado imobiliário (Imobitech GO).",
];

function PhoneMock() {
  const rows = ["bg-brand", "bg-teal-brand", "bg-navy", "bg-brand-light"];
  return (
    <div className="relative mx-auto w-full max-w-[300px]" aria-hidden="true">
      <div className="absolute -inset-8 rounded-full bg-soft-gradient opacity-70 blur-3xl" />
      <div className="anim-float relative rounded-[2.5rem] border-[10px] border-navy bg-background p-4 shadow-card">
        <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-navy/15" />
        <div className="bg-navy-glow rounded-2xl p-4">
          <span className="block h-1.5 w-16 rounded-full bg-navy-foreground/40" />
          <span className="mt-3 block h-4 w-32 rounded-full bg-navy-foreground" />
          <div className="mt-4 flex gap-2">
            <span className="h-5 w-12 rounded-full bg-brand-light" />
            <span className="h-5 w-16 rounded-full bg-navy-foreground/20" />
          </div>
        </div>
        <ul className="mt-4 space-y-2.5">
          {rows.map((color, index) => (
            <li key={color} className="flex items-center gap-3 rounded-xl border border-border bg-card p-3">
              <span className={`flex size-8 shrink-0 items-center justify-center rounded-full ${color}`}>
                <Check className="size-4 text-primary-foreground" />
              </span>
              <span className="min-w-0 flex-1 space-y-1.5">
                <span className="block h-2 w-3/4 rounded-full bg-foreground/70" />
                <span className="block h-1.5 w-1/2 rounded-full bg-muted-foreground/30" />
              </span>
              <span
                className="anim-bar block h-2 w-10 rounded-full bg-brand"
                style={{ animationDelay: `${index * 0.4}s`, transformOrigin: "right center" }}
              />
            </li>
          ))}
        </ul>
      </div>
      <div className="anim-float absolute top-16 -right-4 flex items-center gap-2 rounded-2xl border border-brand-light/60 bg-ice px-3 py-2.5 shadow-float sm:-right-10" style={{ animationDelay: "1.2s" }}>
        <span className="relative flex size-7 items-center justify-center rounded-full bg-brand text-primary-foreground">
          <span className="anim-ring absolute inset-0 rounded-full bg-brand" />
          <Check className="relative size-4" />
        </span>
        <span className="space-y-1.5">
          <span className="block h-2 w-14 rounded-full bg-foreground/70" />
          <span className="block h-1.5 w-9 rounded-full bg-brand/50" />
        </span>
      </div>
    </div>
  );
}

export function Broker() {
  return (
    <section id="corretor" className="scroll-mt-16 py-20 lg:py-24">
      <Container className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div className="min-w-0">
          <Reveal>
            <Eyebrow>Corretor</Eyebrow>
            <h2 className="mt-3 text-3xl leading-tight font-bold text-foreground sm:text-[2.5rem]">
              Corretor não liga perguntando quando a comissão cai. Ele abre o app.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Com a Imobitech, o corretor recebe a parte dele direto na conta, no mesmo pagamento do cliente, e acompanha
              cada cobrança e cada rateio pelo celular.
            </p>
          </Reveal>

          <ul className="mt-8 space-y-3">
            {BROKER_POINTS.map((point, index) => (
              <li key={point}>
                <Reveal delay={index * 100}>
                  <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-4 transition-all duration-300 hover:translate-x-1 hover:border-brand-light">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-mist text-brand">
                      <Check className="anim-pulse size-4" style={{ animationDelay: `${index * 0.5}s` }} />
                    </span>
                    <p className="min-w-0 pt-1 text-[15px] leading-relaxed text-foreground">{point}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal className="mt-8">
            <p className="card-soft rounded-2xl border-l-4 border-l-brand p-5 text-lg leading-snug font-semibold text-foreground">
              Comissão em dia é o melhor argumento para segurar os seus melhores corretores.
            </p>
          </Reveal>
        </div>

        <Reveal className="min-w-0 px-6">
          <PhoneMock />
        </Reveal>
      </Container>
    </section>
  );
}

const NUMBERS = [
  { value: "+970 mil", label: "splits realizados" },
  { value: "+R$ 500 milhões", label: "em comissões por ano" },
  { value: "17 estados", label: "com clientes ativos" },
  { value: "Até 40%", label: "menos custo operacional previsto" },
];

const TESTIMONIALS = [
  {
    quote:
      '"Com a pagadoria nós conseguimos organizar a nossa vida financeira, foi o casamento perfeito, muito obrigado Imobitech!"',
    name: "Rodrigo Taquary",
    role: "Sócio Diretor, Mybroker Imobiliária",
    tone: "bg-brand text-primary-foreground",
  },
  {
    quote:
      '"Gostaria de agradecer o trabalho da Imobitech, pela parceria, ganho de agilidade, produtividade e segurança conquistada com a utilização da plataforma em nossa empresa."',
    name: "Angelina Carvalho",
    role: "Sócia da Urbs",
    tone: "bg-mist text-foreground",
  },
  {
    quote: '"Os serviços da Imobitech me dão agilidade e facilidade na parte burocrática da minha profissão."',
    name: "Vitor Saravy",
    role: "Corretor de Imóveis",
    tone: "bg-aqua text-foreground",
  },
];

export function Proof() {
  return (
    <section id="prova" className="scroll-mt-16 pb-20 lg:pb-24">
      <Container>
        <Reveal>
          <div className="bg-navy-glow relative overflow-hidden rounded-[1.75rem] p-5 text-navy-foreground shadow-card sm:p-8">
            <div className="flex items-center gap-4">
              <span className="shrink-0 rounded-full bg-navy-foreground/10 px-3.5 py-1 text-[11px] font-medium tracking-[0.16em] text-brand-light uppercase">
                Prova
              </span>
              <span className="h-px flex-1 bg-navy-foreground/15" />
            </div>
            <h2 className="mt-6 max-w-3xl text-3xl leading-tight font-bold sm:text-[2.5rem]">
              18 mil corretores já recebem assim. A sua equipe ainda espera o repasse.
            </h2>
            <ul className="mt-8 grid gap-2.5 sm:grid-cols-2">
              {NUMBERS.map((item, index) => (
                <li
                  key={item.label}
                  className="group relative overflow-hidden rounded-2xl border border-navy-foreground/10 bg-navy-foreground/[0.05] p-6 transition-colors duration-300 hover:bg-navy-foreground/10"
                >
                  <span className="rounded-full bg-navy-foreground/10 px-2.5 py-0.5 text-[10px] tracking-widest text-navy-foreground/60">
                    0{index + 1}
                  </span>
                  <p className="mt-5 bg-linear-to-r from-brand-light to-aqua bg-clip-text text-4xl font-bold text-transparent sm:text-5xl">
                    {item.value}
                  </p>
                  <p className="mt-2 text-[15px] text-navy-foreground/75">{item.label}</p>
                  <span className="absolute bottom-0 left-6 h-0.5 w-8 rounded-full bg-brand-light/60 transition-all duration-500 group-hover:w-24 group-hover:bg-brand-light" />
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {TESTIMONIALS.map((item, index) => (
            <Reveal key={item.name} delay={index * 110} className="h-full">
              <figure className="flex h-full flex-col rounded-3xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-light hover:shadow-card">
                <blockquote className="text-[15px] leading-relaxed text-foreground">{item.quote}</blockquote>
                <figcaption className="mt-auto flex items-center gap-3 pt-6">
                  <span className={`flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${item.tone}`}>
                    {item.name.charAt(0)}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-foreground">{item.name}</span>
                    <span className="block text-xs text-muted-foreground">{item.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="pb-20 lg:pb-24">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[1.75rem] bg-brand px-7 py-12 text-primary-foreground shadow-float sm:px-12 sm:py-16">
            <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-16 size-72 rounded-full bg-primary-foreground/10" />
            <div aria-hidden="true" className="anim-float pointer-events-none absolute right-24 bottom-8 hidden size-24 rounded-full bg-primary-foreground/20 md:block" />
            <BrandShape className="anim-spin-slower pointer-events-none absolute -bottom-28 -left-20 size-72 text-primary-foreground/10" />
            <div className="relative max-w-2xl">
              <h2 className="text-3xl leading-tight font-bold sm:text-[2.5rem]">
                Mostre como você repassa hoje. A gente mostra o que muda no seu caixa.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-primary-foreground/85">
                Na demonstração, você vê o boleto único, o split na entrada e o app do corretor aplicados ao volume de
                vendas da sua imobiliária.
              </p>
              <CtaLink variant="white" className="mt-8">
                Agendar minha demonstração
              </CtaLink>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy py-10 text-navy-foreground">
      <Container className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <img src={logo.url} alt="Imobitech" width={726} height={156} loading="lazy" className="h-7 w-auto brightness-0 invert" />
        <p className="text-xs text-navy-foreground/60">© {new Date().getFullYear()} Imobitech</p>
      </Container>
    </footer>
  );
}
