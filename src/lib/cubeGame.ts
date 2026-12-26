import {
  DirectionalLight,
  Group,
  Mesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Quaternion,
  Raycaster,
  Scene,
  ShadowMaterial,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

type Axis = 0 | 1 | 2;

/** Quarter turns of one layer (-1, 0 or 1) about one axis. */
interface Turn {
  axis: Axis;
  layer: number;
  quarters: number;
}

interface Piece {
  group: Group;
  /** Place in the grid, each coordinate -1, 0 or 1. */
  cell: Vector3;
  rotation: Quaternion;
  gold: boolean;
}

export interface CubeState {
  busy: boolean;
  solved: boolean;
  /** Turns the visitor has made since the last shuffle. */
  turns: number;
}

export interface CubeGame {
  shuffle(): void;
  solve(): void;
  dispose(): void;
}

const QUARTER = Math.PI / 2;
const SHUFFLE_TURNS = 3;
const AXES = [new Vector3(1, 0, 0), new Vector3(0, 1, 0), new Vector3(0, 0, 1)];
/** Standard face letters, as turns that look clockwise from outside. */
const KEYS: Record<string, Turn> = {
  r: { axis: 0, layer: 1, quarters: -1 },
  l: { axis: 0, layer: -1, quarters: 1 },
  u: { axis: 1, layer: 1, quarters: -1 },
  d: { axis: 1, layer: -1, quarters: 1 },
  f: { axis: 2, layer: 1, quarters: -1 },
  b: { axis: 2, layer: -1, quarters: 1 },
};

const ease = (t: number) => 1 - (1 - t) ** 3;

/**
 * A 3x3x3 puzzle in black with one gold side. Drag a layer to turn it, drag
 * beside the cube to look around. Bringing the gold together opens the cube
 * and shows its gold core. Draws only when something moves.
 */
export function createCubeGame(canvas: HTMLCanvasElement, reducedMotion: boolean, onChange: (state: CubeState) => void): CubeGame {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.04);
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.32;

  const camera = new PerspectiveCamera(26, 1, 0.1, 60);
  camera.position.set(0, 3.2, 15);
  camera.lookAt(0, -0.5, 0);

  const key = new DirectionalLight(0xffffff, 1.6);
  key.position.set(-1.6, 11, 1.8);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.radius = 14;
  Object.assign(key.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6 });
  scene.add(key);

  const block = new RoundedBoxGeometry(1, 1, 1, 4, 0.07);
  const tile = new RoundedBoxGeometry(0.8, 0.8, 0.05, 3, 0.024);
  const black = new MeshPhysicalMaterial({ color: 0x050505, roughness: 0.3, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.12 });
  const gold = new MeshStandardMaterial({ color: 0xc6a56b, roughness: 0.24, metalness: 0.85, emissive: 0xc6a56b, emissiveIntensity: 0.6 });

  const cube = new Group();
  scene.add(cube);
  const core = new Mesh(block, gold);
  cube.add(core);

  const pieces: Piece[] = [];
  for (const x of [-1, 0, 1])
    for (const y of [-1, 0, 1])
      for (const z of [-1, 0, 1]) {
        if (!x && !y && !z) continue;
        const group = new Group();
        const body = new Mesh(block, black);
        body.castShadow = body.receiveShadow = true;
        group.add(body);
        if (z === 1) {
          const face = new Mesh(tile, gold);
          face.position.z = 0.5;
          group.add(face);
        }
        cube.add(group);
        pieces.push({ group, cell: new Vector3(x, y, z), rotation: new Quaternion(), gold: z === 1 });
      }

  const floorGeometry = new PlaneGeometry(30, 30);
  const floorMaterial = new ShadowMaterial({ opacity: 0.12 });
  const floor = new Mesh(floorGeometry, floorMaterial);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -2.9;
  floor.receiveShadow = true;
  scene.add(floor);

  // ---- Drawing

  const view = { yaw: -0.62, pitch: 0.28 };
  let open = 0;
  /** The layer being turned right now, and how far, in radians. */
  let turning: { axis: Axis; layer: number; angle: number } | null = null;
  const spin = new Quaternion();

  const draw = () => {
    const spread = 1.012 + 0.6 * open;
    for (const { group, cell, rotation } of pieces) {
      group.position.copy(cell).multiplyScalar(spread);
      group.quaternion.copy(rotation);
      if (turning && cell.getComponent(turning.axis) === turning.layer) {
        spin.setFromAxisAngle(AXES[turning.axis], turning.angle);
        group.position.applyQuaternion(spin);
        group.quaternion.premultiply(spin);
      }
    }
    core.scale.setScalar(1 + 0.45 * open);
    cube.rotation.set(view.pitch, view.yaw, 0);
    renderer.render(scene, camera);
  };

  let disposed = false;
  let frame = 0;
  /** Runs step(0…1) over some seconds. Never resolves once disposed. */
  const animate = (seconds: number, step: (t: number) => void) =>
    new Promise<void>((resolve) => {
      const start = performance.now();
      const length = reducedMotion ? 0 : seconds * 1000;
      const tick = () => {
        if (disposed) return;
        const t = length ? Math.min(1, (performance.now() - start) / length) : 1;
        step(t);
        draw();
        if (t < 1) frame = requestAnimationFrame(tick);
        else resolve();
      };
      tick();
    });

  // ---- Rules

  let history: Turn[] = [];
  let turns = 0;
  let busy = false;
  const direction = new Vector3();

  /** Solved when all nine gold tiles face the same way. */
  const isSolved = () => {
    const facing = pieces
      .filter((piece) => piece.gold)
      .map(({ rotation }) => direction.set(0, 0, 1).applyQuaternion(rotation).round().toArray().map((n) => n + 0).join());
    return facing.every((side) => side === facing[0]);
  };

  const report = () => onChange({ busy, solved: isSolved(), turns });

  /** Finishes a turn from wherever the layer is now, then settles it in the grid. */
  const turnTo = async ({ axis, layer, quarters }: Turn, seconds: number) => {
    const from = turning?.angle ?? 0;
    const to = quarters * QUARTER;
    await animate(seconds, (t) => {
      turning = { axis, layer, angle: from + (to - from) * ease(t) };
    });
    spin.setFromAxisAngle(AXES[axis], to);
    for (const piece of pieces) {
      if (piece.cell.getComponent(axis) !== layer) continue;
      piece.cell.applyQuaternion(spin).round();
      piece.rotation.premultiply(spin).normalize();
    }
    turning = null;
    draw();
  };

  const reveal = async () => {
    if (reducedMotion) return;
    await animate(0.9, (t) => (open = ease(t)));
    await animate(1, () => {});
    await animate(0.8, (t) => (open = 1 - ease(t)));
  };

  /** Runs one thing at a time; input is ignored until it's done. */
  const run = async (task: () => Promise<void>) => {
    if (busy) return;
    busy = true;
    report();
    await task();
    busy = false;
    report();
  };

  const scramble = async () => {
    let previous = -1;
    for (let i = 0; i < SHUFFLE_TURNS || isSolved(); i++) {
      const axis = ((previous + 1 + Math.floor(Math.random() * (previous < 0 ? 3 : 2))) % 3) as Axis;
      const turn: Turn = { axis, layer: Math.random() < 0.5 ? -1 : 1, quarters: Math.random() < 0.5 ? -1 : 1 };
      previous = axis;
      await turnTo(turn, 0.45);
      history.push(turn);
    }
    turns = 0;
  };

  const play = (turn: Turn) =>
    run(async () => {
      const wasSolved = isSolved();
      await turnTo(turn, 0.22);
      if (!turn.quarters) return;
      history.push(turn);
      turns += 1;
      if (wasSolved || !isSolved()) return;
      history = [];
      report();
      await reveal();
    });

  // ---- Dragging

  const raycaster = new Raycaster();
  const at = new Vector2();
  /** The cube's surface point under the pointer, in the cube's own space. */
  const hit = (x: number, y: number) => {
    const box = canvas.getBoundingClientRect();
    at.set(((x - box.left) / box.width) * 2 - 1, 1 - ((y - box.top) / box.height) * 2);
    raycaster.setFromCamera(at, camera);
    const found = raycaster.intersectObjects(pieces.map((piece) => piece.group))[0];
    return found && cube.worldToLocal(found.point.clone());
  };
  const toScreen = (point: Vector3) => {
    const p = cube.localToWorld(point.clone()).project(camera);
    return new Vector2((p.x * canvas.clientWidth) / 2, (-p.y * canvas.clientHeight) / 2);
  };

  type Drag = {
    id: number;
    x: number;
    y: number;
    /** Set when the drag began on the cube; otherwise it moves the view. */
    point?: Vector3;
    /** Set once the drag shows which layer it means. */
    layer?: { axis: Axis; layer: number; sign: number; along: Vector2 };
  };
  let drag: Drag | null = null;

  /** Works out which layer a drag across the surface is pushing. */
  const pickLayer = (point: Vector3, moved: Vector2) => {
    const sizes = point.toArray().map(Math.abs);
    const side = sizes.indexOf(Math.max(...sizes)) as Axis;
    const normal = AXES[side].clone().multiplyScalar(Math.sign(point.getComponent(side)));
    const origin = toScreen(point);
    const options = ([0, 1, 2] as Axis[])
      .filter((axis) => axis !== side)
      .map((axis) => {
        const along = toScreen(point.clone().add(AXES[axis])).sub(origin);
        return { axis, along, match: Math.abs(moved.dot(along)) / along.length() };
      });
    const best = options[0].match > options[1].match ? options[0] : options[1];
    const pivot = normal.cross(AXES[best.axis]);
    const axis = pivot.toArray().findIndex((n) => Math.abs(n) > 0.5) as Axis;
    return {
      axis,
      layer: Math.max(-1, Math.min(1, Math.round(point.getComponent(axis)))),
      sign: Math.sign(pivot.getComponent(axis)),
      along: best.along,
    };
  };

  const onDown = (e: PointerEvent) => {
    if (busy || drag || e.button !== 0) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, point: hit(e.clientX, e.clientY) };
    canvas.setPointerCapture(e.pointerId);
  };

  const onMove = (e: PointerEvent) => {
    if (!drag) {
      canvas.style.cursor = e.pointerType === "mouse" && !busy ? "grab" : "";
      return;
    }
    if (e.pointerId !== drag.id) return;
    canvas.style.cursor = "grabbing";
    const moved = new Vector2(e.clientX - drag.x, e.clientY - drag.y);
    if (!drag.point) {
      view.yaw += moved.x * 0.009;
      view.pitch = Math.max(-1.1, Math.min(1.1, view.pitch + moved.y * 0.009));
      drag.x = e.clientX;
      drag.y = e.clientY;
      draw();
      return;
    }
    if (!drag.layer) {
      if (moved.length() < 7) return;
      drag.layer = pickLayer(drag.point, moved);
    }
    const { axis, layer, sign, along } = drag.layer;
    // The surface sits 1.5 units from the pivot, so this keeps it under the finger.
    turning = { axis, layer, angle: (sign * moved.dot(along)) / along.lengthSq() / 1.5 };
    draw();
  };

  const onUp = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return;
    const { layer } = drag;
    drag = null;
    canvas.style.cursor = "";
    if (!layer || !turning) return;
    const { angle } = turning;
    // A short push is enough; it doesn't have to be dragged half way.
    const quarters = Math.round(angle / QUARTER) || (Math.abs(angle) > 0.3 ? Math.sign(angle) : 0);
    void play({ axis: layer.axis, layer: layer.layer, quarters });
  };

  /** A touch that starts on the cube plays; anywhere else still scrolls the page. */
  const onTouchStart = (e: TouchEvent) => {
    const touch = e.touches[0];
    if (e.touches.length === 1 && !busy && hit(touch.clientX, touch.clientY)) e.preventDefault();
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const look = { ArrowLeft: [-0.2, 0], ArrowRight: [0.2, 0], ArrowUp: [0, -0.2], ArrowDown: [0, 0.2] }[e.key];
    const turn = KEYS[e.key.toLowerCase()];
    if (!look && !turn) return;
    e.preventDefault();
    if (look) {
      view.yaw += look[0];
      view.pitch = Math.max(-1.1, Math.min(1.1, view.pitch + look[1]));
      draw();
    } else if (!drag) {
      void play({ ...turn, quarters: e.shiftKey ? -turn.quarters : turn.quarters });
    }
  };

  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", onUp);
  canvas.addEventListener("touchstart", onTouchStart, { passive: false });
  canvas.addEventListener("keydown", onKey);

  const resize = new ResizeObserver(() => {
    const { clientWidth, clientHeight } = canvas;
    if (!clientWidth || !clientHeight) return;
    renderer.setSize(clientWidth, clientHeight, false);
    camera.aspect = clientWidth / clientHeight;
    camera.updateProjectionMatrix();
    draw();
  });
  resize.observe(canvas);

  void run(async () => {
    await reveal();
    await scramble();
  });

  return {
    shuffle: () => void run(scramble),
    /** Plays every turn back in reverse, however many there are, in a few seconds. */
    solve: () =>
      void run(async () => {
        const seconds = Math.min(0.32, 4 / history.length);
        while (history.length) {
          const { axis, layer, quarters } = history.pop()!;
          await turnTo({ axis, layer, quarters: -quarters }, seconds);
        }
        turns = 0;
        await reveal();
      }),
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      resize.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      canvas.removeEventListener("touchstart", onTouchStart);
      canvas.removeEventListener("keydown", onKey);
      for (const item of [block, tile, black, gold, floorGeometry, floorMaterial, environment, pmrem, room, key.shadow]) item.dispose();
      renderer.dispose();
    },
  };
}
