import { useEffect, useRef } from "react";
import sky from "@/assets/sky/sky.webp";
import painting from "@/assets/sky/painting.webp";
import night from "@/assets/sky/night.webp";
import hand from "@/assets/sky/hand.webp";

const fragment = `
precision mediump float;
varying vec2 uv;
uniform sampler2D paper;
uniform sampler2D beneath;
uniform vec2 size;
uniform vec2 paperSize;
uniform vec2 beneathSize;
uniform float time;
uniform float opening;
uniform float nightMode;
uniform vec4 tears[18];
float noise(vec2 p) {
  vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f);
  float a=fract(sin(dot(i,vec2(127.1,311.7)))*43758.5453);
  float b=fract(sin(dot(i+vec2(1,0),vec2(127.1,311.7)))*43758.5453);
  float c=fract(sin(dot(i+vec2(0,1),vec2(127.1,311.7)))*43758.5453);
  float d=fract(sin(dot(i+vec2(1,1),vec2(127.1,311.7)))*43758.5453);
  return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
}
vec2 cover(vec2 texSize) {
  float a=size.x/size.y,b=texSize.x/texSize.y;
  return (uv-.5)*vec2(min(1.0,a/b),min(1.0,b/a))+.5;
}
void main() {
 vec2 p=(uv-.5)*vec2(size.x/size.y,1);
 float n=(noise(p*13.)-.5)*.05+(noise(p*42.)-.5)*.022+(noise(p*120.)-.5)*.006;
 float hole=.235*opening-length((p-vec2(0,-.03))*vec2(1.16,1));
 if(nightMode>.5) hole=p.x-(.6-opening*.5)*size.x/size.y+noise(p*8.)*.12;
 for(int i=0;i<18;i++) {
   float age=time-tears[i].z;
   float life=tears[i].w>.15?4.2:2.8;
   float radius=tears[i].w*smoothstep(0.,.15,age)*(1.-smoothstep(.4,life,age));
   float f=radius-distance(p,tears[i].xy);
   if(age>=0. && age<life) hole=max(hole,f);
 }
 hole+=n;
 vec3 top=texture2D(paper,cover(paperSize)+(vec2(sin(time*.05),0.)*.006)).rgb;
 vec3 bottom=texture2D(beneath,cover(beneathSize)).rgb;
 float rim=smoothstep(0.,.075,hole);
 bottom*=mix(.42,1.,rim);
 top*=1.-.13*(1.-smoothstep(-.065,-.018,hole));
 float edge=smoothstep(-.019,-.014,hole)*(1.-smoothstep(-.002,.002,hole));
 vec3 color=mix(top,bottom,smoothstep(-.002,.002,hole));
 color=mix(color,vec3(.985,.98,.965),edge);
 gl_FragColor=vec4(color,1);
}`;

export function SkyTear({ mode = "painting" }: { mode?: "painting" | "night" }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext("webgl", { alpha: false });
    if (!gl) return;
    const shaders: WebGLShader[] = [];
    function shader(type: number, source: string) {
      const item = gl!.createShader(type)!;
      gl!.shaderSource(item, source);
      gl!.compileShader(item);
      shaders.push(item);
      return item;
    }
    const program = gl.createProgram()!;
    gl.attachShader(
      program,
      shader(
        gl.VERTEX_SHADER,
        "attribute vec2 position; varying vec2 uv; void main(){uv=position*.5+.5;gl_Position=vec4(position,0,1);}",
      ),
    );
    gl.attachShader(program, shader(gl.FRAGMENT_SHADER, fragment));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      shaders.forEach((s) => gl.deleteShader(s));
      gl.deleteProgram(program);
      return;
    }
    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );
    const attribute = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(attribute);
    gl.vertexAttribPointer(attribute, 2, gl.FLOAT, false, 0, 0);
    const textures: WebGLTexture[] = [];
    let loaded = 0,
      disposed = false,
      visible = false,
      frame = 0,
      start = 0;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const trail = new Float32Array(72);
    for (let i = 0; i < 18; i++) trail[i * 4 + 2] = -100;
    let next = 0;
    const images: HTMLImageElement[] = [];
    [sky, mode === "night" ? night : painting].forEach((src, index) => {
      const image = new Image();
      images.push(image);
      image.onload = () => {
        if (disposed) return;
        const texture = gl.createTexture()!;
        textures.push(texture);
        gl.activeTexture(gl.TEXTURE0 + index);
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.uniform1i(gl.getUniformLocation(program, index ? "beneath" : "paper"), index);
        gl.uniform2f(
          gl.getUniformLocation(program, index ? "beneathSize" : "paperSize"),
          image.width,
          image.height,
        );
        loaded++;
        schedule();
      };
      image.src = src;
    });
    function draw(now: number) {
      frame = 0;
      if (disposed || loaded < 2) return;
      if (!start) start = now;
      const t = (now - start) / 1000;
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio, 1.5);
      const w = Math.round(r.width * dpr),
        h = Math.round(r.height * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl!.viewport(0, 0, w, h);
      }
      gl!.uniform2f(gl!.getUniformLocation(program, "size"), w, h);
      gl!.uniform1f(gl!.getUniformLocation(program, "time"), motion.matches ? 0 : t);
      gl!.uniform1f(
        gl!.getUniformLocation(program, "opening"),
        motion.matches ? 1 : 1 - Math.pow(1 - Math.min(1, Math.max(0, t - 0.35) / 1.5), 4),
      );
      gl!.uniform1f(gl!.getUniformLocation(program, "nightMode"), mode === "night" ? 1 : 0);
      gl!.uniform4fv(gl!.getUniformLocation(program, "tears"), trail);
      gl!.drawArrays(gl!.TRIANGLES, 0, 6);
      if (visible && !document.hidden && !motion.matches) frame = requestAnimationFrame(draw);
    }
    function schedule() {
      cancelAnimationFrame(frame);
      if (visible && !document.hidden) frame = requestAnimationFrame(draw);
    }
    function tear(event: PointerEvent) {
      if (motion.matches || !start) return;
      const r = canvas.getBoundingClientRect();
      const i = (next++ % 18) * 4;
      trail[i] = (event.clientX - r.left - r.width / 2) / r.height;
      trail[i + 1] = 0.5 - (event.clientY - r.top) / r.height;
      trail[i + 2] = (performance.now() - start) / 1000;
      trail[i + 3] = event.type === "pointerdown" ? 0.17 : 0.105;
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    observer.observe(canvas);
    const resize = new ResizeObserver(schedule);
    resize.observe(canvas);
    canvas.addEventListener("pointermove", tear);
    canvas.addEventListener("pointerdown", tear);
    motion.addEventListener("change", schedule);
    document.addEventListener("visibilitychange", schedule);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      canvas.removeEventListener("pointermove", tear);
      canvas.removeEventListener("pointerdown", tear);
      motion.removeEventListener("change", schedule);
      document.removeEventListener("visibilitychange", schedule);
      images.forEach((image) => (image.onload = null));
      textures.forEach((t) => gl.deleteTexture(t));
      gl.deleteBuffer(buffer);
      shaders.forEach((s) => gl.deleteShader(s));
      gl.deleteProgram(program);
    };
  }, [mode]);
  return (
    <div className={`sky-art sky-art-${mode}`} style={{ backgroundImage: `url(${sky})` }}>
      <canvas ref={ref} aria-hidden="true" />
      {mode === "painting" && (
        <img className="sky-hand" src={hand} alt="" aria-hidden="true" loading="lazy" />
      )}
    </div>
  );
}
