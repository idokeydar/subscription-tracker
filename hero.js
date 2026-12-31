// Draws the desk photo with WebGL: steam over the coffee, a lamp that follows the pointer and
// a slow push-in while scrolling. The plain photo stays underneath, so without WebGL
// the page looks the same, only still.
(() => {
  const photo = document.getElementById("photo");
  const hero = photo.parentElement;
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
  if (!gl) return;

  const VERTEX = `
    attribute vec2 corner;
    varying vec2 screen;
    void main() { screen = vec2(corner.x, -corner.y) * 0.5 + 0.5; gl_Position = vec4(corner, 0.0, 1.0); }`;

  // Positions are parts of the photo: 0,0 is its top left and 1,1 its bottom right.
  const FRAGMENT = `
    precision highp float;
    varying vec2 screen;
    uniform sampler2D photo;
    uniform vec2 scale, offset, pointer;
    uniform float time, scroll, lamp;
    const vec2 CUP = vec2(0.70, 0.815);

    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float noise(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
    }
    float clouds(vec2 p) { return noise(p) * 0.55 + noise(p * 2.1 + 7.0) * 0.3 + noise(p * 4.3 + 3.0) * 0.15; }

    void main() {
      vec2 at = screen * scale + offset;
      at = mix(at, CUP, scroll * 0.14);
      vec3 color = texture2D(photo, at).rgb;

      vec2 away = (at - pointer) * vec2(1.667, 1.0);
      color *= 1.0 + lamp * 1.1 * exp(-dot(away, away) * 14.0);
      color += lamp * vec3(0.045, 0.024, 0.008) * exp(-dot(away, away) * 9.0);

      float height = (CUP.y - at.y) / 0.42;
      if (height > 0.0 && height < 1.0) {
        float sway = (clouds(vec2(height * 3.0 - time * 0.22, time * 0.05)) - 0.5) * 0.12 * height;
        float across = (at.x - CUP.x - sway) / (0.026 + 0.05 * height);
        float wisps = clouds(vec2(across * 1.6 + 5.0, height * 5.0 + time * 0.38));
        float steam = smoothstep(0.42, 0.8, wisps) * exp(-across * across * 1.6);
        steam *= smoothstep(0.0, 0.12, height) * pow(1.0 - height, 1.5);
        color += vec3(1.0, 0.86, 0.7) * steam * 0.34;
      }
      gl_FragColor = vec4(color, 1.0);
    }`;

  function compile(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return shader;
  }
  const program = gl.createProgram();
  gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, "corner");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
  const uniform = (name) => gl.getUniformLocation(program, name);
  const [scale, offset, pointer, time, scroll, lamp] = ["scale", "offset", "pointer", "time", "scroll", "lamp"].map(uniform);

  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let crop = { sx: 1, sy: 1, ox: 0, oy: 0 };
  let target = { x: 0.2, y: 0.85, lamp: 0 };
  let light = { ...target };
  let visible = true;
  let frame = 0;
  let last = 0;

  // The same crop as "object-fit: cover", so the canvas lines up with the photo under it.
  function resize() {
    const { width, height } = hero.getBoundingClientRect();
    const density = Math.min(devicePixelRatio, 1.5);
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
    gl.viewport(0, 0, canvas.width, canvas.height);
    const zoom = Math.max(width / photo.naturalWidth, height / photo.naturalHeight);
    const sx = width / (photo.naturalWidth * zoom);
    const sy = height / (photo.naturalHeight * zoom);
    const [px, py] = getComputedStyle(photo).objectPosition.split(" ").map((value) => parseFloat(value) / 100);
    crop = { sx, sy, ox: (1 - sx) * px, oy: (1 - sy) * py };
    draw(last);
  }

  function draw(now) {
    for (const key in light) light[key] += (target[key] - light[key]) * 0.08;
    gl.uniform2f(scale, crop.sx, crop.sy);
    gl.uniform2f(offset, crop.ox, crop.oy);
    gl.uniform2f(pointer, light.x, light.y);
    gl.uniform1f(lamp, light.lamp);
    gl.uniform1f(time, calm.matches ? 12 : (now / 1000) % 3600);
    gl.uniform1f(scroll, calm.matches ? 0 : Math.min(1, scrollY / hero.offsetHeight));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function loop(now) {
    frame = 0;
    if (!visible || document.hidden) return;
    if (now - last > 30) { // about 30 frames a second is enough for steam
      last = now;
      draw(now);
    }
    // With animations turned off, it only draws while the lamp is catching up with the pointer.
    const moving = Object.keys(light).some((key) => Math.abs(target[key] - light[key]) > 0.002);
    if (!calm.matches || moving) start();
  }
  function start() { frame ||= requestAnimationFrame(loop); }

  function begin() {
    try {
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, photo);
    } catch {
      return; // the photo is still there
    }
    for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    canvas.className = "photo";
    canvas.setAttribute("aria-hidden", "true");
    photo.after(canvas);
    new ResizeObserver(resize).observe(hero);
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    }).observe(hero);
    document.addEventListener("visibilitychange", start);
    calm.addEventListener("change", start);
    hero.addEventListener("pointermove", (event) => {
      const box = hero.getBoundingClientRect();
      target = {
        x: ((event.clientX - box.left) / box.width) * crop.sx + crop.ox,
        y: ((event.clientY - box.top) / box.height) * crop.sy + crop.oy,
        lamp: 1,
      };
      start();
    });
    hero.addEventListener("pointerleave", () => { target = { ...target, lamp: 0 }; start(); });
    canvas.addEventListener("webglcontextlost", () => canvas.remove());
  }
  if (photo.complete && photo.naturalWidth) begin();
  else photo.addEventListener("load", begin, { once: true });
})();
