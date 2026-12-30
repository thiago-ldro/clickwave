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
    if (!canvas.getContext("webgl2")) {
      canvas.closest(".gate")?.classList.add("flat");
      return;
    }
    import("three").then((T) => {
      if (disposed) return;
      const renderer = new T.WebGLRenderer({ canvas, alpha: true });
      const scene = new T.Scene(),
        cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 2);
      const tex = new T.CanvasTexture(src);
      const mat = new T.ShaderMaterial({
        uniforms: {
          aspect: { value: 1 },
          map: { value: tex },
          time: { value: 0 },
          mouse: { value: new T.Vector2() },
          travel: { value: 0 },
        },
        vertexShader:
          "varying vec2 v; void main(){v=uv;gl_Position=vec4(position,1.);}",
        fragmentShader: `
       varying vec2 v; uniform sampler2D map; uniform float time; uniform vec2 mouse;uniform float travel,aspect;
       void main(){
          vec2 p=v; float t=time;
          vec2 delta=p-vec2(mouse.x+.5,.5-mouse.y);
          float local=exp(-dot(delta,delta)*36.);
          p+=delta*.21*local;
          p.y+=travel*(.13*sin(7.*p.x+t)+.06);
          p.y+=.016*sin(v.x*9.+t)+.008*cos(v.x*19.+v.y*5.-t)+.026*mouse.y;
          p.x+=.009*sin(v.y*11.-t*.7)+.02*mouse.x;
          float warp=smoothstep(.06,.85,travel);
          vec2 center=mix(vec2(.74,.55),vec2(.5),warp);
          vec2 uv=(v-center)*vec2(aspect,1.);
          float radius=length(uv);
          float polar=atan(uv.y,uv.x)/6.283;
          vec2 tunnel=vec2(fract(polar+.14*log(.01+radius)+.08*t),
             fract(.045/(radius+.045)+travel*2.+.06*t));
          vec4 color=texture2D(map,p);
          vec4 light=texture2D(map,vec2(.56+.4*tunnel.x,.2+.59*tunnel.y));
          float ring=exp(-abs(radius-.24)*13.);
          color=mix(color,light*.58+vec4(.01,.18,.55,.58)*ring,warp);
          color.rgb*=1.+.22*sin(30.*p.x-14.*p.y-t*3.);
          float beam=pow(max(0.,cos(6.283*(v.x-.16*v.y)-t*2.4)),28.);
          float gloss=smoothstep(.45,.94,color.b)*(.34*beam+.25*local);
          color.rgb+=vec3(.83,.94,1.)*gloss;
          color.rgb+=vec3(.09,.21,.34)*local*color.a;
          gl_FragColor=vec4(color.rgb*sqrt(color.a),color.a);
       }`,
      });
      const geo = new T.PlaneGeometry(2, 2);
      scene.add(new T.Mesh(geo, mat));
      // Suspended droplets projected through a perspective divide, with depth parallax.
      const count = innerWidth < 700 ? 1400 : 3400;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        positions[3 * i] = Math.random();
        positions[3 * i + 1] = Math.random();
        positions[3 * i + 2] = Math.random();
      }
      const spray = new T.BufferGeometry();
      spray.setAttribute("position", new T.BufferAttribute(positions, 3));
      const shine = new T.ShaderMaterial({
        uniforms: mat.uniforms,
        transparent: true,
        depthTest: false,
        blending: T.AdditiveBlending,
        vertexShader: `
         uniform float time,travel,aspect;uniform vec2 mouse; varying float intensity;
         void main(){
           float depth=.75+.5*position.z;
           float x=fract(position.x+.019*time/depth);
           float y=.125+.62*smoothstep(.33,.78,x)-.16*smoothstep(.78,1.,x);
           y+=(position.y-.5)*(.34+.5*position.z)+.03*sin(time+12.*x);
           y-=travel*(.13*sin(7.*x+time)+.06);
           vec2 q=vec2(x,y);
           vec2 dir=q-vec2(mouse.x+.5,.5-mouse.y);
           q+=dir*.84*exp(-40.*dot(dir,dir));
           q+=vec2(mouse.x,-mouse.y)*.053*(depth-1.);
           intensity=smoothstep(.36,.7,x)*(.48+.45*sin(time*3.+position.z*120.));
           gl_Position=vec4((q*2.-1.)/depth,0.,1.);
           float warp=smoothstep(.05,.72,travel);
           float a=position.x*6.283+travel*1.8+position.y;
           float z=fract(position.z-1.7*travel-.09*time);
           vec2 ring=vec2(cos(a)/aspect,sin(a))*(.09+position.y*.13)/(.07+z);
           gl_Position.xy=mix(gl_Position.xy,ring,warp);
           intensity=mix(intensity,(1.-z)*.94,warp);
           gl_PointSize=mix((1.7+4.*pow(position.y,9.))/depth,1.+.65/(z+.08),warp);
         }`,
        fragmentShader: `varying float intensity;
         void main(){
           float a=1.-smoothstep(.07,.5,distance(gl_PointCoord,vec2(.5)));
           gl_FragColor=vec4(.27,.68,1.,a*intensity);
         }`,
      });
      const particles = new T.Points(spray, shine);
      particles.frustumCulled = false;
      scene.add(particles);
      const gate = canvas.closest<HTMLElement>(".gate")!;
      const target = new T.Vector2();
      function move(e: PointerEvent) {
        target.set(e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5);
      }
      renderer.setSize(
        innerWidth < 700 ? 1152 : 1792,
        innerWidth < 700 ? 720 : 1120,
        false,
      );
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
        mat.uniforms.aspect.value =
          canvas.clientWidth / Math.max(1, canvas.clientHeight);
        mat.uniforms.time.value += Math.min(50, now - last) * 0.00055;
        last = now;
        mat.uniforms.mouse.value.lerp(target, 0.06);
        mat.uniforms.travel.value = stopped.current
          ? 0
          : Number(gate.style.getPropertyValue("--portal"));
        renderer.render(scene, cam);
        src.style.opacity = "0";
      }
      draw(performance.now());
      window.addEventListener("pointermove", move);
      cleanup = () => {
        cancelAnimationFrame(frame);
        window.removeEventListener("pointermove", move);
        spray.dispose();
        shine.dispose();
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
