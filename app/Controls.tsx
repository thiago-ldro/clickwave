import { Moon, Sun, Volume2, VolumeX, Terminal, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

// Non-musical UI feedback and a low, filtered air noise. No audio before opt-in.
function soundscape() {
  const audio = new AudioContext();
  const buffer = audio.createBuffer(1, audio.sampleRate * 4, audio.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  const air = audio.createBufferSource(),
    filter = audio.createBiquadFilter(),
    volume = audio.createGain();
  air.buffer = buffer;
  air.loop = true;
  filter.type = "lowpass";
  filter.frequency.value = 325;
  volume.gain.value = 0.051;
  const pulse = audio.createOscillator(),
    depth = audio.createGain();
  pulse.frequency.value = 0.14;
  depth.gain.value = 115;
  pulse.connect(depth).connect(filter.frequency);
  pulse.start();
  air.connect(filter).connect(volume).connect(audio.destination);
  air.start();
  let last = -1;
  function effect(type: "touch" | "slide" | "click") {
    const t = audio.currentTime;
    if (t - last < 0.095) return;
    last = t;
    const length = type === "slide" ? 0.52 : type === "touch" ? 0.065 : 0.13;
    const amp = audio.createGain(),
      tone = audio.createOscillator();
    tone.frequency.setValueAtTime(
      type === "slide" ? 170 : type === "touch" ? 980 : 650,
      t,
    );
    tone.frequency.exponentialRampToValueAtTime(
      type === "slide" ? 48 : 355,
      t + length,
    );
    amp.gain.setValueAtTime(0.0001, t);
    amp.gain.exponentialRampToValueAtTime(
      type === "touch" ? 0.012 : 0.035,
      t + 0.012,
    );
    amp.gain.exponentialRampToValueAtTime(0.0001, t + length);
    tone.connect(amp).connect(audio.destination);
    tone.start(t);
    tone.stop(t + length);
  }
  const hover = (e: PointerEvent) => {
    if ((e.target as Element).closest("a,button")) effect("touch");
  };
  const click = () => effect("click");
  const observer = new IntersectionObserver(
    (items) => {
      if (items.some((item) => item.isIntersecting)) effect("slide");
    },
    { rootMargin: "-" + Math.round(innerHeight * 0.4) + "px 0px" },
  );
  document
    .querySelectorAll("main>section")
    .forEach((el) => observer.observe(el));
  document.addEventListener("pointerover", hover);
  document.addEventListener("click", click);
  const focus = () => {
    if (document.hidden) void audio.suspend();
    else void audio.resume();
  };
  document.addEventListener("visibilitychange", focus);
  focus();
  return () => {
    document.removeEventListener("pointerover", hover);
    document.removeEventListener("click", click);
    document.removeEventListener("visibilitychange", focus);
    observer.disconnect();
    void audio.close();
  };
}

export function Tools() {
  const [light, setLight] = useState(false),
    [audio, setAudio] = useState(false);
  const off = useRef<null | (() => void)>(null);
  useEffect(() => {
    let day = false;
    try {
      day = localStorage.getItem("cw-theme") === "day";
    } catch {
      /* Storage is optional. */
    }
    document.documentElement.classList.toggle("day", day);
    setLight(day);
    return () => off.current?.();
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
      <button
        aria-label={audio ? "Desativar som" : "Ativar som"}
        aria-pressed={audio}
        onClick={() => {
          if (audio) {
            off.current?.();
            off.current = null;
          } else off.current = soundscape();
          setAudio(!audio);
        }}
      >
        {audio ? (
          <>
            <Volume2 />
            <span className="eq">
              {[1, 2, 3, 4].map((i) => (
                <i key={i} style={{ animationDelay: -i * 0.36 + "s" }} />
              ))}
            </span>
          </>
        ) : (
          <VolumeX />
        )}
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
      <dialog
        ref={ref}
        className="console"
        aria-label="Terminal WAVE"
        data-lenis-prevent=""
      >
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
