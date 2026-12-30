"use client";
import { useEffect, useRef } from "react";

// A seeded field of cubic splines forms the illuminated face of the wave.
function surface(c: HTMLCanvasElement) {
  let seed = 713;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const noise = () => rand() + rand() + rand() - 1.5;
  const ctx = c.getContext("2d")!;
  const scale = innerWidth < 700 ? 1 : 1.6;
  c.width = 1600 * scale;
  c.height = 1000 * scale;
  ctx.scale(scale, scale);
  ctx.globalCompositeOperation = "lighter";
  const colors = ["#0030ff", "#034eff", "#058eff", "#22baff", "#82efff"];
  function dot(x: number, y: number, r: number, a: number, color: string) {
    ctx.globalAlpha = Math.min(1, a);
    ctx.fillStyle = color;
    ctx.fillRect(x, y, r, r);
  }
  for (let k = 0; k < 2400; k++) {
    const x = rand() * 1600,
      y = rand() * 1000;
    dot(x, y, rand() * 1.9 + 0.3, rand() ** 3 * (x / 1200), colors[k % 5]);
  }
  for (let j = 0; j < 1450; j++) {
    const s = rand(),
      f = rand(),
      w = rand(),
      d = noise();
    const crest = 1200 + 330 * s + 35 * Math.sin(s * 13) + d * 26;
    const top = 193 + 340 * s ** 1.6 + 33 * Math.sin(s * 8) + noise() * 20;
    const start = 826 + 190 * s + noise() * 66;
    const light = rand() ** 4;
    const tone = Math.floor(rand() * 2 + 3 * light);
    const col = colors[tone];
    ctx.beginPath();
    for (let i = 0; i <= 280; i++) {
      const u = i / 280,
        t = u * 1.55,
        b = 1 - t;
      const x =
        b ** 3 * 110 +
        3 * b * b * t * (1090 + 100 * s) +
        3 * b * t * t * (crest - 470 + 110 * s) +
        t ** 3 * crest;
      const y =
        b ** 3 * start +
        3 * b * b * t * (start - 30 - 200 * s) +
        3 * b * t * t * (top - 20) +
        t ** 3 * top;
      const Y =
        y +
        (5 + 9 * w) * Math.sin(t * 14 + s * 22) +
        4 * Math.sin(t * 30 + 9 * s) +
        noise() * 0.8;
      ctx.lineTo(x, Y);
      if (rand() < 0.22) {
        const spread = (rand() ** 6 * 160 + 14) * (1 - s);
        dot(
          x + noise() * spread,
          Y + noise() * spread,
          rand() ** 4 * 2 + 0.45,
          rand() ** 3 * 0.87,
          colors[Math.min(4, tone + 1)],
        );
      }
    }
    ctx.lineWidth = 0.34 + f * 0.8;
    ctx.strokeStyle = col;
    ctx.globalAlpha = (0.055 + light * 0.48) * (0.64 + 0.36 * Math.cos(s * 65));
    ctx.stroke();
  }
}
export default function Wave({ paused }: { paused: boolean }) {
  const base = useRef<HTMLCanvasElement>(null),
    layer = useRef<HTMLCanvasElement>(null);
  const stopped = useRef(paused);
  useEffect(() => {
    stopped.current = paused;
  }, [paused]);
  useEffect(() => {
    const src = base.current!,
      canvas = layer.current!;
    surface(src);
    let disposed = false,
      cleanup = () => {};
    if (!canvas.getContext("webgl2")) return;
    import("three").then((T) => {
      if (disposed) return;
      const renderer = new T.WebGLRenderer({ canvas, alpha: true });
      const scene = new T.Scene(),
        cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 2);
      const tex = new T.CanvasTexture(src);
      const mat = new T.ShaderMaterial({
        uniforms: {
          map: { value: tex },
          time: { value: 0 },
          mouse: { value: new T.Vector2() },
        },
        vertexShader:
          "varying vec2 v; void main(){v=uv;gl_Position=vec4(position,1.);}",
        fragmentShader: `
       varying vec2 v; uniform sampler2D map; uniform float time; uniform vec2 mouse;
       void main(){
          vec2 p=v; float t=time;
          p.y+=.016*sin(v.x*9.+t)+.008*cos(v.x*19.+v.y*5.-t)+.026*mouse.y;
          p.x+=.009*sin(v.y*11.-t*.7)+.02*mouse.x;
          vec4 color=texture2D(map,p);
          color.rgb*=1.+.22*sin(30.*p.x-14.*p.y-t*3.);
          gl_FragColor=vec4(color.rgb*sqrt(color.a),color.a);
       }`,
      });
      const geo = new T.PlaneGeometry(2, 2);
      scene.add(new T.Mesh(geo, mat));
      const target = new T.Vector2();
      function move(e: PointerEvent) {
        target.set(e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5);
      }
      renderer.setSize(src.width, src.height, false);
      let frame = 0,
        last = 0;
      function draw(now: number) {
        frame = requestAnimationFrame(draw);
        if (
          (last && stopped.current) ||
          now - last < 32 ||
          canvas.getBoundingClientRect().bottom < 0
        )
          return;
        mat.uniforms.time.value += Math.min(50, now - last) * 0.00055;
        last = now;
        mat.uniforms.mouse.value.lerp(target, 0.06);
        renderer.render(scene, cam);
        src.style.opacity = "0";
      }
      draw(performance.now());
      window.addEventListener("pointermove", move);
      cleanup = () => {
        cancelAnimationFrame(frame);
        window.removeEventListener("pointermove", move);
        geo.dispose();
        mat.dispose();
        tex.dispose();
        renderer.dispose();
      };
    });
    return () => {
      disposed = true;
      cleanup();
    };
  }, []);
  return (
    <div className="wave" aria-hidden>
      <canvas ref={base} />
      <canvas ref={layer} />
    </div>
  );
}
