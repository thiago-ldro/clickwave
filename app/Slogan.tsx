import { useEffect, useRef, useState } from "react";

const slogans = [
  ["CRIAMOS O", "PRÓXIMO NÍVEL", "DO DIGITAL."],
  ["SUA MARCA", "EM OUTRA", "FREQUÊNCIA."],
  ["A PRÓXIMA", "ONDA É", "DIGITAL."],
];

export function Slogan({ paused }: { paused: boolean }) {
  const root = useRef<HTMLHeadingElement>(null);
  const [state, set] = useState({
    index: 0,
    length: slogans[0].join("").length,
  });
  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    let timer = 0,
      visible = false,
      index = 0,
      length = slogans[0].join("").length,
      erasing = true;
    function schedule() {
      clearTimeout(timer);
      if (!visible || document.hidden) return;
      const rest = length === slogans[index].join("").length;
      timer = window.setTimeout(
        () => {
          length += erasing ? -1 : 1;
          if (length === 0) {
            index = (index + 1) % slogans.length;
            erasing = false;
          } else if (length === slogans[index].join("").length) erasing = true;
          set({ index, length });
          schedule();
        },
        rest ? 3300 : erasing ? 32 : length === 0 ? 150 : 66,
      );
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    observer.observe(root.current!);
    document.addEventListener("visibilitychange", schedule);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [paused]);
  const lines = slogans[paused ? 0 : state.index];
  let remaining = paused ? Infinity : state.length;
  return (
    <h1 ref={root} className="slogan" aria-label={slogans[0].join(" ")}>
      {lines.map((line, i) => {
        const count = Math.max(0, remaining);
        const cursor =
          !paused &&
          remaining >= 0 &&
          remaining <= line.length &&
          (i === 0 || remaining > 0);
        remaining -= line.length;
        const value = line.slice(0, count);
        return (
          <span key={i} aria-hidden="true">
            {i === 2 ? <em>{value}</em> : value}
            {cursor && <i />}
          </span>
        );
      })}
    </h1>
  );
}
