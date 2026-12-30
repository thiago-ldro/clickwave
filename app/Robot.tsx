import { useEffect, useRef } from "react";
export function Robot({ paused }: { paused: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null),
    stop = useRef(paused);
  useEffect(() => {
    stop.current = paused;
  }, [paused]);
  useEffect(() => {
    const canvas = ref.current!;
    let dead = false,
      dispose = () => {};
    if (!canvas.getContext("webgl2", { alpha: true, antialias: true })) return;
    Promise.all([
      import("three"),
      import("three/examples/jsm/geometries/RoundedBoxGeometry.js"),
      import("three/examples/jsm/environments/RoomEnvironment.js"),
    ]).then(([T, { RoundedBoxGeometry }, { RoomEnvironment }]) => {
      if (dead) return;
      const renderer = new T.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
      });
      const scene = new T.Scene(),
        camera = new T.PerspectiveCamera(29, 1, 0.1, 30);
      camera.position.set(0, 0.12, 9.2);
      camera.lookAt(0, 0, 0);
      const studio = new RoomEnvironment(),
        pmrem = new T.PMREMGenerator(renderer);
      const env = pmrem.fromScene(studio, 0.04);
      scene.environment = env.texture;
      scene.environmentIntensity = 1.25;
      studio.dispose();
      pmrem.dispose();
      const skin = (color: number, metalness: number, roughness: number) =>
        new T.MeshStandardMaterial({ color, metalness, roughness });
      const shell = skin(0xd8e8ff, 0.92, 0.22),
        dark = skin(0x0b1328, 0.93, 0.27),
        visor = skin(0x01040d, 0.56, 0.18),
        blue = skin(0x004bff, 0.7, 0.2);
      const led = new T.MeshBasicMaterial({ color: 0x6deeff });
      const body = new T.Group(),
        head = new T.Group();
      scene.add(body);
      body.add(head);
      head.position.y = 0.62;
      function mesh(
        parent: import("three").Group,
        g: import("three").BufferGeometry,
        m: import("three").Material,
        x: number,
        y: number,
        z: number,
      ) {
        const o = new T.Mesh(g, m);
        o.position.set(x, y, z);
        parent.add(o);
        return o;
      }
      const box = (w: number, h: number, d: number, r: number) =>
        new RoundedBoxGeometry(w, h, d, 6, r);
      const eyes: import("three").Mesh[] = [],
        arms: import("three").Mesh[] = [];
      mesh(head, box(2.69, 1.91, 1.9, 0.78), shell, 0, 0, 0);
      mesh(head, box(2.55, 1.7, 1.83, 0.71), dark, 0, -0.036, 0.105);
      mesh(head, box(2.48, 1.62, 1.86, 0.69), visor, 0, -0.044, 0.134);
      for (const s of [-1, 1]) {
        const ear = mesh(
          head,
          new T.CylinderGeometry(0.43, 0.43, 0.23, 48),
          dark,
          1.35 * s,
          0,
          -0.05,
        );
        ear.rotation.z = Math.PI / 2;
        mesh(
          head,
          new T.CylinderGeometry(0.35, 0.35, 0.18, 48),
          shell,
          1.46 * s,
          0,
          -0.05,
        ).rotation.z = Math.PI / 2;
        mesh(
          head,
          new T.TorusGeometry(0.253, 0.028, 12, 60),
          led,
          1.56 * s,
          0,
          -0.05,
        ).rotation.y = Math.PI / 2;
        const eye = mesh(
          head,
          box(0.191, 0.475, 0.082, 0.093),
          led,
          s * 0.457,
          -0.03,
          1.056,
        );
        eyes.push(eye);
        const hand = mesh(
          body,
          box(0.42, 0.94, 0.59, 0.21),
          shell,
          s * 0.85,
          -0.78,
          0,
        );
        arms.push(hand);
        mesh(
          body,
          new T.SphereGeometry(0.218, 26, 22),
          dark,
          s * 0.684,
          -0.56,
          0,
        );
      }
      const halo = document.createElement("canvas");
      halo.width = halo.height = 128;
      const c = halo.getContext("2d")!,
        g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
      g.addColorStop(0, "#1bdfffcc");
      g.addColorStop(0.35, "#009dffaa");
      g.addColorStop(1, "#004cff00");
      c.fillStyle = g;
      c.fillRect(0, 0, 128, 128);
      const map = new T.CanvasTexture(halo),
        light = new T.SpriteMaterial({
          map,
          transparent: true,
          blending: T.AdditiveBlending,
          depthWrite: false,
        });
      for (const eye of eyes) {
        const glow = new T.Sprite(light);
        glow.scale.set(0.77, 1.15, 1);
        glow.position.z = 0.05;
        eye.add(glow);
      }
      mesh(
        body,
        new T.CylinderGeometry(0.39, 0.32, 0.46, 40),
        dark,
        0,
        -0.37,
        0,
      );
      const torso = mesh(
        body,
        new T.SphereGeometry(0.74, 55, 42),
        shell,
        0,
        -0.92,
        0,
      );
      torso.scale.set(0.89, 1, 0.84);
      mesh(
        body,
        new T.CylinderGeometry(0.45, 0.31, 0.27, 50),
        dark,
        0,
        -1.49,
        0,
      );
      mesh(
        body,
        new T.TorusGeometry(0.32, 0.026, 16, 48),
        led,
        0,
        -1.63,
        0,
      ).rotation.x = Math.PI / 2;
      mesh(
        body,
        new T.CylinderGeometry(0.28, 0.18, 0.11, 40),
        blue,
        0,
        -1.66,
        0,
      );
      const thruster = new T.Sprite(light);
      body.add(thruster);
      thruster.position.set(0, -1.71, 0.13);
      thruster.scale.set(1.6, 0.7, 1);
      const badge = mesh(
        body,
        new T.CylinderGeometry(0.267, 0.26, 0.088, 48),
        dark,
        0,
        -0.89,
        0.59,
      );
      badge.rotation.x = Math.PI / 2;
      for (let i = -1; i <= 1; i++)
        mesh(
          body,
          box(0.058, i === 0 ? 0.308 : 0.196, 0.043, 0.027),
          led,
          0.092 * i,
          -0.89,
          0.646,
        ).rotation.z = -0.41;
      const key = new T.DirectionalLight(0xeffaff, 2.2),
        rim = new T.DirectionalLight(0x087aff, 8);
      key.position.set(-4, 6, 6);
      rim.position.set(4, -2, -3);
      scene.add(key, rim);
      const pointer = new T.Vector2(-0.52, 0.04);
      const move = (e: PointerEvent) => {
        const r = canvas.getBoundingClientRect();
        pointer.set(
          Math.max(
            -1,
            Math.min(1, (e.clientX - r.left - r.width / 2) / r.width),
          ),
          Math.max(
            -1,
            Math.min(1, (e.clientY - r.top - r.height / 2) / r.height),
          ),
        );
      };
      let last = -1,
        frame = 0,
        time = 0,
        visible = true;
      const observer = new IntersectionObserver(
        ([e]) => (visible = e.isIntersecting),
      );
      observer.observe(canvas);
      renderer.setSize(
        innerWidth > 700 ? 750 : 520,
        innerWidth > 700 ? 750 : 520,
        false,
      );
      body.rotation.y = -0.22;
      function animate(now: number) {
        frame = requestAnimationFrame(animate);
        if (!visible || now - last < 33 || (last > 0 && stop.current)) return;
        time += Math.min(50, now - last) / 1000;
        last = now;
        body.position.y = Math.sin(time * 1.8) * 0.103;
        body.rotation.z = -0.085 + 0.04 * Math.sin(time);
        head.rotation.y += (pointer.x * 0.52 + 0.12 - head.rotation.y) * 0.12;
        head.rotation.x +=
          (pointer.y * 0.34 + 0.032 * Math.sin(time * 2) - head.rotation.x) *
          0.12;
        head.rotation.z = 0.095 * Math.cos(time * 1.1);
        for (const eye of eyes)
          eye.scale.y =
            1 - 0.94 * Math.exp(-(((time % 4.7) - 3.7) ** 2) / 0.007);
        arms[0].rotation.z = -0.52 + 0.12 * Math.cos(time * 2);
        arms[1].rotation.z = 0.53 + 0.12 * Math.sin(time * 2);
        renderer.render(scene, camera);
        canvas.style.opacity = "1";
        canvas.parentElement!.classList.add("live");
      }
      window.addEventListener("pointermove", move);
      frame = requestAnimationFrame(animate);
      dispose = () => {
        observer.disconnect();
        cancelAnimationFrame(frame);
        window.removeEventListener("pointermove", move);
        body.traverse((o) => {
          if (o instanceof T.Mesh) o.geometry.dispose();
        });
        for (const a of [
          shell,
          dark,
          visor,
          blue,
          led,
          light,
          map,
          env,
          renderer,
        ])
          a.dispose();
      };
    });
    return () => {
      dead = true;
      dispose();
    };
  }, []);
  return (
    <a
      className="robot"
      href="#automacao"
      aria-label="Conheça o Wave e teste a automação"
    >
      <canvas ref={ref} />
    </a>
  );
}
