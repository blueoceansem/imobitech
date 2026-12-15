import { useEffect, useRef, useState } from "react";

const formId = "website-padrao-14d5a7fea4fc6167bb4d";
const scriptUrl = "https://d335luupugsy2.cloudfront.net/js/rdstation-forms/stable/rdstation-forms.min.js";

type RDStationFormsConstructor = new (
  formId: string,
  analyticsId: string,
) => { createForm(): void };

let scriptReady: Promise<void> | undefined;

function loadRDStationScript() {
  scriptReady ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = scriptUrl;
    script.async = true;
    script.addEventListener("load", () => resolve(), { once: true });
    script.addEventListener("error", () => {
      script.remove();
      scriptReady = undefined;
      reject(new Error("Não foi possível carregar o RD Station."));
    }, { once: true });
    document.head.append(script);
  });
  return scriptReady;
}

export function DemoForm() {
  const container = useRef<HTMLDivElement>(null);
  const initialized = useRef(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;

    void loadRDStationScript().then(() => {
      if (!active || !container.current || initialized.current) return;
      const { RDStationForms } = window as Window & { RDStationForms?: RDStationFormsConstructor };
      if (!RDStationForms) throw new Error("Formulário do RD Station indisponível.");
      new RDStationForms(formId, "UA-232424531-1").createForm();
      initialized.current = true;
    }).catch(() => {
      if (active) setFailed(true);
    });

    return () => { active = false; };
  }, []);

  return (
    <section aria-labelledby="demo-form-title" className="space-y-4">
      <div>
        <h2 id="demo-form-title" className="text-2xl font-bold text-foreground">Agende sua demonstração</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Em 30 minutos, você vê a Imobitech rodando com o volume de vendas da sua imobiliária.
        </p>
      </div>
      <div id={formId} ref={container} />
      {failed && <p role="alert" className="text-sm text-destructive">Não foi possível carregar o formulário. Atualize a página para tentar novamente.</p>}
    </section>
  );
}
