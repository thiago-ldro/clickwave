import { Notice } from "./Brand";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronsLeftRight,
  RotateCcw,
  Play,
  Pause,
  Plus,
  MessageCircle,
  ScanLine,
  Zap,
  Database,
  ShoppingBag,
} from "lucide-react";

const demo = [
  [
    "Mensagem recebida",
    "“Ainda tem a mochila azul?”",
    "“Posso agendar uma visita?”",
    MessageCircle,
  ],
  [
    "Intenção identificada",
    "A IA reconhece o produto e consulta o estoque.",
    "A IA identifica o serviço e consulta a agenda.",
    ScanLine,
  ],
  [
    "Resposta automática",
    "“Temos a azul! Quer que eu envie o link de pagamento?”",
    "“Tenho uma vaga amanhã às 14h. Posso reservar?”",
    Zap,
  ],
  [
    "CRM atualizado",
    "Com a confirmação, o pedido entra no histórico do cliente.",
    "Com a confirmação, a visita entra no histórico do cliente.",
    Database,
  ],
  [
    "Tudo certo",
    "Pagamento confirmado. A venda foi concluída.",
    "Horário reservado. O cliente recebe um lembrete.",
    ShoppingBag,
  ],
] as const;
export function Automation({ paused }: { paused: boolean }) {
  const [flow, choose] = useState<1 | 2>(1),
    [step, go] = useState(0),
    [playing, play] = useState(false);
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    if (paused) {
      play(false);
      return;
    }
    const ob = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          play(true);
          ob.disconnect();
        }
      },
      { threshold: 0.32 },
    );
    ob.observe(root.current!);
    return () => ob.disconnect();
  }, [paused]);
  useEffect(() => {
    if (!playing || paused) return;
    if (step === 4) {
      play(false);
      return;
    }
    const t = setTimeout(() => go(step + 1), 2900);
    return () => clearTimeout(t);
  }, [playing, step, paused]);
  return (
    <section ref={root} id="automacao" className="block duo lab">
      <div>
        <small>Demonstração interativa</small>
        <h2>
          Do primeiro “oi” <em>à conversão.</em>
        </h2>
        <p>
          Escolha um cenário e acompanhe cada etapa de um atendimento por IA.
        </p>
        <div className="choices">
          {(["Loja online", "Agendamento"] as const).map((s, i) => (
            <button
              key={s}
              aria-pressed={flow === i + 1}
              onClick={() => {
                choose(i === 0 ? 1 : 2);
                go(0);
                play(!paused);
              }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      <div className="panel sim">
        <div className="simTop">
          <strong>Fluxo de IA</strong>
          <span>Simulação</span>
          {!paused && (
            <button
              className="round"
              aria-label={
                playing
                  ? "Pausar simulação"
                  : step === 4
                    ? "Reiniciar simulação"
                    : "Continuar simulação"
              }
              onClick={() => {
                if (step === 4) go(0);
                play(!playing);
              }}
            >
              {playing ? <Pause /> : step === 4 ? <RotateCcw /> : <Play />}
            </button>
          )}
        </div>
        {demo.map(([title, , , Icon], i) => (
          <button
            key={title}
            className="event"
            aria-current={step === i ? "step" : undefined}
            data-done={step >= i}
            onClick={() => {
              go(i);
              play(false);
            }}
          >
            <i>{i < step ? <Check /> : <Icon />}</i>
            <span>{title}</span>
            <span>0{i + 1}</span>
          </button>
        ))}
        <div className="bubble" aria-live="polite">
          <span key={step + "-" + flow} className={playing ? "typing" : ""}>
            {demo[step][flow]}
          </span>
        </div>
      </div>
    </section>
  );
}
const stack = [
  ["React", "Componentes interativos, como o simulador de projeto."],
  ["Next.js", "Estrutura e geração das páginas do site."],
  ["WebGL", "Onda de partículas e túnel em 3D."],
  ["TypeScript", "Verificação de tipos no código das interações."],
  ["Vercel", "Publicação automática a partir do GitHub."],
  ["WhatsApp", "Envio do pedido de orçamento para a equipe."],
];
export function Ecosystem() {
  const [selected, select] = useState(2);
  return (
    <section className="block duo stack">
      <div className="orbit">
        <div className="core">
          <img
            loading="lazy"
            src="/clickwave-mark.svg"
            alt="CLICKWAVE"
            width={58}
            height={44}
          />
        </div>
        <div className="wheel">
          {stack.map(([name], i) => (
            <div
              key={name}
              style={{
                transform: "rotate(" + 60 * i + "deg) translateY(-50%)",
              }}
            >
              <div style={{ transform: "rotate(" + -60 * i + "deg)" }}>
                <button onClick={() => select(i)} aria-pressed={selected === i}>
                  {name}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div>
        <small>Ecossistema</small>
        <h2>
          Por dentro da <em>CLICKWAVE.</em>
        </h2>
        <p>
          Explore as tecnologias que usamos neste site. Selecione um ponto na
          órbita para ver o que ele faz.
        </p>
        <div className="stackText" aria-live="polite">
          <h3>{stack[selected][0]}</h3>
          <p>{stack[selected][1]}</p>
        </div>
      </div>
    </section>
  );
}
export function Compare() {
  const [mode, select] = useState(0),
    [cut, set] = useState(48);
  return (
    <section className="block compare">
      <small>Estudo conceitual</small>
      <h2>
        Antes <em>e depois.</em>
      </h2>
      <div className="choices">
        {["Site", "Identidade visual", "Atendimento"].map((item, i) => (
          <button
            key={item}
            aria-pressed={i === mode}
            onClick={() => {
              select(i);
              set(48);
            }}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="slider">
        {[false, true].map((after) => (
          <div
            className={"side " + (after ? "after" : "before") + " kind" + mode}
            key={String(after)}
            style={after ? { clipPath: "inset(0 0 0 " + cut + "%)" } : {}}
          >
            {mode === 0 ? (
              after ? (
                <img
                  src="/forma.webp"
                  loading="lazy"
                  alt="Novo site Forma, galeria de ambientes com navegação"
                />
              ) : (
                <div className="oldSite">
                  <strong>FORMA ARQUITETURA</strong>
                  <div>INÍCIO　 |　 OBRAS　 |　 CONTATO</div>
                  <h3>Bem-vindo ao nosso site!</h3>
                  <p>
                    Conheça os projetos do nosso escritório de arquitetura e
                    interiores.
                  </p>
                  <u>Ver obras</u>
                </div>
              )
            ) : mode === 1 ? (
              <div>
                {after ? (
                  <>
                    <span>◩</span> Forma<sup>®</sup>
                  </>
                ) : (
                  <>FORMA</>
                )}
                <div>ARQUITETURA</div>
              </div>
            ) : (
              <div className="conversation">
                <b>{after ? "Atendimento automático" : "Atendimento manual"}</b>
                <span>Quero marcar uma visita.</span>
                <span>
                  {after
                    ? "Escolha um horário livre ↓"
                    : "Aguarde um atendente…"}
                </span>
                <span>
                  {after ? "14h00　 16h30　 17h00" : "Solicitação na fila"}
                </span>
              </div>
            )}
          </div>
        ))}
        <div className="divider" style={{ left: cut + "%" }}>
          <ChevronsLeftRight />
        </div>
        <span>Antes</span>
        <span>Depois</span>
        <input
          type="range"
          aria-label="Comparar antes e depois"
          value={cut}
          min="0"
          max="100"
          onChange={(e) => set(+e.target.value)}
        />
      </div>
      <p>Arraste o controle para comparar as versões.</p>
    </section>
  );
}
const options = [
  ["Sites e lojas", "Página de vendas", "Catálogo", "Pagamento online"],
  [
    "Tráfego pago",
    "Campanhas de busca",
    "Remarketing",
    "Relatório de conversão",
  ],
  ["Branding", "Logotipo", "Identidade visual", "Manual de marca"],
  [
    "Social media",
    "Planejamento editorial",
    "Vídeos curtos",
    "Gestão de comunidade",
  ],
  ["Automação e IA", "Atendimento por IA", "Integração com CRM", "Agendamento"],
  ["Sistemas", "Painel de gestão", "Área de clientes", "Integrações por API"],
];
const goals = [
  "Vender mais",
  "Captar contatos",
  "Otimizar processos",
  "Fortalecer a marca",
];
export function Quote({ phone }: { phone: string }) {
  const [picked, set] = useState([0]),
    [extras, add] = useState<string[]>([]),
    [goal, change] = useState(0);
  const features = picked.flatMap((i) => options[i].slice(1));
  const labels = picked.map((i) => options[i][0]);
  const message =
    "Olá, CLICKWAVE! Gostaria de um orçamento.\nObjetivo: " +
    goals[goal] +
    ".\nServiços: " +
    labels.join(", ") +
    ".\nFuncionalidades: " +
    (extras.join(", ") || "a definir") +
    ".\nPodemos conversar sobre prazos e valores?";
  return (
    <section id="orcamento" className="block quote">
      <small>Simulador de orçamento</small>
      <h2>
        Monte o <em>seu projeto.</em>
      </h2>
      <div className="duo">
        <div>
          <h3>01. Qual é sua prioridade?</h3>
          <div className="choices">
            {goals.map((label, i) => (
              <button
                key={label}
                aria-pressed={goal === i}
                onClick={() => change(i)}
              >
                {label}
              </button>
            ))}
          </div>
          <h3>02. Quais serviços você precisa?</h3>
          <div className="choices">
            {options.map(([label], i) => {
              const on = picked.includes(i);
              return (
                <button
                  key={label}
                  aria-pressed={on}
                  disabled={on && picked.length === 1}
                  onClick={() => {
                    set(on ? picked.filter((n) => n !== i) : [...picked, i]);
                    if (on) add(extras.filter((x) => !options[i].includes(x)));
                  }}
                >
                  {on ? <Check /> : <Plus />}
                  {label}
                </button>
              );
            })}
          </div>
          <h3>03. O que quer incluir?</h3>
          <div className="choices">
            {features.map((item) => (
              <button
                key={item}
                aria-pressed={extras.includes(item)}
                onClick={() =>
                  add(
                    extras.includes(item)
                      ? extras.filter((x) => x !== item)
                      : [...extras, item],
                  )
                }
              >
                {extras.includes(item) ? <Check /> : <Plus />}
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="panel brief">
          <div className="bundle">
            {picked.map((i) => (
              <img
                loading="lazy"
                decoding="async"
                key={i}
                src={"/s" + i + ".webp"}
                alt=""
              />
            ))}
          </div>
          <div aria-live="polite">
            <small>Seu pedido</small>
            <h3>{goals[goal]}</h3>
            <p>{labels.join(" + ")}</p>
            <p>{extras.join(" • ") || "Funcionalidades a definir"}</p>
          </div>
          <p>Preço e prazo sob consulta.</p>
          <Notice />
          <a
            className="pill primary"
            href={
              "https://wa.me/" + phone + "?text=" + encodeURIComponent(message)
            }
            target="_blank"
            rel="noopener noreferrer"
          >
            Pedir orçamento pelo WhatsApp <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}

type Story = {
  name: string;
  company: string;
  quote: string;
  result: string;
  photo: string;
  logo: string;
  video: string;
};
// Only publish material cleared by the client.
const stories: Story[] = [];
export function Testimonials() {
  if (!stories.length) return null;
  return (
    <section className="block">
      <small>Depoimentos</small>
      <h2>
        Quem <em>fez acontecer.</em>
      </h2>
      <div className="stories">
        {stories.map((s) => (
          <figure className="panel" key={s.company + s.name}>
            <img src={s.logo} alt={s.company} width="100" />
            <video
              controls
              playsInline
              preload="none"
              src={s.video}
              poster={s.photo}
            />
            <blockquote>{s.quote}</blockquote>
            <strong>{s.result}</strong>
            <figcaption>
              <img src={s.photo} alt="" width={50} />
              {s.name} • {s.company}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
