import { Moon, Sun, Terminal, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function Tools() {
  const [light, setLight] = useState(false);
  useEffect(() => {
    let day = false;
    try {
      day = localStorage.getItem("cw-theme") === "day";
    } catch {
      /* Storage is optional. */
    }
    document.documentElement.classList.toggle("day", day);
    setLight(day);
  }, []);
  function theme(e: React.MouseEvent) {
    const html = document.documentElement;
    html.style.setProperty("--origin", e.clientX + "px " + e.clientY + "px");
    const toggle = () => {
      html.classList.toggle("day", !light);
      setLight(!light);
      try {
        localStorage.setItem("cw-theme", light ? "night" : "day");
      } catch {
        /* Keep the in-memory selection. */
      }
    };
    if (document.startViewTransition && !document.querySelector(".paused"))
      document.startViewTransition(toggle);
    else toggle();
  }
  return (
    <div className="tools">
      <button
        aria-label={light ? "Usar tema escuro" : "Usar tema claro"}
        onClick={theme}
      >
        {light ? <Moon /> : <Sun />}
      </button>
    </div>
  );
}

export function Console({ paused }: { paused: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [output, set] = useState("Digite ajuda para ver os comandos.");
  function command(input: string) {
    const word = input.trim().toLowerCase();
    if (word === "wave" || word === "neon") {
      const on = document.documentElement.classList.toggle("neon");
      set(
        "Neon " +
          (on ? "ativado" : "desativado") +
          ". Digite ajuda para ver os comandos.",
      );
    } else if (word === "ajuda")
      set(
        "wave • alternar neon\nlogo • reconstruir símbolo\ndemo • ver automação\norçamento • montar pedido\nsair • fechar",
      );
    else if (word === "logo") {
      if (paused) {
        set("Ative as animações na abertura.");
        return;
      }
      ref.current?.close();
      document.querySelectorAll("header .logo path").forEach((el, i) =>
        el.animate(
          [
            { transform: "none" },
            {
              transform:
                "translate(" +
                (i - 1) * 26 +
                "px, " +
                (i === 1 ? 24 : -16) +
                "px) rotate(36deg)",
              opacity: 0.3,
            },
            { transform: "none" },
          ],
          { duration: 1100, delay: i * 80 },
        ),
      );
    } else if (["demo", "orçamento", "orcamento", "sair"].includes(word)) {
      ref.current?.close();
      if (word !== "sair")
        document
          .getElementById(word === "demo" ? "automacao" : "orcamento")
          ?.scrollIntoView();
    } else set("Comando desconhecido. Digite ajuda.");
  }
  useEffect(() => {
    let typed = "";
    function press(e: KeyboardEvent) {
      if (
        e.ctrlKey ||
        e.altKey ||
        e.metaKey ||
        document.querySelector("dialog[open]") ||
        (e.target as Element).closest("input,select,textarea,[contenteditable]")
      ) {
        typed = "";
        return;
      }
      typed = (typed + e.key.toLowerCase()).slice(-4);
      if (typed === "wave") {
        typed = "";
        e.preventDefault();
        ref.current?.showModal();
        ref.current?.querySelector("input")?.focus();
        command("wave");
      }
    }
    const spark = (e: MouseEvent) => {
      if (paused || !e.detail || document.querySelector("dialog[open]")) return;
      for (let i = 0; i < 10; i++) {
        const dot = document.createElement("i");
        dot.className = "spark";
        dot.style.left = e.clientX + "px";
        dot.style.top = e.clientY + "px";
        document.body.append(dot);
        const r = 20 + Math.random() * 36,
          a = i * 0.6283;
        const fx = dot.animate(
          [
            { transform: "none" },
            {
              transform:
                "translate(" +
                Math.cos(a) * r +
                "px," +
                Math.sin(a) * r +
                "px) scale(.3)",
              opacity: 0,
            },
          ],
          { duration: 540, easing: "ease-out" },
        );
        fx.onfinish = () => dot.remove();
      }
    };
    document.addEventListener("keydown", press);
    document.addEventListener("click", spark);
    return () => {
      document.removeEventListener("keydown", press);
      document.removeEventListener("click", spark);
    };
  }, [paused]);
  return (
    <>
      <button
        className="round"
        title="Terminal WAVE"
        aria-label="Terminal WAVE"
        onClick={() => {
          ref.current?.showModal();
          ref.current?.querySelector("input")?.focus();
        }}
      >
        <Terminal size={18} />
      </button>
      <dialog ref={ref} className="console" aria-label="Terminal WAVE">
        <div className="inner">
          <button
            className="round close"
            aria-label="Fechar terminal"
            onClick={() => ref.current?.close()}
          >
            <X />
          </button>
          <small>WAVE / Terminal</small>
          <pre aria-live="polite">{output}</pre>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              command(String(new FormData(e.currentTarget).get("cmd")));
              e.currentTarget.reset();
            }}
          >
            <input
              name="cmd"
              aria-label="Comando"
              autoComplete="off"
              placeholder="> ajuda"
            />
            <button className="round" aria-label="Executar">
              ↵
            </button>
          </form>
        </div>
      </dialog>
    </>
  );
}
