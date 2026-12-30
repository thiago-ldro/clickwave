"use client";
import { useState, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  Menu,
  X,
  Pause,
  Play,
  CodeXml,
  ChartNoAxesCombined,
  Layers,
  MessagesSquare,
  Orbit,
  PanelsTopLeft,
  Mouse,
} from "lucide-react";
import Wave from "./Wave";

const nav = ["Início", "Soluções", "Projetos", "Sobre", "Contato"];
const anchors = ["inicio", "solucoes", "projetos", "sobre", "contato"];
const services = [
  [
    "Desenvolvimento de sites",
    "Da primeira visita ao pedido de orçamento, desenhamos cada etapa do seu site ou loja virtual.",
    CodeXml,
  ],
  [
    "Tráfego pago",
    "Planejamos campanhas e testamos anúncios com foco no custo por venda.",
    ChartNoAxesCombined,
  ],
  [
    "Branding",
    "Criamos nomes, identidades visuais e guias para sua marca falar com uma só voz.",
    Layers,
  ],
  [
    "Social media",
    "Transformamos as dúvidas do seu público em conteúdo para as redes sociais.",
    MessagesSquare,
  ],
  [
    "Automação e IA",
    "Conectamos atendimento, agenda e CRM para sua equipe acompanhar cada contato.",
    Orbit,
  ],
  [
    "Sistemas e aplicações",
    "Desenvolvemos painéis e plataformas sob medida para a rotina da sua empresa.",
    PanelsTopLeft,
  ],
] as const;
const projects = [
  [
    "NØVA",
    "Fintech • Produto digital",
    "Um aplicativo financeiro que reúne saldo, metas e histórico de transações. O protótipo explora cartões virtuais e uma navegação pensada para uso com uma mão.",
  ],
  [
    "Forma",
    "Arquitetura • Identidade visual",
    "Uma identidade modular para um estúdio de arquitetura. Linhas, vãos e sombras inspiram o símbolo e a composição do catálogo de obras.",
  ],
];
const steps = [
  [
    "Imersão",
    "Conversamos com sua equipe para entender o negócio, o público e o desafio.",
  ],
  ["Estratégia", "Definimos prioridades, canais e como medir o resultado."],
  ["Criação", "Testamos a linguagem visual e o conteúdo em protótipos."],
  [
    "Desenvolvimento",
    "Construímos, integramos e testamos a experiência em diferentes dispositivos.",
  ],
  [
    "Performance",
    "Acompanhamos o uso e ajustamos as próximas ações com base nos dados.",
  ],
];
const phone = process.env.NEXT_PUBLIC_WHATSAPP?.replace(/\D/g, "") || "";
function Logo() {
  return (
    <a className="logo" href="#inicio">
      <svg viewBox="0 0 54 40" width="44" fill="currentColor" aria-hidden>
        <path d="M0 23Q15 -8 33 5Q23 4 15 15Q9 23 0 23M1 31C22 28 17 0 50 10C26 8 30 40 1 31M18 36C35 32 33 12 54 14Q41 42 18 36" />
      </svg>
      CLICKWAVE
    </a>
  );
}
export default function Home() {
  const [open, setOpen] = useState(false),
    [paused, setPaused] = useState(false),
    [active, setActive] = useState(0);
  const modal = useRef<HTMLDialogElement>(null);
  const [project, setProject] = useState(-1);
  function show(index = -1) {
    setProject(index);
    modal.current?.showModal();
  }
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setPaused(reduced);
    function scroll() {
      const current = anchors.reduce(
        (v, a, i) =>
          document.getElementById(a)!.getBoundingClientRect().top <
          innerHeight * 0.45
            ? i
            : v,
        0,
      );
      setActive(current);
      document
        .querySelector("header")!
        .classList.toggle("scrolled", scrollY > 40);
    }
    scroll();
    window.addEventListener("scroll", scroll);
    let done = false,
      clean = () => {};
    if (!reduced)
      Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]).then(([{ default: Lenis }, { gsap }, { ScrollTrigger }]) => {
        if (done) return;
        const lenis = new Lenis({
          autoRaf: true,
          anchors: true,
          prevent: (el) => el.tagName === "DIALOG",
        });
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
          gsap.utils
            .toArray<HTMLElement>(".reveal")
            .forEach((el) =>
              gsap.from(el, {
                y: 36,
                opacity: 0,
                duration: 0.8,
                scrollTrigger: { trigger: el, start: "top 96%" },
              }),
            );
          gsap.from(".rail", {
            scaleY: 0,
            transformOrigin: "top",
            scrollTrigger: {
              trigger: ".steps",
              start: "top 75%",
              end: "bottom 60%",
              scrub: true,
            },
          });
        });
        clean = () => {
          ctx.revert();
          lenis.destroy();
        };
      });
    return () => {
      done = true;
      clean();
      window.removeEventListener("scroll", scroll);
    };
  }, []);
  return (
    <main className={paused ? "paused" : ""}>
      <header>
        <Logo />
        <nav className={open ? "opened" : ""}>
          {nav.map((label, i) => (
            <a
              key={label}
              className={active === i ? "active" : ""}
              onClick={() => setOpen(false)}
              href={"#" + anchors[i]}
            >
              {label}
            </a>
          ))}
        </nav>
        <button className="pill talk" onClick={() => show()}>
          Vamos conversar <ArrowUpRight />
        </button>
        <button
          className="hamb"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </header>
      <section id="inicio">
        <Wave paused={paused} />
        <div className="intro">
          <small>Agência digital</small>
          <h1>
            CRIAMOS O<br />
            PRÓXIMO NÍVEL
            <br />
            <em>DO DIGITAL.</em>
          </h1>
          <p>
            Unimos estratégia, design e tecnologia para transformar marcas em
            experiências digitais que geram resultados.
          </p>
          <div className="actions">
            <button className="pill primary" onClick={() => show()}>
              Iniciar um projeto <ArrowUpRight />
            </button>
            <a className="pill" href="#projetos">
              Explorar projetos <ArrowDown />
            </a>
          </div>
        </div>
        <div className="controls">
          <a href="#solucoes">
            <Mouse size={20} strokeWidth={1.5} />
            Role para explorar
          </a>
          <button
            onClick={() => setPaused(!paused)}
            aria-label={paused ? "Ativar animações" : "Pausar animações"}
          >
            <span className="bars">
              {Array.from({ length: 27 }, (_, i) => (
                <i
                  key={i}
                  style={{
                    height:
                      4 +
                      Math.round(
                        Math.abs(Math.sin(i * 44 + 1) * Math.cos(i * 0.3)) * 20,
                      ),
                    animationDelay: (-i * 170) / 1000 + "s",
                  }}
                />
              ))}
            </span>
            <span className="round">
              {paused ? <Play size={14} /> : <Pause size={14} />}
            </span>
          </button>
        </div>
      </section>
      <div className="ticker">
        {[0, 1].map((i) => (
          <div key={i} aria-hidden={!!i}>
            {[
              "Design",
              "Tecnologia",
              "Performance",
              "Automação",
              "Branding",
              "Inteligência artificial",
              "Inovação",
            ].map((s) => (
              <span key={s}>
                {s}
                <b>✳</b>
              </span>
            ))}
          </div>
        ))}
      </div>
      <section id="solucoes" className="block">
        <small>01 / Soluções</small>
        <h2 className="reveal">
          Potencializamos
          <br />o seu <em>digital.</em>
        </h2>
        <div className="cards">
          {services.map(([title, copy, Icon], i) => (
            <article
              className="reveal"
              key={title}
              onPointerMove={(e) => {
                const el = e.currentTarget,
                  r = el.getBoundingClientRect();
                el.style.setProperty(
                  "--point",
                  e.clientX - r.x + "px " + (e.clientY - r.y) + "px",
                );
              }}
            >
              <Icon size={44} strokeWidth={1.3} />
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>
      <section id="projetos" className="block">
        <small>02 / Portfólio conceitual</small>
        <h2 className="reveal">
          Projetos que <em>fazem ondas.</em>
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map(([title, category], i) => (
            <button key={title} className="work reveal" onClick={() => show(i)}>
              <div className={"art art" + i}>
                <strong>{title}</strong>
              </div>
              <div className="flex items-center justify-between mt-5">
                <div>
                  <h3>{title}</h3>
                  <p>{category}</p>
                </div>
                <ArrowUpRight />
              </div>
            </button>
          ))}
        </div>
      </section>
      <section id="sobre" className="block grid md:grid-cols-2 gap-14">
        <div>
          <small>03 / Sobre a Clickwave</small>
          <h2 className="reveal">
            O futuro não acontece por acaso. <em>Nós o construímos.</em>
          </h2>
          <p>
            A CLICKWAVE nasceu para conectar criatividade, estratégia e
            tecnologia. Criamos soluções digitais que aproximam marcas de
            pessoas e transformam ideias em crescimento.
          </p>
        </div>
        <div className="steps">
          <div className="rail" />
          {steps.map(([s, p], i) => (
            <div key={s} className="step reveal">
              <h3>
                <span>0{i + 1}</span>
                {s}
              </h3>
              <p>{p}</p>
            </div>
          ))}
        </div>
      </section>
      <section id="contato" className="block text-center">
        <h2 className="reveal">
          VAMOS CRIAR
          <br />A PRÓXIMA ONDA?
        </h2>
        <button className="pill primary" onClick={() => show()}>
          Fale com a CLICKWAVE <ArrowUpRight />
        </button>
      </section>
      <footer>
        <div className="flex justify-between items-center">
          <Logo />
          <a className="round" aria-label="Voltar ao topo" href="#inicio">
            <ArrowUp />
          </a>
        </div>
        <div className="big" aria-hidden>
          CLICKWAVE
        </div>
      </footer>
      <dialog
        ref={modal}
        aria-labelledby="title"
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close();
        }}
      >
        <div className="inner">
          <button
            className="close round"
            aria-label="Fechar"
            onClick={() => modal.current?.close()}
          >
            <X />
          </button>
          {project >= 0 ? (
            <>
              <small>Projeto conceitual</small>
              <h3 id="title">{projects[project][0]}</h3>
              <div className={"art art" + project}>
                <strong>{projects[project][0]}</strong>
              </div>
              <p>{projects[project][2]}</p>
              <button className="pill primary" onClick={() => show()}>
                Iniciar um projeto <ArrowUpRight />
              </button>
            </>
          ) : (
            <>
              <small>Contato</small>
              <h3 id="title">Vamos conversar?</h3>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const f = new FormData(e.currentTarget);
                  window.open(
                    "https://wa.me/" +
                      phone +
                      "?text=" +
                      encodeURIComponent(
                        "Olá, CLICKWAVE! Sou " +
                          f.get("nome") +
                          ". Tenho interesse em " +
                          f.get("tipo") +
                          ". " +
                          f.get("mensagem"),
                      ),
                    "_blank",
                    "noopener,noreferrer",
                  );
                }}
              >
                <label>
                  Nome
                  <input
                    required
                    name="nome"
                    placeholder="Seu nome"
                    maxLength={80}
                  />
                </label>
                <label>
                  Solução
                  <select name="tipo">
                    {services.map(([t]) => (
                      <option key={t}>{t}</option>
                    ))}
                    <option>Outro projeto</option>
                  </select>
                </label>
                <label>
                  Sobre o projeto
                  <textarea
                    name="mensagem"
                    placeholder="O que você quer criar?"
                    maxLength={900}
                  />
                </label>
                {!phone && (
                  <p>
                    Escolha o contato da CLICKWAVE no WhatsApp para enviar o
                    pedido.
                  </p>
                )}
                <button className="pill primary">
                  Continuar no WhatsApp <ArrowUpRight />
                </button>
              </form>
            </>
          )}
        </div>
      </dialog>
    </main>
  );
}
