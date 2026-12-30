import { useEffect, useRef } from "react";

// The WebP is both the first paint and the texture for the interactive wave.
const surfaceVertex = `attribute vec3 position; varying vec2 v;
 void main(){v=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.);}`;
const surfaceFragment = `precision highp float;

       varying vec2 v; uniform sampler2D map; uniform float time; uniform vec2 mouse;uniform float travel,aspect;
       void main(){
          vec2 p=v; float t=time;
          vec2 delta=p-vec2(mouse.x+.5,.5-mouse.y);
          float local=exp(-dot(delta,delta)*36.);
          p+=delta*.21*local;
          p.y+=travel*(.13*sin(7.*p.x+t)+.06);
          p.y+=.016*sin(v.x*9.+t)+.008*cos(v.x*19.+v.y*5.-t)+.026*mouse.y;
          p.x+=.009*sin(v.y*11.-t*.7)+.02*mouse.x;
          vec4 color=texture2D(map,p);
          if(travel>.06){
          float warp=smoothstep(.06,.85,travel);
          vec2 center=mix(vec2(.74,.55),vec2(.5),warp);
          vec2 uv=(v-center)*vec2(aspect,1.);
          float radius=length(uv);
          float polar=atan(uv.y,uv.x)/6.283;
          vec2 tunnel=vec2(fract(polar+.14*log(.01+radius)+.08*t),
             fract(.045/(radius+.045)+travel*2.+.06*t));
          vec4 light=texture2D(map,vec2(.56+.4*tunnel.x,.2+.59*tunnel.y));
          float ring=exp(-abs(radius-.24)*13.);
          color=mix(color,light*.58+vec4(.01,.18,.55,.58)*ring,warp);
          }
          color.rgb*=1.+.22*sin(30.*p.x-14.*p.y-t*3.);
          float beam=pow(max(0.,cos(6.283*(v.x-.16*v.y)-t*2.4)),28.);
          float gloss=smoothstep(.45,.94,color.b)*(.34*beam+.25*local);
          color.rgb+=vec3(.83,.94,1.)*gloss;
          color.rgb+=vec3(.09,.21,.34)*local*color.b;
          gl_FragColor=vec4(color.rgb,clamp(max(color.r,max(color.g,color.b))*1.18,0.,1.));
       }`;
const dropsVertex = `attribute vec3 position;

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
         }`;
const dropsFragment = `precision highp float;
varying float intensity;
         void main(){
           float a=1.-smoothstep(.07,.5,distance(gl_PointCoord,vec2(.5)));
           gl_FragColor=vec4(.27,.68,1.,a*intensity);
         }`;

function layer(
  gl: WebGLRenderingContext,
  vertex: string,
  fragment: string,
  vertices: Float32Array,
  mode: number,
) {
  const program = gl.createProgram()!;
  for (const [kind, code] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(kind)!;
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const message = gl.getProgramInfoLog(program);
    gl.deleteProgram(program);
    throw Error(message || "WebGL");
  }
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
  const location = gl.getAttribLocation(program, "position");
  const [time, mouse, travel, aspect] = [
    "time",
    "mouse",
    "travel",
    "aspect",
  ].map((key) => gl.getUniformLocation(program, key));
  return {
    draw(t: number, x: number, y: number, f: number, ratio: number) {
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location, 3, gl.FLOAT, false, 0, 0);
      gl.uniform1f(time, t);
      gl.uniform2f(mouse, x, y);
      gl.uniform1f(travel, f);
      gl.uniform1f(aspect, ratio);
      gl.drawArrays(mode, 0, vertices.length / 3);
    },
    dispose() {
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}
function animate(canvas: HTMLCanvasElement, img: HTMLImageElement) {
  const gl = canvas.getContext("webgl", {
    antialias: false,
    depth: false,
    alpha: true,
  });
  if (!gl) throw Error("WebGL");
  const gate = canvas.closest<HTMLElement>(".gate")!;
  const small = innerWidth <= 700;
  canvas.width = small ? 880 : Math.min(1600, Math.max(1100, innerWidth));
  canvas.height = Math.round(canvas.width * 0.625);
  gl.viewport(0, 0, canvas.width, canvas.height);
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
  for (const key of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
    gl.texParameteri(gl.TEXTURE_2D, key, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  const field = layer(
    gl,
    surfaceVertex,
    surfaceFragment,
    new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]),
    gl.TRIANGLES,
  );
  const dots = layer(
    gl,
    dropsVertex,
    dropsFragment,
    Float32Array.from({ length: (small ? 1000 : 2600) * 3 }, () =>
      Math.random(),
    ),
    gl.POINTS,
  );
  let x = 0,
    y = 0,
    px = 0,
    py = 0,
    last = 0,
    t = 0,
    frame = 0;
  const move = (e: PointerEvent) => {
    px = e.clientX / innerWidth - 0.5;
    py = e.clientY / innerHeight - 0.5;
  };
  function draw(now: number) {
    if (!gl) return;
    frame = requestAnimationFrame(draw);
    if (now - last < (small ? 40 : 32)) return;
    const f = Number(gate.style.getPropertyValue("--portal"));
    const ratio = canvas.clientWidth / Math.max(1, canvas.clientHeight);
    t += Math.min(50, now - last) * 0.00055;
    last = now;
    x += (px - x) * 0.06;
    y += (py - y) * 0.06;
    gl.disable(gl.BLEND);
    field.draw(t, x, y, f, ratio);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    dots.draw(t, x, y, f, ratio);
    img.style.visibility = "hidden";
    canvas.style.visibility = "visible";
  }
  const observer = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    if (entry.isIntersecting) frame = requestAnimationFrame(draw);
  });
  observer.observe(canvas);
  window.addEventListener("pointermove", move);
  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    window.removeEventListener("pointermove", move);
    gl.deleteTexture(texture);
    field.dispose();
    dots.dispose();
    img.style.visibility = "";
    canvas.style.visibility = "hidden";
  };
}
export default function Wave({ paused }: { paused: boolean }) {
  const image = useRef<HTMLImageElement>(null),
    layer = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const img = image.current!,
      canvas = layer.current!,
      gate = canvas.closest(".gate")!;
    let disposed = false,
      cleanup = () => {};
    const fallback = () => {
      gate.classList.add("flat");
      img.style.visibility = "";
      canvas.style.visibility = "hidden";
    };
    const save = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection?.saveData;
    if (paused || save) {
      fallback();
      return;
    }
    gate.classList.remove("flat");
    const start = () => {
      if (disposed) return;
      try {
        cleanup = animate(canvas, img);
      } catch {
        fallback();
      }
    };
    canvas.addEventListener("webglcontextlost", fallback);
    const id = window.setTimeout(() => {
      img.decode().then(start, fallback);
    }, 220);
    return () => {
      disposed = true;
      clearTimeout(id);
      canvas.removeEventListener("webglcontextlost", fallback);
      cleanup();
    };
  }, [paused]);
  return (
    <div className="wave" aria-hidden>
      <picture>
        <source media="(max-width: 700px)" srcSet="/wave960.webp" />
        <img
          ref={image}
          alt=""
          src="/wave1600.webp"
          fetchPriority="high"
          decoding="async"
        />
      </picture>
      <canvas style={{ visibility: "hidden" }} ref={layer} />
    </div>
  );
}
