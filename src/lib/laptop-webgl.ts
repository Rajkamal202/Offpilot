export interface LaptopContext {
  watch: (fn: () => void) => void;
  schedule: () => void;
  clamp: (v: number, a?: number, b?: number) => number;
  ease: (v: number) => number;
  reduced: MediaQueryList;
  mobile: MediaQueryList;
  $: <T extends Element = HTMLElement>(selector: string, parent?: ParentNode | null) => T | null;
  $$: <T extends Element = HTMLElement>(selector: string, parent?: ParentNode | null) => T[];
}

interface Shape {
  vertices: number[];
  indices: number[];
}

interface RenderLayout {
  hotspot: { x: number; y: number };
}

export function initCloneLaptop({
  watch,
  schedule,
  clamp,
  ease,
  reduced,
  mobile,
  $,
  $$,
}: LaptopContext): () => void {
  const I = () => new DOMMatrix();
  const T = (x: number, y: number, z: number) => I().translate(x, y, z);
  const RX = (a: number) => I().rotate((a * 180) / Math.PI, 0, 0);
  const RY = (a: number) => I().rotate(0, (a * 180) / Math.PI, 0);
  const combine = (...m: DOMMatrix[]) => m.reduce((a, b) => a.multiply(b), I());

  function rounded(w: number, h: number, r: number, n = 16): [number, number][] {
    const points: [number, number][] = [];
    for (let corner = 0; corner < 4; corner++) {
      for (let step = 0; step <= n; step++) {
        const angle = ((corner + step / n) * Math.PI) / 2;
        const cx = (corner === 0 || corner === 3 ? 1 : -1) * (w / 2 - r);
        const cy = (corner < 2 ? 1 : -1) * (h / 2 - r);
        points.push([cx + r * Math.cos(angle), cy + r * Math.sin(angle)]);
      }
    }
    return points;
  }

  function plate(w: number, h: number, r: number): Shape {
    const vertices = [0, 0, 0, 0, 0, 1, 0.5, 0.5];
    const indices: number[] = [];
    const points = rounded(w, h, r);
    points.forEach(([x, y]) => vertices.push(x, y, 0, 0, 0, 1, x / w + 0.5, y / h + 0.5));
    points.forEach((_, i) => indices.push(0, i + 1, ((i + 1) % points.length) + 1));
    return { vertices, indices };
  }

  function solid(w: number, h: number, d: number, r: number, bevel = 0.006): Shape {
    const vertices: number[] = [];
    const indices: number[] = [];
    const rings: { z: number; inset: number; side: number; nz: number }[] = [];
    const b = Math.min(bevel, d / 2);
    const steps = 8;
    for (const sign of [-1, 1]) {
      for (let j = 0; j <= steps; j++) {
        const phase = (((sign < 0 ? j : steps - j) / steps) * Math.PI) / 2;
        rings.push({
          z: sign * (d / 2 - b * (1 - Math.cos(phase))),
          inset: b * (1 - Math.sin(phase)),
          side: Math.sin(phase),
          nz: sign * Math.cos(phase),
        });
      }
    }
    const count = rounded(w, h, r).length;
    rings.forEach((ring) => {
      const outline = rounded(w - 2 * ring.inset, h - 2 * ring.inset, Math.max(0.001, r - ring.inset));
      outline.forEach(([x, y], i) => {
        const before = outline[(i + count - 1) % count];
        const after = outline[(i + 1) % count];
        const dx = after[1] - before[1];
        const dy = before[0] - after[0];
        const length = Math.hypot(dx, dy) || 1;
        vertices.push(
          x,
          y,
          ring.z,
          (dx / length) * ring.side,
          (dy / length) * ring.side,
          ring.nz,
          x / w + 0.5,
          y / h + 0.5
        );
      });
    });
    for (let ring = 1; ring < rings.length; ring++) {
      for (let i = 0; i < count; i++) {
        const a = (ring - 1) * count + i;
        const bIdx = (ring - 1) * count + ((i + 1) % count);
        indices.push(a, bIdx, bIdx + count, a, bIdx + count, a + count);
      }
    }
    [0, rings.length - 1].forEach((ring, side) => {
      const center = vertices.length / 8;
      vertices.push(0, 0, rings[ring].z, 0, 0, side ? 1 : -1, 0.5, 0.5);
      for (let i = 0; i < count; i++) {
        const a = ring * count + i;
        const bIdx = ring * count + ((i + 1) % count);
        indices.push(...(side ? [center, a, bIdx] : [center, bIdx, a]));
      }
    });
    return { vertices, indices };
  }

  function append(target: Shape, shape: Shape, matrix: DOMMatrix, uv: [number, number, number, number] = [1, 1, 0, 0]) {
    const first = target.vertices.length / 8;
    const v = shape.vertices;
    for (let i = 0; i < v.length; i += 8) {
      const p = matrix.transformPoint(new DOMPoint(v[i], v[i + 1], v[i + 2]));
      const n = matrix.transformPoint(new DOMPoint(v[i + 3], v[i + 4], v[i + 5], 0));
      target.vertices.push(p.x, p.y, p.z, n.x, n.y, n.z, v[i + 6] * uv[0] + uv[2], v[i + 7] * uv[1] + uv[3]);
    }
    target.indices.push(...shape.indices.map((i) => i + first));
  }

  function keyboard() {
    const caps: Shape = { vertices: [], indices: [] };
    const labels: Shape = { vertices: [], indices: [] };
    const keys: [number, number, number, number][] = [];
    const regular = (start: number, count: number, width = 69): [number, number][] =>
      Array.from({ length: count }, (_, i) => [start + i * 82.6, start + i * 82.6 + width]);
    const row = (y1: number, y2: number, ranges: [number, number][]) =>
      ranges.forEach(([x1, x2]) => keys.push([x1, y1, x2, y2]));

    row(146, 203, [[180, 289], ...regular(301, 12), [1296, 1358]]);
    row(217, 280, [...regular(180, 13, 68), [1250, 1358]]);
    row(295, 357, [[180, 288], ...regular(301, 13)]);
    row(374, 435, [[180, 308], ...regular(322, 11), [1230, 1358]]);
    row(452, 513, [[180, 348], ...regular(363, 10), [1188, 1358]]);
    row(529, 591, [
      [180, 248],
      [262, 331],
      [344, 413],
      [426, 518],
      [532, 929],
      [944, 1030],
      [1047, 1114],
    ]);
    row(561, 591, [
      [1127, 1195],
      [1209, 1276],
      [1290, 1358],
    ]);
    row(529, 555, [[1209, 1276]]);

    keys.forEach(([x1, y1, x2, y2]) => {
      const w = (x2 - x1) * 0.0024;
      const h = (y2 - y1) * 0.0024;
      const x = ((x1 + x2) / 2 - 768) * 0.0024;
      const z = ((y1 + y2) / 2 - 130) * 0.0024 - 1.055;
      append(caps, solid(w, h, 0.012, 0.016, 0.004), combine(T(x, 0.086, z), RX(-Math.PI / 2)));
      append(
        labels,
        plate(w - 0.005, h - 0.005, 0.013),
        combine(T(x, 0.0923, z), RX(-Math.PI / 2)),
        [(x2 - x1) / 1536, (y2 - y1) / 1024, x1 / 1536, 1 - y2 / 1024]
      );
    });
    return { caps, labels };
  }

  const vertex = `#version 300 es
  in vec3 position;in vec3 normal;in vec2 uv;uniform mat4 model;uniform mat4 camera;out vec3 p;out vec3 n;out vec2 st;
  void main(){vec4 world=model*vec4(position,1.);p=world.xyz;n=normalize(mat3(model)*normal);st=uv;gl_Position=camera*world;}`;

  const fragment = `#version 300 es
  precision highp float;in vec3 p;in vec3 n;in vec2 st;uniform vec3 color;uniform vec3 eye;uniform vec3 origin;uniform float modelScale;uniform vec2 finish;uniform int mode;uniform sampler2D image;uniform float alpha;out vec4 pixel;
  float bell(float a,float b){return exp(-a*a-b*b);}
  void main(){
    vec4 tex=texture(image,st);if(mode==1){pixel=vec4(tex.rgb,1.);return;}
    vec3 N=normalize(n),V=normalize(eye-p),L=normalize(vec3(-3,6,4));
    if(mode==2){pixel=vec4(tex.rgb*(.79+.21*max(dot(N,L),0.)),1.);return;}
    if(mode==4){pixel=vec4(color,(1.-smoothstep(.15,1.,length((st-.5)*2.)))*alpha);return;}
    if(mode==5){pixel=vec4(color,1.);return;}
    float opacity=mode==3?tex.a:1.;if(opacity<.01)discard;
    vec3 R=reflect(-V,N),P=(p-origin)/modelScale;float rough=finish.x,metal=finish.y;
    vec3 base=pow(color,vec3(2.2)),F0=mix(vec3(.04),base,metal);
    vec3 F=F0+(max(vec3(1.-rough),F0)-F0)*pow(1.-max(dot(N,V),0.),5.);
    vec3 environment=mix(vec3(.055,.061,.073),vec3(.34,.36,.4),smoothstep(-.65,.75,R.y));
    environment+=1.65*bell((R.x+.4)/(.29+rough*.34),(R.y-.7)/(.47+rough*.15));
    environment+=vec3(1.2,1.23,1.28)*bell((R.x-.7)/(.085+rough*.2),(R.y-.15)/.85);
    environment+=.85*bell((R.x+.48)/(.11+rough*.22),(R.y+.1)/.72);
    environment+=.6*exp(-pow((R.y-.94)/(.11+rough*.23),2.));
    environment+=.1*exp(-pow((R.y+.08)/(.045+rough*.11),2.));
    vec2 top=P.xz+R.xz*(3.8-P.y)/max(.04,R.y);
    environment+=vec3(1.25,1.26,1.28)*bell((top.x+2.4)/(3.4+rough*4.),(top.y+7.)/(5.+rough*5.))*smoothstep(.04,.18,R.y);
    vec3 radiance=environment*F*(1.-rough*.3);if(metal<.1&&rough>.5)radiance*=.12;
    radiance+=base*(1.-metal)*(.26+.12*max(N.y,0.));
    for(int i=0;i<2;i++){
      vec3 light=i==0?L:normalize(vec3(5,3,-4)),H=normalize(V+light);float nl=max(dot(N,light),0.),nv=max(dot(N,V),.001),nh=max(dot(N,H),0.);
      float a2=pow(rough,4.),d=nh*nh*(a2-1.)+1.,D=a2/(3.141593*d*d),k=pow(rough+1.,2.)/8.;float G=nv/(nv*(1.-k)+k)*nl/(nl*(1.-k)+k);
      vec3 fresnel=F0+(1.-F0)*pow(1.-max(dot(H,V),0.),5.);
      radiance+=((1.-fresnel)*(1.-metal)*base/3.141593+D*G*fresnel/max(.001,4.*nv*nl))*nl*(i==0?2.:1.25);
    }
    vec3 mapped=clamp(radiance*(1.+radiance/16.)/(1.+radiance),0.,1.);pixel=vec4(pow(mapped,vec3(1./2.2)),opacity);
  }`;

  let disposed = false;

  async function createModel(pair: HTMLElement, onRestore: () => void) {
    const canvas = pair.querySelector<HTMLCanvasElement>('canvas') || document.createElement('canvas');
    canvas.className = 'sl-mac-canvas';
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', 'A laptop opening to reveal browser controls');

    const gl = canvas.getContext('webgl2', {
      alpha: true,
      antialias: true,
      premultipliedAlpha: false,
      preserveDrawingBuffer: true,
      powerPreference: 'low-power',
    });
    if (!gl) return null;

    const logo = new Image();
    logo.src = '/assets/original/logos/logos/apple.svg';

    const keyboardImg = pair.querySelector<HTMLImageElement>('.sl-mac-base img');
    const lightImg = pair.querySelector<HTMLImageElement>('.sl-mac-screen-image--light');
    const darkImg = pair.querySelector<HTMLImageElement>('.sl-mac-screen-image--dark');
    if (!keyboardImg || !lightImg || !darkImg) return null;

    await Promise.all([keyboardImg, lightImg, darkImg, logo].map((img) => img.decode()));
    if (disposed) return null;

    const logoTexture = document.createElement('canvas');
    logoTexture.width = 256;
    logoTexture.height = 256;
    logoTexture.getContext('2d')?.drawImage(logo, 0, 0, 256, 256);

    const textureSources: Record<string, HTMLImageElement | HTMLCanvasElement> = {
      keyboard: keyboardImg,
      light: lightImg,
      dark: darkImg,
      logo: logoTexture,
    };

    const program = gl.createProgram()!;
    for (const [kind, source] of [
      [gl.VERTEX_SHADER, vertex],
      [gl.FRAGMENT_SHADER, fragment],
    ] as const) {
      const shader = gl.createShader(kind)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        throw new Error(gl.getShaderInfoLog(shader) || 'Shader compilation failed');
      }
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(program) || 'Program link failed');
    }

    const uniforms = Object.fromEntries(
      ['model', 'camera', 'color', 'eye', 'origin', 'modelScale', 'finish', 'mode', 'image', 'alpha'].map((name) => [
        name,
        gl.getUniformLocation(program, name),
      ])
    );

    function mesh(shape: Shape) {
      const vao = gl!.createVertexArray()!;
      gl!.bindVertexArray(vao);
      gl!.bindBuffer(gl!.ARRAY_BUFFER, gl!.createBuffer());
      gl!.bufferData(gl!.ARRAY_BUFFER, new Float32Array(shape.vertices), gl!.STATIC_DRAW);
      gl!.bindBuffer(gl!.ELEMENT_ARRAY_BUFFER, gl!.createBuffer());
      gl!.bufferData(gl!.ELEMENT_ARRAY_BUFFER, new Uint32Array(shape.indices), gl!.STATIC_DRAW);
      (
        [
          ['position', 3, 0],
          ['normal', 3, 12],
          ['uv', 2, 24],
        ] as const
      ).forEach(([name, size, offset]) => {
        const at = gl!.getAttribLocation(program, name);
        gl!.enableVertexAttribArray(at);
        gl!.vertexAttribPointer(at, size, gl!.FLOAT, false, 32, offset);
      });
      return { vao, count: shape.indices.length };
    }

    const keys = keyboard();
    const shapes: Record<string, Shape> = {
      base: solid(3.5, 2.42, 0.08, 0.12, 0.017),
      bottom: solid(3.47, 2.39, 0.008, 0.108, 0.003),
      lid: solid(3.5, 2.42, 0.026, 0.112, 0.007),
      logo: plate(0.42, 0.42, 0),
      well: plate(2.92, 1.145, 0.047),
      keys: keys.caps,
      labels: keys.labels,
      rim: plate(1.48, 0.84, 0.057),
      pad: plate(1.47, 0.83, 0.052),
      gasket: plate(3.5, 2.42, 0.112),
      screen: plate(3.4, 2.21, 0.066),
      notch: solid(0.35, 0.067, 0.002, 0.018, 0.0007),
      shadow: plate(4.4, 3.25, 0.6),
    };
    const meshes = Object.fromEntries(Object.entries(shapes).map(([k, v]) => [k, mesh(v)]));
    const textures = Object.fromEntries(
      Object.entries(textureSources).map(([key, img]) => {
        const texture = gl.createTexture()!;
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        return [key, texture];
      })
    );

    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.enable(gl.CULL_FACE);
    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 0);

    if (!canvas.isConnected) pair.prepend(canvas);

    let previous = '';
    let lost = false;
    let currentLayout: RenderLayout | undefined;

    const onContextLost = (e: Event) => {
      e.preventDefault();
      lost = true;
      delete pair.dataset.renderer;
    };
    const onContextRestored = () => {
      canvas.remove();
      delete pair.dataset.renderer;
      onRestore();
    };
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);

    const lidMatrix = (poseMat: DOMMatrix, opening: number) =>
      combine(poseMat, T(0, 0.112, -1.15), RX(Math.PI / 2 - (Math.PI / 2 + 0.12) * opening), T(0, 1.15, 0));

    function draw(
      name: string,
      modelMat: DOMMatrix,
      color: [number, number, number],
      mode = 0,
      texture = 'keyboard',
      finish: [number, number] = [0.3, 0.96],
      alpha = 1
    ) {
      gl!.uniformMatrix4fv(uniforms.model, false, modelMat.toFloat32Array());
      gl!.uniform3fv(uniforms.color, color);
      gl!.uniform2fv(uniforms.finish, finish);
      gl!.uniform1i(uniforms.mode, mode);
      gl!.uniform1f(uniforms.alpha, alpha);
      gl!.bindTexture(gl!.TEXTURE_2D, textures[texture]);
      gl!.bindVertexArray(meshes[name].vao);
      gl!.drawElements(gl!.TRIANGLES, meshes[name].count, gl!.UNSIGNED_INT, 0);
    }

    return {
      render({ opening, focus, light }: { opening: number; focus: number; light: boolean }): RenderLayout | undefined {
        const width = pair.clientWidth;
        const height = pair.clientHeight;
        if (disposed || lost || !width || !height) return;
        const key = [width, height, opening, focus, light].join('|');
        if (previous === key) return currentLayout;
        previous = key;

        const ratio = Math.min(
          3,
          Math.max(devicePixelRatio || 1, 2) * 1.25,
          Math.sqrt(9000000 / (width * height)),
          gl.getParameter(gl.MAX_RENDERBUFFER_SIZE) / width,
          gl.getParameter(gl.MAX_RENDERBUFFER_SIZE) / height
        );
        const pw = Math.round(width * ratio);
        const ph = Math.round(height * ratio);
        if (canvas.width !== pw || canvas.height !== ph) {
          canvas.width = pw;
          canvas.height = ph;
          gl.viewport(0, 0, pw, ph);
        }

        const world = 3.75;
        const fov = (22 * Math.PI) / 180;
        const distance = world / (2 * Math.tan(fov / 2));
        const worldWidth = (world * width) / height;
        const fitHeight = Math.min(
          Math.min(1.15, worldWidth / 5.4),
          (Math.max(0.1, (height - 32) / height) * world) / 3.48
        );
        let scale = fitHeight * 0.98 * (1 - 0.42 * focus);
        const targetY = 1.02 * fitHeight + (6 / height) * world;
        const projection = new DOMMatrix([
          1 / ((Math.tan(fov / 2) * width) / height),
          0,
          0,
          0,
          0,
          1 / Math.tan(fov / 2),
          0,
          0,
          0,
          0,
          -41 / 39,
          -1,
          0,
          0,
          -80 / 39,
          0,
        ]);
        const camera = combine(projection, T(0, 0, -distance), RX(0.3), T(0, -targetY, 0));
        const eye = [0, targetY + distance * Math.sin(0.3), distance * Math.cos(0.3)];
        const yaw = ((-14 + opening * 32 + focus * 16) * Math.PI) / 180;
        const x = -focus * 0.19 * worldWidth;
        let y = 0;

        const pose = () => combine(T(x, y, 0), RY(yaw), I().scale(scale));
        const project = (m: DOMMatrix, point: [number, number, number]) => {
          const p = camera.multiply(m).transformPoint(new DOMPoint(...point, 1));
          return { x: ((p.x / p.w) * 0.5 + 0.5) * width, y: (0.5 - (p.y / p.w) * 0.5) * height };
        };
        const bounds = (modelMat: DOMMatrix, open: number) => {
          const points: { x: number; y: number }[] = [];
          const lidMat = lidMatrix(modelMat, open);
          for (const px of [-1.76, 1.76]) {
            for (const py of [0, 0.1]) {
              for (const pz of [-1.22, 1.22]) points.push(project(modelMat, [px, py, pz]));
            }
          }
          for (const px of [-1.75, 1.75]) {
            for (const py of [-1.21, 1.21]) {
              for (const pz of [-0.014, 0.025]) points.push(project(lidMat, [px, py, pz]));
            }
          }
          return {
            left: Math.min(...points.map((p) => p.x)),
            right: Math.max(...points.map((p) => p.x)),
            top: Math.min(...points.map((p) => p.y)),
            bottom: Math.max(...points.map((p) => p.y)),
          };
        };

        const openBounds = bounds(pose(), 1);
        scale *= Math.min(
          1,
          (width * 0.86) / (openBounds.right - openBounds.left),
          (height - 52) / (openBounds.bottom - openBounds.top)
        );
        for (let i = 0; i < 6; i++) {
          const b = bounds(pose(), opening);
          y += (((b.top + b.bottom) / 2 - height * 0.49) * world) / height;
        }

        const model = pose();
        const lid = lidMatrix(model, opening);
        const top = (tx: number, ty: number, tz: number) => combine(model, T(tx, ty, tz), RX(-Math.PI / 2));

        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        gl.useProgram(program);
        gl.activeTexture(gl.TEXTURE0);
        gl.uniform1i(uniforms.image, 0);
        gl.uniformMatrix4fv(uniforms.camera, false, camera.toFloat32Array());
        gl.uniform3fv(uniforms.eye, eye);
        gl.uniform3fv(uniforms.origin, [x, y, 0]);
        gl.uniform1f(uniforms.modelScale, scale);

        gl.depthMask(false);
        draw('shadow', top(0, -0.034, 0), [0, 0, 0], 4, 'keyboard', [0.3, 0.96], light ? 0.2 : 0.08);
        gl.depthMask(true);

        draw('base', top(0, 0.04, 0), [0.92, 0.925, 0.935]);
        draw('bottom', top(0, 0.001, 0), [0.89, 0.895, 0.905]);
        draw('well', top(0, 0.0804, -0.4825), [0.016, 0.018, 0.022], 0, 'keyboard', [0.62, 0]);
        draw('keys', model, [0.028, 0.03, 0.034], 0, 'keyboard', [0.62, 0]);
        draw('labels', model, [1, 1, 1], 2, 'keyboard', [0.66, 0]);
        draw('rim', top(0, 0.0808, 0.62), [0.36, 0.38, 0.41]);
        draw('pad', top(0, 0.0812, 0.62), [0.89, 0.895, 0.905], 0, 'keyboard', [0.43, 0.82]);
        draw('lid', lid, [0.92, 0.925, 0.935]);
        draw('logo', combine(lid, T(0, 0.04, -0.0132), RY(Math.PI)), [0.06, 0.065, 0.075], 3, 'logo', [0.13, 0.85]);
        draw('gasket', lid.translate(0, 0, 0.016), [0, 0, 0], 5);
        draw('screen', lid.translate(0, 0.06, 0.018), [1, 1, 1], 1, light ? 'light' : 'dark');
        draw('notch', lid.translate(0, 1.145, 0.022), [0, 0, 0], 5);

        pair.dataset.renderer = 'webgl';
        canvas.dataset.state = 'ready';
        canvas.dataset.bounds = JSON.stringify(bounds(model, opening));

        const activeImage = light ? lightImg : darkImg;
        currentLayout = {
          hotspot: project(lid, [
            (Number(activeImage.dataset.popupX) / (activeImage.naturalWidth || 2560) - 0.5) * 3.4,
            0.06 + (0.5 - Number(activeImage.dataset.popupY) / (activeImage.naturalHeight || 1326)) * 2.21,
            0.019,
          ]),
        };
        return currentLayout;
      },
      destroy() {
        canvas.removeEventListener('webglcontextlost', onContextLost);
        canvas.removeEventListener('webglcontextrestored', onContextRestored);
      },
    };
  }

  const root = $('[data-sl-mac]');
  const pair = $('.sl-mac-pair', root);
  const pin = $('.sl-mac-pin', root);
  const scene = $('.sl-mac-scene--chrome', root);
  const detail = $('.sl-extension-detail', root);
  const spot = $('.sl-extension-spot', root);
  const leader = $('.sl-extension-leader path', root);
  const cards = $('.sl-product-cards', root);

  if (!root || !pair || !pin || !scene) return () => {};
  delete pair.dataset.renderer;

  let renderer: Awaited<ReturnType<typeof createModel>> = null;
  let requested = false;

  const mode = () => {
    root.dataset.motion = !mobile.matches && !reduced.matches ? 'active' : 'static';
    schedule();
  };
  mode();
  mobile.addEventListener('change', mode);
  reduced.addEventListener('change', mode);

  const resizeObs = new ResizeObserver(schedule);
  resizeObs.observe(root);

  const mutObs = new MutationObserver(schedule);
  mutObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  watch(() => {
    if (mobile.matches) return;
    if (!requested && root.getBoundingClientRect().top <= innerHeight + 1600) {
      requested = true;
      $$<HTMLImageElement>('img', root).forEach((img) => {
        img.loading = 'eager';
      });
      createModel(pair, schedule)
        .then((model) => {
          if (disposed) {
            model?.destroy();
            return;
          }
          renderer = model;
          schedule();
        })
        .catch((e: unknown) => {
          root.dataset.rendererError = e instanceof Error ? e.message : String(e);
          delete pair.dataset.renderer;
        });
    }

    const p = reduced.matches
      ? 1
      : clamp(-root.getBoundingClientRect().top / Math.max(1, root.offsetHeight - pin.offsetHeight));
    const opening = ease((p - 0.02) / 0.43);
    const focus = ease((p - 0.32) / 0.56);
    const w = pair.clientWidth;
    const h = pair.clientHeight;

    root.dataset.openAmount = opening.toFixed(4);
    root.dataset.focusAmount = focus.toFixed(4);
    root.style.setProperty('--scene-width', `${h * 1.5}px`);

    const scale = Math.min(0.85, (w * 0.7) / (scene.clientWidth * 0.9)) * (1 - 0.42 * focus);
    Object.entries({
      '--lid-angle': `${-179 + opening * 95}deg`,
      '--camera-angle': '84deg',
      '--hinge-top': '63%',
      '--device-scale': '1',
      '--scene-scale': String(scale),
      '--scene-x': `${-w * 0.19 * focus}px`,
      '--scene-yaw': `${-14 + opening * 32 + focus * 16}deg`,
      '--scene-depth': '0px',
    }).forEach(([key, value]) => scene.style.setProperty(key, value));

    if (cards) {
      Object.assign(cards.style, {
        left: `${pair.offsetLeft}px`,
        top: `${pair.offsetTop}px`,
        width: `${w}px`,
        height: `${pin.clientHeight - pair.offsetTop - 18}px`,
      });
    }

    const light = document.documentElement.dataset.theme === 'light';
    const layout = renderer?.render({ opening, focus, light });
    let hotspot = layout?.hotspot;

    if (!hotspot) {
      const screenEl = $('.sl-mac-screen', scene);
      const image = $<HTMLImageElement>(
        light ? '.sl-mac-screen-image--light' : '.sl-mac-screen-image--dark',
        scene
      );
      if (screenEl && image) {
        const screen = screenEl.getBoundingClientRect();
        const box = pair.getBoundingClientRect();
        hotspot = {
          x:
            screen.left -
            box.left +
            (screen.width * Number(image.dataset.popupX)) / (image.naturalWidth || Number(image.width)),
          y:
            screen.top -
            box.top +
            (screen.height * Number(image.dataset.popupY)) / (image.naturalHeight || Number(image.height)),
        };
      } else {
        hotspot = { x: w * 0.5, y: h * 0.5 };
      }
    }

    const dh = Math.min(680, Math.max(150, h + 20), (w * 0.44 * 1176) / 812);
    const dw = (dh * 812) / 1176;
    const x = hotspot.x + (w * 0.56 - hotspot.x) * focus;
    const y = hotspot.y + (h * 0.5 - hotspot.y) * focus;
    const zoom = 0.065 + 0.935 * focus;

    if (detail) {
      detail.style.setProperty('--detail-width', `${dw}px`);
      detail.style.setProperty('--detail-height', `${dh}px`);
      detail.style.setProperty('--loupe-scale', String(zoom));
      Object.assign(detail.style, {
        left: `${x}px`,
        top: `${y}px`,
        opacity: focus > 0 ? '1' : '0',
      });
      detail.setAttribute('aria-hidden', focus > 0 ? 'false' : 'true');
    }

    if (spot) {
      Object.assign(spot.style, {
        left: `${hotspot.x}px`,
        top: `${hotspot.y}px`,
        opacity: String(ease((p - 0.28) / 0.08)),
      });
    }

    if (leader) {
      const dx = x - hotspot.x;
      const dy = y - hotspot.y;
      const edge = Math.min(
        1,
        (dw * zoom) / 2 / Math.max(0.001, Math.abs(dx)),
        (dh * zoom) / 2 / Math.max(0.001, Math.abs(dy))
      );
      const length = Math.hypot(dx, dy);
      leader.setAttribute(
        'd',
        `M${hotspot.x + (dx / Math.max(1, length)) * 5},${hotspot.y + (dy / Math.max(1, length)) * 5} L${x - dx * edge},${y - dy * edge}`
      );
      leader.style.opacity = length * (1 - edge) - 5 > 2 ? String(focus) : '0';
    }
  });

  return () => {
    disposed = true;
    mobile.removeEventListener('change', mode);
    reduced.removeEventListener('change', mode);
    resizeObs.disconnect();
    mutObs.disconnect();
    renderer?.destroy();
  };
}
