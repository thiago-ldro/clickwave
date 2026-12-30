import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

export const projects = [
  [
    "NØVA",
    "Fintech • Produto digital",
    "Um aplicativo financeiro que reúne saldo, metas e histórico de transações. O protótipo explora cartões virtuais e uma navegação pensada para uso com uma mão.",
    "nova",
  ],
  [
    "Forma",
    "Arquitetura • Identidade visual",
    "Uma identidade modular para um estúdio de arquitetura. Linhas, vãos e sombras inspiram o símbolo e a composição do catálogo de obras.",
    "forma",
  ],
];

export function Device({ index, paused }: { index: number; paused: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const src = "/" + projects[index][3];
  useEffect(() => {
    const v = ref.current!;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !paused) v.play().catch(() => {});
      else v.pause();
    });
    observer.observe(v);
    return () => {
      observer.disconnect();
      v.pause();
    };
  }, [paused, index]);
  return (
    <div className={"device device" + index}>
      <video
        ref={ref}
        key={src}
        preload="none"
        src={src + ".mp4"}
        poster={src + ".webp"}
        muted
        loop
        playsInline
        aria-label={"Demonstração de " + projects[index][0]}
      />
    </div>
  );
}

export function Portfolio({
  paused,
  show,
}: {
  paused: boolean;
  show: (i: number) => void;
}) {
  const region = useRef<HTMLDivElement>(null);
  const [current, set] = useState(0);
  useEffect(() => {
    const wrap = region.current!,
      track = wrap.querySelector<HTMLElement>(".track")!;
    const update = () => {
      const span = wrap.offsetHeight - wrap.firstElementChild!.clientHeight;
      if (span < 2) {
        track.style.transform = "";
        return;
      }
      const f = Math.min(
        1,
        Math.max(0, -wrap.getBoundingClientRect().top / span),
      );
      track.style.transform = "translate3d(" + -100 * f + "%,0,0)";
      set(f > 0.5 ? 1 : 0);
    };
    update();
    window.addEventListener("scroll", update);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [paused]);
  function jump(i: number) {
    const wrap = region.current!;
    window.scrollTo({
      top:
        scrollY +
        wrap.getBoundingClientRect().top +
        i * (wrap.offsetHeight - wrap.firstElementChild!.clientHeight),
      behavior: "smooth",
    });
  }
  return (
    <section id="projetos">
      <div className="portfolioTitle">
        <small>02 / Portfólio conceitual</small>
        <h2 className="reveal">
          Projetos que <em>fazem ondas.</em>
        </h2>
      </div>
      <div ref={region} className="slides">
        <div className="window">
          <div className="track">
            {projects.map(([title, category], i) => (
              <button
                key={title}
                className={"work scene" + i}
                onFocus={(e) => {
                  if (
                    e.currentTarget.matches(":focus-visible") &&
                    current !== i &&
                    region.current!.offsetHeight >
                      region.current!.firstElementChild!.clientHeight
                  )
                    jump(i);
                }}
                onClick={() => show(i)}
              >
                <div className="projectText">
                  <span>0{i + 1} / 02</span>
                  <h3>{title}</h3>
                  <p>{category}</p>
                  <span className="view">
                    Ver projeto <ArrowUpRight />
                  </span>
                </div>
                <Device index={i} paused={paused} />
              </button>
            ))}
          </div>
          <div className="switch">
            <button
              className="round"
              aria-label="Projeto anterior"
              disabled={!current}
              onClick={() => jump(0)}
            >
              <ChevronLeft />
            </button>
            <button
              className="round"
              aria-label="Próximo projeto"
              disabled={!!current}
              onClick={() => jump(1)}
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

const metrics = [
  [250, "+", "", "Clientes atendidos"],
  [1.5, "", " mi", "Alcance"],
  [15, "+", " mil", "Mensagens processadas em um dia (recorde)"],
  [40, "+", "%", "Otimização e crescimento dos negócios"],
] as const;
export function Results({ paused }: { paused: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current!;
    let frame = 0;
    const numbers = root.querySelectorAll("b");
    const watcher = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      watcher.disconnect();
      const start = performance.now();
      function tick(t: number) {
        const f = paused ? 1 : Math.min(1, (t - start) / 1550);
        numbers.forEach((el, i) => {
          const n = metrics[i][0];
          el.textContent = (n * (1 - (1 - f) ** 3))
            .toFixed(n % 1 ? 1 : 0)
            .replace(".", ",");
        });
        if (f < 1) frame = requestAnimationFrame(tick);
      }
      tick(start);
    });
    watcher.observe(root);
    return () => {
      watcher.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [paused]);
  return (
    <section className="block results">
      <small>04 / Resultados</small>
      <h2 className="reveal">
        A CLICKWAVE <em>em números.</em>
      </h2>
      <div ref={ref} className="metrics">
        {metrics.map(([n, prefix, suffix, label]) => (
          <div key={label}>
            <strong>
              {prefix}
              <b>{String(n).replace(".", ",")}</b>
              {suffix}
            </strong>
            <p>{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function References() {
  return (
    <>
      <small>Design da CLICKWAVE</small>
      <h3 id="title">Referências visuais</h3>
      {[
        ["Active Theory", "O túnel de partículas na transição da abertura."],
        ["Lusion", "Movimento e luz na superfície da onda."],
        ["Bruno Simon", "Interações escondidas no terminal WAVE."],
        ["Spline", "Objetos tridimensionais nas seções de serviços."],
        ["Nothing", "Pontos de luz e detalhes em azul elétrico."],
        ["Porsche", "Escolha de componentes no simulador de projeto."],
        ["Resend", "Hierarquia e contraste no painel de automação."],
        ["Raycast", "Comandos rápidos e respostas visuais."],
        ["Apple", "Vidro translúcido, reflexos e acabamento dos dispositivos."],
        [
          "Linear",
          "Luz azul sobre superfícies escuras para criar profundidade.",
        ],
        ["Vercel", "Grade, tipografia e espaços livres entre as seções."],
        ["Stripe", "Gradientes em movimento e transições de cor na onda."],
        [
          "Awwwards",
          "Navegação horizontal, cursor interativo e movimento ligado à rolagem.",
        ],
      ].map(([title, details]) => (
        <p key={title} className="refline">
          <strong>{title}</strong>
          {details}
        </p>
      ))}
    </>
  );
}
