import type { ReactNode } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { business, CompanyFooter, Logo, phone, privacy, terms } from "./Brand";
import "./legal.css";

export type Sections = [string, string, ReactNode][];
export function Contact() {
  const digits = phone.replace(/^55(\d\d)(\d{4,5})(\d{4})$/, "($1) $2-$3");
  return (
    <a href={"https://wa.me/" + phone} target="_blank" rel="noreferrer">
      WhatsApp {digits}
    </a>
  );
}
export function Legal({
  type,
  sections,
}: {
  type: "privacy" | "terms";
  sections: Sections;
}) {
  const personal = type === "privacy";
  return (
    <div className="legalPage">
      <div className="legalTop">
        <Logo href="/" />
        <a href="/">
          <ArrowLeft size={16} /> Voltar ao site
        </a>
      </div>
      <main>
        <div className="legalHero">
          <small>{business.brand} / Informações legais</small>
          <h1>
            {personal ? "Política de " : "Termos de "}
            <em>{personal ? "Privacidade" : "Uso"}</em>
          </h1>
          <p>
            {business.name}
            <span className="regNumber">CNPJ nº {business.cnpj}</span>
          </p>
          <p>
            Atualização de{" "}
            <time dateTime="2026-12-29">29 de dezembro de 2026</time>
          </p>
        </div>
        <div className="legalBody">
          <aside aria-label="Nesta página">
            <small>Nesta página</small>
            {sections.map(([id, title], i) => (
              <a key={id} href={"#" + id}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {title}
              </a>
            ))}
          </aside>
          <div>
            {sections.map(([id, title, body], i) => (
              <section key={id} id={id}>
                <h2>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {title}
                </h2>
                {body}
              </section>
            ))}
            <a className="otherPage" href={personal ? terms : privacy}>
              {personal ? "Termos de Uso" : "Política de Privacidade"}{" "}
              <ArrowUpRight size={20} />
            </a>
          </div>
        </div>
      </main>
      <footer>
        <CompanyFooter />
      </footer>
    </div>
  );
}
