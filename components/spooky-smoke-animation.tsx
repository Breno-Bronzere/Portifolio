"use client";

import { useEffect, useRef } from "react";

// --- FRAGMENT SHADER ---
// Recebe `u_color` como uniform para tingir os destaques da fumaça
// com a cor passada pelo componente.
const fragmentShaderSource = `#version 300 es
precision highp float;
out vec4 O;
uniform float time;
uniform vec2 resolution;
uniform vec3 u_color;
uniform float u_intensity;

#define FC gl_FragCoord.xy
#define R resolution
#define T (time+660.)

float rnd(vec2 p){p=fract(p*vec2(12.9898,78.233));p+=dot(p,p+34.56);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);return mix(mix(rnd(i),rnd(i+vec2(1,0)),u.x),mix(rnd(i+vec2(0,1)),rnd(i+1.),u.x),u.y);}
float fbm(vec2 p){float t=.0,a=1.;for(int i=0;i<5;i++){t+=a*noise(p);p*=mat2(1,-1.2,.2,1.2)*2.;a*=.5;}return t;}

void main(){
  vec2 uv=(FC-.5*R)/R.y;
  vec3 col=vec3(1);
  uv.x+=.25;
  uv*=vec2(2,1);

  float n=fbm(uv*.28-vec2(T*.01,0));
  n=noise(uv*3.+n*2.);

  col.r-=fbm(uv+vec2(0,T*.015)+n);
  col.g-=fbm(uv*1.003+vec2(0,T*.015)+n+.003);
  col.b-=fbm(uv*1.006+vec2(0,T*.015)+n+.006);

  // "col" parte de branco (1,1,1) e o ruído subtrai valores dele,
  // ficando mais escuro onde a fumaça é mais densa.
  float raw = clamp(1.0 - dot(col, vec3(.21,.71,.07)), 0.0, 1.0);

  // pow() empurra a maior parte da tela pra perto de zero (fundo limpo)
  // e só deixa a intensidade subir nas zonas de pico do ruído.
  // u_intensity controla o teto máximo de quanto a fumaça pode escurecer/tingir.
  float intensity = pow(raw, 2.2) * u_intensity;

  // Saída em alfa pré-multiplicado, sobre o fundo da página.
  float a = clamp(intensity * min(time*.1,1.), 0.0, 1.0);
  O=vec4(u_color*a, a);
}`;

const vertexShaderSource = `#version 300 es
precision highp float;
in vec4 position;
void main(){gl_Position=position;}`;

// Fração da resolução da janela usada para desenhar (sem levar em conta o devicePixelRatio).
const ESCALA = 0.33;
// A fumaça anda devagar: 30 quadros por segundo bastam e liberam metade do trabalho.
const INTERVALO_QUADRO = 1000 / 30;

// --- RENDERER ---
class Renderer {
  private readonly vertexSrc = vertexShaderSource;
  private readonly vertices = [-1, 1, -1, -1, 1, 1, 1, -1];

  private gl: WebGL2RenderingContext | null;
  private canvas: HTMLCanvasElement;
  private program: WebGLProgram | null = null;
  private vs: WebGLShader | null = null;
  private fs: WebGLShader | null = null;
  private buffer: WebGLBuffer | null = null;
  private uniforms: {
    resolution: WebGLUniformLocation | null;
    time: WebGLUniformLocation | null;
    u_color: WebGLUniformLocation | null;
    u_intensity: WebGLUniformLocation | null;
  } = { resolution: null, time: null, u_color: null, u_intensity: null };
  private color: [number, number, number] = [0.5, 0.5, 0.5];
  private intensity = 0.35;

  constructor(canvas: HTMLCanvasElement, fragmentSource: string) {
    this.canvas = canvas;
    this.gl = canvas.getContext("webgl2", {
      premultipliedAlpha: true,
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
    });
    this.setup(fragmentSource);
    this.init();
  }

  updateColor(newColor: [number, number, number]) {
    this.color = newColor;
  }

  updateIntensity(newIntensity: number) {
    this.intensity = newIntensity;
  }

  // A fumaça é toda borrada, então desenhar em resolução baixa e deixar o CSS esticar
  // não muda nada no visual e corta o custo da GPU em ~10x (o shader roda por pixel).
  updateScale() {
    const { innerWidth: width, innerHeight: height } = window;
    this.canvas.width = Math.max(1, Math.round(width * ESCALA));
    this.canvas.height = Math.max(1, Math.round(height * ESCALA));
    this.gl?.viewport(0, 0, this.canvas.width, this.canvas.height);
  }

