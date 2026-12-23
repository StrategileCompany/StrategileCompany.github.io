import {
  ACESFilmicToneMapping,
  BoxGeometry,
  CanvasTexture,
  Color,
  CylinderGeometry,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  PointLight,
  Scene,
  Shape,
  ShapeGeometry,
  SRGBColorSpace,
  WebGLRenderer,
} from 'three';

/** Medidas do aparelho em unidades da tela-mock (390 de largura). */
export const BODY = { w: 414, h: 868, depth: 46, radius: 66 };

export type PhonePose = { rx: number; ry: number; rz: number };

export type PhoneModel = {
  resize: (width: number, height: number, perspective: number) => void;
  render: (pose: PhonePose, scale: number, accent: string) => void;
  dispose: () => void;
};

const rad = (deg: number) => (deg * Math.PI) / 180;

function roundedRect(w: number, h: number, r: number): Shape {
  const s = new Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x + w, y + h - r);
  s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
  s.lineTo(x + r, y + h);
  s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(x, y + r);
  s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
  return s;
}

/** Placa com quina arredondada na frente e atrás, centrada em z = 0. */
function slab(w: number, h: number, r: number, depth: number, bevel: number) {
  const geo = new ExtrudeGeometry(roundedRect(w - bevel * 2, h - bevel * 2, r - bevel), {
    depth: depth - bevel * 2,
    bevelEnabled: true,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 5,
    curveSegments: 20,
  });
  geo.translate(0, 0, -(depth - bevel * 2) / 2);
  return geo;
}

/** Estúdio de fotografia: painéis de luz que o titânio reflete. */
function studio(): Scene {
  const env = new Scene();
  env.background = new Color(0x050505);
  const panel = (w: number, h: number, x: number, y: number, z: number, color: number, power: number) => {
    const mesh = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(color).multiplyScalar(power), side: 2 }));
    mesh.position.set(x, y, z);
    mesh.lookAt(0, 0, 0);
    env.add(mesh);
  };
  panel(3, 9, -6, 1, 2, 0xfff3df, 9);
  panel(1.2, 9, 6, 0, 3, 0xffffff, 12);
  panel(9, 2, 0, 7, 1, 0xffffff, 6);
  panel(5, 5, 1, 2, -8, 0xdfe8ff, 3);
  panel(8, 1, 0, -6, 2, 0xc9a96b, 3);
  return env;
}

