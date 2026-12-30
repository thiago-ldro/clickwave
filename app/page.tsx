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
import { Robot } from "./Robot";
import { Tools, Console } from "./Controls";

import { Globe } from "./Globe";
import { Device, Portfolio, Results, References, projects } from "./Showcase";
import "./effects.css";
import { Automation, Compare, Quote, Ecosystem, Testimonials } from "./Studio";
import "./lab.css";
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
const phone =
  process.env.NEXT_PUBLIC_WHATSAPP?.replace(/\D/g, "") || "5588997820119";
function Logo() {
  return (
    <a className="logo" href="#inicio">
      <svg viewBox="0 0 54 40" width="44" fill="currentColor" aria-hidden>
        <path d="M0 23Q15 -8 33 5Q23 4 15 15Q9 23 0 23" />
        <path d="M1 31C22 28 17 0 50 10C26 8 30 40 1 31" />
        <path d="M18 36C35 32 33 12 54 14Q41 42 18 36" />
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
    setOpen(false);
    setProject(index);
    modal.current?.showModal();
  }
  useEffect(() => {
    setPaused(matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

    function scroll() {
      const gate = document.querySelector<HTMLElement>(".gate")!;
      const f =
        paused || gate.classList.contains("flat")
          ? 0
          : Math.min(
              1,
              Math.max(
                0,
                Math.max(
                  0,
                  scrollY -
                    Math.max(
                      0,
                      gate.firstElementChild!.clientHeight - innerHeight,
                    ),
                ) /
                  Math.max(
                    1,
                    gate.offsetHeight - gate.firstElementChild!.clientHeight,
                  ),
              ),
            );
      gate.style.setProperty("--portal", String(f));
      gate.classList.toggle("tunneling", f > 0.53);
      gate.style.setProperty("--fade", String(Math.max(0, 1 - f * 1.85)));
      gate.style.setProperty("--exit", String(Math.min(1, 1.5 - f)));
      gate.style.setProperty("--zoom", String(1 + f * 0.24));
      document.documentElement.style.setProperty(
        "--progress",
        String(
          scrollY /
            Math.max(1, document.documentElement.scrollHeight - innerHeight),
        ),
      );
      const current = anchors.reduce(
        (v, a, i) =>
          document.getElementById(a)!.getBoundingClientRect().top <
          innerHeight * 0.45
            ? i
            : v,
        0,
      );
      setActive(
        scrollY + innerHeight >= document.documentElement.scrollHeight - 3
          ? 4
          : current,
      );
      document
        .querySelector("header")!
        .classList.toggle("scrolled", scrollY > 40);
    }
    scroll();
    window.addEventListener("scroll", scroll);
    window.addEventListener("resize", scroll);
    let done = false,
      clean = () => {};
    if (!reduced && !paused)
      Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("gsap/SplitText"),
      ]).then(
        ([{ default: Lenis }, { gsap }, { ScrollTrigger }, { SplitText }]) => {
          if (done) return;
          const lenis = new Lenis({
            autoRaf: true,
            anchors: true,
            prevent: (el) => el.tagName === "DIALOG",
          });
          gsap.registerPlugin(ScrollTrigger, SplitText);
          const ctx = gsap.context(() => {
            gsap.utils.toArray<HTMLElement>("h2.reveal").forEach((el) => {
              const split = new SplitText(el, { type: "words", tag: "span" });
              gsap.from(split.words, {
                opacity: 0,
                y: 20,
                stagger: 0.078,
                duration: 0.56,
                scrollTrigger: { trigger: el, start: "top 94%" },
              });
            });
            gsap.utils.toArray<HTMLElement>(".reveal:not(h2)").forEach((el) =>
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
        },
      );
    return () => {
      done = true;
      clean();
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
    };
  }, [paused]);
  useEffect(() => {
    if (paused || !matchMedia("(hover:hover) and (pointer:fine)").matches)
      return;
    const cursor = document.querySelector<HTMLElement>(".halo")!;
    let last: HTMLElement | null = null;
    function move(e: PointerEvent) {
      const target = e.target as Element;
      const el = target.closest<HTMLElement>(".pill,.round");
      if (last && el !== last) last.style.removeProperty("translate");
      last = el;
      let x = e.clientX,
        y = e.clientY;
      if (el) {
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2,
          cy = r.top + r.height / 2;
        el.style.translate = (x - cx) * 0.13 + "px " + (y - cy) * 0.18 + "px";
        x += (cx - x) * 0.34;
        y += (cy - y) * 0.34;
      }
      cursor.style.translate = x + "px " + y + "px";
      cursor.classList.toggle("link", !!target.closest("button,a"));
      cursor.classList.toggle("preview", !!target.closest(".work"));
      cursor.style.opacity = target.closest("dialog") ? "0" : "1";
      document.documentElement.style.setProperty(
        "--beam",
        e.clientX + "px " + e.clientY + "px",
      );
    }
    function hide() {
      cursor.style.opacity = "0";
    }
    document.addEventListener("pointermove", move);
    window.addEventListener("scroll", hide);
    document.documentElement.addEventListener("pointerleave", hide);
    return () => {
      hide();
      last?.style.removeProperty("translate");
      document.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", hide);
      document.documentElement.removeEventListener("pointerleave", hide);
    };
  }, [paused]);
  return (
    <main className={paused ? "paused" : ""}>
      <div className="splash" aria-hidden inert>
        <Logo />
      </div>
      <div className="meter" />
      <div className="halo" aria-hidden>
        <span>Ver projeto ↗</span>
      </div>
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
          {open && (
            <a href="#orcamento" onClick={() => setOpen(false)}>
              Orçamento
            </a>
          )}
        </nav>
        <Tools />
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
      <div className="gate" id="inicio">
        <section className="opening">
          <Wave paused={paused} />
          <Robot paused={paused} />
          <div aria-hidden className="guide">
            <i /> <i /> <i /> <i />
          </div>
          <div className="intro">
            <small>Agência digital</small>
            <h1>
              <span>CRIAMOS</span> <span>O</span>
              <br />
              <span>PRÓXIMO</span> <span>NÍVEL</span>
              <br />
              <em>DO</em> <em>DIGITAL.</em>
            </h1>
            <p>
              Unimos estratégia, design e tecnologia para transformar marcas em
              experiências digitais que geram resultados.
            </p>
            <div className="actions">
              <a className="pill primary" href="#orcamento">
                Iniciar um projeto <ArrowUpRight />
              </a>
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
                          Math.abs(Math.sin(i * 44 + 1) * Math.cos(i * 0.3)) *
                            20,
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
      </div>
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
                  "--rx",
                  ((e.clientX - r.left) / r.width - 0.5) * 24 + "deg",
                );
                el.style.setProperty(
                  "--ry",
                  (0.5 - (e.clientY - r.top) / r.height) * 20 + "deg",
                );
                el.style.setProperty(
                  "--point",
                  e.clientX - r.x + "px " + (e.clientY - r.y) + "px",
                );
              }}
            >
              <div className="cardHead">
                <Icon size={19} />0{i + 1}
              </div>
              <div className="object">
                <img
                  alt=""
                  width="740"
                  height="500"
                  loading="lazy"
                  src={"/s" + i + ".webp"}
                />
              </div>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>
      <Automation paused={paused} />
      <Portfolio paused={paused} show={show} />
      <Compare />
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
      <Ecosystem />
      <Results paused={paused} />
      <Testimonials />
      <Globe paused={paused} />
      <Quote phone={phone} />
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
          <button className="refs" onClick={() => show(-2)}>
            Referências visuais <ArrowUpRight size={15} />
          </button>
          <Console paused={paused} />
          <a className="round" aria-label="Voltar ao topo" href="#inicio">
            <ArrowUp />
          </a>
        </div>
        <div
          className="metal"
          aria-hidden
          onPointerMove={(e) => {
            if (paused) return;
            const r = e.currentTarget.getBoundingClientRect();
            e.currentTarget.style.setProperty(
              "--shine",
              (100 * (e.clientX - r.x)) / r.width + "%",
            );
          }}
        >
          <img
            src="/chrome.webp"
            loading="lazy"
            width="3200"
            height="350"
            alt=""
          />
        </div>
      </footer>
      <dialog
        ref={modal}
        data-lenis-prevent=""
        onClose={() => setProject(-1)}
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
          {project === -2 ? (
            <References />
          ) : project >= 0 ? (
            <>
              <small>Projeto conceitual</small>
              <h3 id="title">{projects[project][0]}</h3>
              <div className={"detail scene" + project}>
                <Device index={project} paused={paused} />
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