  private compile(shader: WebGLShader, source: string) {
    const gl = this.gl;
    if (!gl) return;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.error(`Shader compilation error: ${gl.getShaderInfoLog(shader)}`);
    }
  }

  reset() {
    const { gl, program, vs, fs } = this;
    if (!gl || !program) return;
    if (vs) {
      gl.detachShader(program, vs);
      gl.deleteShader(vs);
    }
    if (fs) {
      gl.detachShader(program, fs);
      gl.deleteShader(fs);
    }
    gl.deleteProgram(program);
    this.program = null;
  }

  private setup(fragmentSource: string) {
    const gl = this.gl;
    if (!gl) {
      console.error("WebGL2 não é suportado neste navegador.");
      return;
    }
    this.vs = gl.createShader(gl.VERTEX_SHADER);
    this.fs = gl.createShader(gl.FRAGMENT_SHADER);
    const program = gl.createProgram();
    if (!this.vs || !this.fs || !program) return;
    this.compile(this.vs, this.vertexSrc);
    this.compile(this.fs, fragmentSource);
    this.program = program;
    gl.attachShader(this.program, this.vs);
    gl.attachShader(this.program, this.fs);
    gl.linkProgram(this.program);
    if (!gl.getProgramParameter(this.program, gl.LINK_STATUS)) {
      console.error(`Program linking error: ${gl.getProgramInfoLog(this.program)}`);
    }
  }

  private init() {
    const { gl, program } = this;
    if (!gl || !program) return;
    this.buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.vertices), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    this.uniforms = {
      resolution: gl.getUniformLocation(program, "resolution"),
      time: gl.getUniformLocation(program, "time"),
      u_color: gl.getUniformLocation(program, "u_color"),
      u_intensity: gl.getUniformLocation(program, "u_intensity"),
    };
  }

  render(now = 0) {
    const { gl, program, buffer, canvas, uniforms } = this;
    if (!gl || !program || !gl.isProgram(program)) return;
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.uniform2f(uniforms.resolution, canvas.width, canvas.height);
    gl.uniform1f(uniforms.time, now * 1e-3);
    gl.uniform3fv(uniforms.u_color, this.color);
    gl.uniform1f(uniforms.u_intensity, this.intensity);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
}

// Converte "#RRGGBB" em [r, g, b] normalizado (0–1)
const hexToRgb = (hex: string): [number, number, number] | null => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? [
        parseInt(result[1], 16) / 255,
        parseInt(result[2], 16) / 255,
        parseInt(result[3], 16) / 255,
      ]
    : null;
};

interface SmokeBackgroundProps {
  /** Cor em hex usada para tingir os destaques da fumaça, ex: "#3D6479" */
  smokeColor?: string;
  /** Intensidade da fumaça, de 0 (invisível) a 1 (bem forte). Padrão: 0.35 */
  intensity?: number;
  /** Classes extras aplicadas ao container (ex: "absolute inset-0 -z-10") */
  className?: string;
}

export default function SmokeBackground({
  smokeColor = "#5B85A3", // tom da paleta do site (azul-acinzentado)
  intensity = 0.35,
  className = "",
}: SmokeBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<Renderer | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const renderer = new Renderer(canvas, fragmentShaderSource);
    rendererRef.current = renderer;

    let resizeFrame = 0;
    const handleResize = () => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => {
        renderer.updateScale();
        renderer.render(performance.now());
      });
    };
    renderer.updateScale();
    window.addEventListener("resize", handleResize);

    const reduzirMovimento = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animationFrameId = 0;
    let ultimo = -Infinity;

    const loop = (now: number) => {
      animationFrameId = requestAnimationFrame(loop);
      // Folga de 2 ms para o jitter do rAF não derrubar para 20 fps numa tela de 60 Hz.
      if (now - ultimo < INTERVALO_QUADRO - 2) return;
      ultimo = now;
      renderer.render(now);
    };

    const iniciar = () => {
      cancelAnimationFrame(animationFrameId);
      if (document.hidden) return;
      if (reduzirMovimento.matches) {
        // Um quadro parado, com a fumaça já formada (no próximo quadro, depois de cor e intensidade).
        animationFrameId = requestAnimationFrame(() => renderer.render(20000));
        return;
      }
      animationFrameId = requestAnimationFrame(loop);
    };
    const parar = () => cancelAnimationFrame(animationFrameId);
    const handleVisibility = () => (document.hidden ? parar() : iniciar());

    document.addEventListener("visibilitychange", handleVisibility);
    reduzirMovimento.addEventListener("change", iniciar);
    iniciar();

    return () => {
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibility);
      reduzirMovimento.removeEventListener("change", iniciar);
      cancelAnimationFrame(animationFrameId);
      cancelAnimationFrame(resizeFrame);
      renderer.reset();
    };
  }, []);

  useEffect(() => {
    const renderer = rendererRef.current;
    if (renderer) {
      const rgbColor = hexToRgb(smokeColor);
      if (rgbColor) {
        renderer.updateColor(rgbColor);
      }
    }
  }, [smokeColor]);

  useEffect(() => {
    rendererRef.current?.updateIntensity(intensity);
  }, [intensity]);

  return <canvas ref={canvasRef} className={`block h-full w-full ${className}`} />;
}