function wordmark(): CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 768;
  c.height = 192;
  const ctx = c.getContext('2d');
  if (ctx) {
    const family = getComputedStyle(document.documentElement).getPropertyValue('--font-fraunces') || 'Georgia';
    ctx.fillStyle = '#C9A96B';
    ctx.font = `400 116px ${family}, Georgia, serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Strategile', 384, 100);
  }
  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  return tex;
}

/**
 * Desenha só o corpo do aparelho. A tela é HTML vivo, posicionado por cima com
 * a mesma câmera: 1 unidade = 1 px e a distância da câmera é a `perspective`
 * do CSS, então os dois giram juntos sem costura.
 */
export function createPhoneModel(canvas: HTMLCanvasElement): PhoneModel {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  // Sempre 2x: a quina curva do titânio serrilha em tela comum, e a cena é leve
  renderer.setPixelRatio(2);

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const envScene = studio();
  const envTarget = pmrem.fromScene(envScene, 0.02);
  scene.environment = envTarget.texture;
  pmrem.dispose();

  const camera = new PerspectiveCamera(30, 1, 10, 6000);
  const phone = new Group();
  phone.rotation.order = 'YXZ';
  scene.add(phone);

  const titanium = new MeshPhysicalMaterial({ color: 0x9a9084, metalness: 1, roughness: 0.3, clearcoat: 0.25, clearcoatRoughness: 0.4 });
  const glass = new MeshPhysicalMaterial({ color: 0x050505, metalness: 0, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05 });
  const back = new MeshPhysicalMaterial({ color: 0x1a1917, metalness: 0.35, roughness: 0.5, clearcoat: 0.5, clearcoatRoughness: 0.35 });
  const lens = new MeshPhysicalMaterial({ color: 0x07090f, metalness: 0.2, roughness: 0.06, clearcoat: 1 });
  const flash = new MeshStandardMaterial({ color: 0xf5efe0, roughness: 0.4 });
  const mark = new MeshBasicMaterial({ map: wordmark(), transparent: true });

  const add = (geo: ExtrudeGeometry | BoxGeometry | CylinderGeometry | ShapeGeometry | PlaneGeometry, mat: Mesh['material'], x = 0, y = 0, z = 0) => {
    const mesh = new Mesh(geo, mat);
    mesh.position.set(x, y, z);
    phone.add(mesh);
    return mesh;
  };

  add(slab(BODY.w, BODY.h, BODY.radius, BODY.depth, 8), titanium);
  const face = new ShapeGeometry(roundedRect(BODY.w - 9, BODY.h - 9, BODY.radius - 5), 20);
  add(face, glass, 0, 0, BODY.depth / 2 + 0.3);
  add(face, back, 0, 0, -BODY.depth / 2 - 0.3).rotation.y = Math.PI;

  // Botões: ação e volume de um lado, liga/desliga do outro
  const button = (x: number, y: number, h: number) => add(slab(10, h, 4.9, 15, 2), titanium, x, y, 0);
  button(-BODY.w / 2 - 0.5, 235, 38);
  button(-BODY.w / 2 - 0.5, 158, 66);
  button(-BODY.w / 2 - 0.5, 80, 66);
  button(BODY.w / 2 + 0.5, 140, 104);

  // Conjunto de câmeras
  const cx = BODY.w / 2 - 112;
  const cy = BODY.h / 2 - 112;
  const zb = -BODY.depth / 2;
  add(slab(182, 182, 50, 14, 5), back, cx, cy, zb - 3);
  for (const [x, y] of [
    [38, 38],
    [38, -38],
    [-36, 0],
  ]) {
    add(new CylinderGeometry(33, 34, 12, 40), titanium, cx + x, cy + y, zb - 13).rotation.x = Math.PI / 2;
    add(new CylinderGeometry(28, 28, 13, 40), lens, cx + x, cy + y, zb - 13.4).rotation.x = Math.PI / 2;
  }
  add(new CylinderGeometry(9, 9, 4, 24), flash, cx - 42, cy + 54, zb - 9).rotation.x = Math.PI / 2;
  add(new PlaneGeometry(250, 62.5), mark, 0, -20, zb - 1).rotation.y = Math.PI;

  const key = new DirectionalLight(0xffffff, 1.6);
  key.position.set(-300, 500, 900);
  scene.add(key);
  // A cor do app aberto chega ao titânio por esta luz lateral
  const rim = new PointLight(0xc9a96b, 0, 0, 1);
  rim.position.set(360, -60, 60);
  scene.add(rim);
  const rimTarget = new Color();

  return {
    resize(width, height, perspective) {
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.fov = (2 * Math.atan(height / 2 / perspective) * 180) / Math.PI;
      camera.position.z = perspective;
      camera.far = perspective * 3;
      camera.updateProjectionMatrix();
    },
    render(pose, scale, accent) {
      phone.scale.setScalar(scale);
      phone.rotation.set(rad(-pose.rx), rad(pose.ry), rad(-pose.rz));
      rimTarget.set(accent);
      rim.color.lerp(rimTarget, 0.12);
      rim.intensity = 900;
      renderer.render(scene, camera);
    },
    dispose() {
      const free = (root: Scene) =>
        root.traverse((o) => {
          if (o instanceof Mesh) o.geometry.dispose();
        });
      free(scene);
      free(envScene);
      [titanium, glass, back, lens, flash, mark].forEach((mat) => mat.dispose());
      mark.map?.dispose();
      envTarget.dispose();
      renderer.dispose();
    },
  };
}
