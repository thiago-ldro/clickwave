import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const rad = Math.PI / 180;
const hubs = [
  [-46.63, -23.55],
  [-74, 40.71],
  [-9.14, 38.72],
  [2.35, 48.86],
  [28, -26],
  [-99, 19],
  [139, 35],
  [151, -33],
  [55, 25],
  [103, 1],
];
export function Globe({ paused }: { paused: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const angle = useRef(0.67),
    hold = useRef<number | null>(null);
  useEffect(() => {
    const canvas = ref.current!,
      ctx = canvas.getContext("2d")!;
    const img = new Image();
    let frame = 0,
      visible = false,
      prev = 0,
      last = -1,
      time = 0;
    const cloud: number[][] = [];
    let redraw = () => {};
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        if (!img.src) img.src = "/map.png";
        else redraw();
      } else cancelAnimationFrame(frame);
    });
    observer.observe(canvas);
    img.onload = () => {
      const tmp = document.createElement("canvas");
      tmp.width = 720;
      tmp.height = 360;
      const map = tmp.getContext("2d")!;
      map.drawImage(img, 0, 0);
      const pixels = map.getImageData(0, 0, 720, 360).data;
      for (let lat = -88; lat < 88; lat += 1.46) {
        const r = Math.cos(lat * rad);
        for (let lon = -180; lon < 180; lon += 1.46 / r) {
          if (
            pixels[
              4 *
                (Math.floor((90 - lat) * 2) * 720 + Math.floor((lon + 180) * 2))
            ]
          )
            cloud.push([lon * rad, r, Math.sin(lat * rad)]);
        }
      }
      function draw(now: number) {
        if (!visible) return;
        frame = requestAnimationFrame(draw);
        if (now - prev < 33 || (paused && last === angle.current))
          return;
        const delta = Math.min(48, now - prev);
        prev = now;
        if (!paused) {
          time += delta * 0.00027;
          if (hold.current === null) angle.current -= delta * 0.000065;
        }
        last = angle.current;
        ctx.clearRect(0, 0, 900, 900);
        ctx.save();
        ctx.translate(450, 450);
        const R = 342;
        const bg = ctx.createRadialGradient(-70, -75, 40, 0, 0, R);
        ["#020918", "#031633", "#063385", "#187bff", "#a6eeff"].forEach(
          (c, i) => bg.addColorStop([0, 0.68, 0.95, 0.991, 1][i], c),
        );
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.arc(0, 0, R, 0, Math.PI * 2);
        ctx.fill();
        function project(lon: number, r: number, y: number) {
          const x = r * Math.sin(lon + last),
            z = r * Math.cos(lon + last);
          return [x * R, (-y * 0.985 + z * 0.173) * R, z * 0.985 + y * 0.173];
        }
        ctx.fillStyle = "#60baff";
        for (const v of cloud) {
          const [x, y, z] = project(v[0], v[1], v[2]);
          if (z <= 0) continue;
          ctx.globalAlpha = 0.32 + z * 0.68;
          ctx.fillRect(x - 1.7, y - 1.7, 3.6, 3.6);
        }
        ctx.globalAlpha = 1;
        const cities = hubs.map(([lon, lat]) =>
          project(lon * rad, Math.cos(lat * rad), Math.sin(lat * rad)),
        );
        cities.forEach(([x, y, z], i) => {
          if (z < 0) return;
          const [a, b, d] = cities[i < 5 ? 0 : i - 1];
          if (d > 0 && i) {
            const cx = (x + a) * 0.7,
              cy = (y + b) * 0.5 - Math.hypot(x - a, y - b) * 0.36;
            ctx.strokeStyle = "#8cdeffad";
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(a, b);
            ctx.quadraticCurveTo(cx, cy, x, y);
            ctx.stroke();
            const u = (time + i * 0.27) % 1,
              v = 1 - u;
            ctx.fillStyle = "white";
            ctx.beginPath();
            ctx.arc(
              a * v * v + 2 * u * v * cx + x * u * u,
              b * v * v + 2 * u * v * cy + y * u * u,
              3,
              0,
              7,
            );
            ctx.fill();
          }
          ctx.shadowBlur = 15;
          ctx.shadowColor = "cyan";
          ctx.fillStyle = "white";
          ctx.beginPath();
          ctx.arc(x, y, 5, 0, 7);
          ctx.fill();
          ctx.shadowBlur = 0;
        });
        ctx.restore();
      }
      redraw = () => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(draw);
      };
      redraw();
    };

    return () => {
      img.onload = null;
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [paused]);
  return (
    <section className="world block">
      <div>
        <small>Conexões</small>
        <h2 className="reveal">
          Sem fronteiras
          <br />
          para o <em>digital.</em>
        </h2>
        <p>
          De onde você estiver, acompanhe cada etapa do seu projeto com a nossa
          equipe, da primeira conversa ao lançamento.
        </p>
        <div className="flex items-center gap-3 mt-7">
          <button
            className="round"
            aria-label="Girar à esquerda"
            onClick={() => (angle.current -= 0.55)}
          >
            <ChevronLeft />
          </button>
          <button
            className="round"
            aria-label="Girar à direita"
            onClick={() => (angle.current += 0.55)}
          >
            <ChevronRight />
          </button>
          <span>Gire o globo</span>
        </div>
      </div>
      <canvas
        width="900"
        height="900"
        ref={ref}
        aria-label="Globo interativo com rotas ilustrativas"
        onPointerDown={(e) => {
          hold.current = e.clientX;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (hold.current !== null) {
            angle.current +=
              ((e.clientX - hold.current) * 3) / e.currentTarget.clientWidth;
            hold.current = e.clientX;
          }
        }}
        onLostPointerCapture={() => (hold.current = null)}
      />
    </section>
  );
}
