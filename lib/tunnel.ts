/**
 * Yulduz yo‘lagi: ichma-ich turgan yulduz shaklidagi nur halqalari, bitta kichik WebGL shader.
 * Har sahna uchta halqa beradi. `p` o‘sganda halqalar kattalashib, tomoshabin yonidan o‘tib ketadi.
 */
export type Rgb = [number, number, number];

export type TunnelView = {
  /** Sahna bo‘yicha joy: 0 — bosh ekran, 1 — birinchi imkoniyat */
  p: number;
  /** Yulduz markazi va asosiy radiusi, CSS px */
  x: number;
  y: number;
  r: number;
  /** 0 — chiroqlar o‘chiq, 1 — hammasi yongan */
  lit: number;
};

const BANDS = 11;
/** Bitta sahnaga uchta halqa, har biri oldingisidan shuncha marta katta */
const PER_SCENE = 3;
const RATIO = 1.36;
/** Telefon atrofidagi birinchi halqa joriy sahnaniki bo‘lishi uchun siljish */
const FIRST = 2;

const VERTEX = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
const FRAGMENT = `precision highp float;
uniform vec2 c;uniform float R,f,lit;uniform vec3 b[${BANDS}];
const float A=.62831853,LQ=${Math.log(RATIO).toFixed(6)};
void main(){
  vec2 d=(gl_FragCoord.xy-c)/R;
  float r=length(d)+1e-5,t=atan(d.x,d.y);
  float a=abs(mod(t+A,2.*A)-A);
  a=sqrt(a*a+.003);
  float e=A-a;a=A-sqrt(e*e+.008);
  float rho=r*(cos(a)+1.459*sin(a));
  float u=log(rho)/LQ-f,n=floor(u),w=u-n;
  vec3 now=b[0],outer=b[0],inner=b[0];
  for(int i=0;i<${BANDS};i++){
    float k=float(i)-${FIRST}.;
    if(abs(k-n)<.5)now=b[i];
    if(abs(k-n-1.)<.5)outer=b[i];
    if(abs(k-n+1.)<.5)inner=b[i];
  }
  vec3 on=mix(now,outer,w*.3)*mix(1.,.16,pow(w,.7));
  vec3 before=mix(inner,now,.3)*.16;
  vec3 o=mix(before,on,smoothstep(0.,clamp(1.7/(r*R*LQ),.002,.5),w));
  float v=clamp(pow(rho,-.72),0.,1.)*clamp(lit*3.4-log(max(rho,.4))/LQ*.3,0.,1.);
  o=mix(vec3(.027,.02,.047),o,v);
  o+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)*.012;
  gl_FragColor=vec4(o,1.);
}`;

export function hexToRgb(hex: string): Rgb {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

/** Halqa rangi tartib raqami bo‘yicha: 0…2 bosh ekran, 3…5 birinchi imkoniyat; manfiylari chetdagi to‘q ko‘k */
export function bandPicker(bands: string[], outer: string[]) {
  const list = bands.map(hexToRgb);
  const before = outer.map(hexToRgb);
  return (i: number): Rgb =>
    i < 0
      ? (before[before.length + i] ?? before[0])
      : list[Math.min(i, list.length - 1)];
}

/** WebGL bo‘lmasa null qaytaradi: unda orqada statik rasm qoladi */
export function createTunnel(
  canvas: HTMLCanvasElement,
  pick: (band: number) => Rgb,
) {
  const gl = canvas.getContext("webgl", {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "low-power",
  });
  if (!gl) return null;
  const shader = (type: number, source: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, source);
    gl.compileShader(s);
    return s;
  };
  const program = gl.createProgram();
  gl.attachShader(program, shader(gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, shader(gl.FRAGMENT_SHADER, FRAGMENT));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  const at = gl.getAttribLocation(program, "a");
  gl.enableVertexAttribArray(at);
  gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const [uC, uR, uF, uLit, uB] = ["c", "R", "f", "lit", "b"].map(uniform);
  const colors = new Float32Array(BANDS * 3);
  let scale = 1;

  return {
    /** Ekran o‘lchami o‘zgarganda chaqiriladi. Juda katta ekranda piksellar soni cheklanadi */
    resize(width: number, height: number, dpr: number) {
      scale = Math.min(dpr, 2, Math.sqrt(2_400_000 / (width * height)));
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      gl.viewport(0, 0, canvas.width, canvas.height);
    },
    draw({ p, x, y, r, lit }: TunnelView) {
      const position = p * PER_SCENE;
      const base = Math.floor(position);
      for (let i = 0; i < BANDS; i++)
        colors.set(pick(base + FIRST - (i - FIRST)), i * 3);
      gl.uniform2f(uC, x * scale, canvas.height - y * scale);
      gl.uniform1f(uR, r * scale);
      gl.uniform1f(uF, position - base);
      gl.uniform1f(uLit, lit);
      gl.uniform3fv(uB, colors);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}
