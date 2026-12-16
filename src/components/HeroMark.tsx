import { useEffect, useRef } from "react";
import { MARK_L, MARK_TAIL, MARK_VIEW, qOutline, type Point } from "@/src/lib/brandMark";

/**
 * The LQ monogram as a solid object, built from the same geometry as the flat
 * logo (src/lib/brandMark.ts). The L sits a step behind the Q and its tail,
 * so the two letters separate as the object turns. Effects: the letters
 * arrive from front and back on load, part slightly on hover, can be turned
 * by dragging, and cast a soft shadow that narrows as the mark turns.
 * Three.js is loaded only when this is on screen (desktop widths).
 */

// SVG space (y down) to model space (y up, centred).
const px = (x: number) => x - MARK_VIEW.w / 2;
const py = (y: number) => MARK_VIEW.h / 2 - y;

export function HeroMark() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let disposed = false;
    let cleanup = () => {};

    const start = async () => {
      const THREE = await import("three");
      if (disposed) return;

      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      } catch {
        return; // No WebGL: the hero simply shows without the object.
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      host.appendChild(renderer.domElement);

      const css = getComputedStyle(document.documentElement);
      const ink = css.getPropertyValue("--brand-navy").trim() || "#121211";
      const accent = css.getPropertyValue("--brand-blue").trim() || "#FF4F1A";

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(26, 1, 10, 1000);
      camera.position.set(0, 0, 370);

      scene.add(new THREE.HemisphereLight(0xffffff, 0xd8d2c4, 1.5));
      const key = new THREE.DirectionalLight(0xffffff, 1.9);
      key.position.set(-80, 120, 200);
      scene.add(key);

      const polygon = (points: Point[]) => {
        const shape = new THREE.Shape();
        points.forEach(([x, y], i) =>
          i === 0 ? shape.moveTo(px(x), py(y)) : shape.lineTo(px(x), py(y))
        );
        shape.closePath();
        return shape;
      };

      const solid = (shapes: import("three").Shape[], depth: number) =>
        new THREE.ExtrudeGeometry(shapes, {
          depth,
          bevelEnabled: true,
          bevelThickness: 0.8,
          bevelSize: 0.6,
          bevelSegments: 3,
          curveSegments: 64,
        });

      const inkMaterial = new THREE.MeshStandardMaterial({ color: ink, roughness: 0.7, metalness: 0 });
      const accentMaterial = new THREE.MeshStandardMaterial({ color: accent, roughness: 0.6, metalness: 0 });

      const lMesh = new THREE.Mesh(solid([polygon(MARK_L)], 10), accentMaterial);
      lMesh.position.z = -11;
      const qMesh = new THREE.Mesh(solid([polygon(qOutline())], 10), inkMaterial);
      qMesh.position.z = 1;
      const tailMesh = new THREE.Mesh(solid([polygon(MARK_TAIL)], 10), inkMaterial);
      tailMesh.position.z = 1;
      const meshes = [lMesh, qMesh, tailMesh];

      const mark = new THREE.Group();
      mark.add(...meshes);
      scene.add(mark);

      // A soft shadow on the "floor" beneath the mark, so it reads as an object
      // resting in the page instead of a floating graphic.
      const shadowCanvas = document.createElement("canvas");
      shadowCanvas.width = 256;
      shadowCanvas.height = 64;
      const shadowCtx = shadowCanvas.getContext("2d");
      if (shadowCtx) {
        const gradient = shadowCtx.createRadialGradient(128, 32, 0, 128, 32, 128);
        gradient.addColorStop(0, "rgba(18,18,17,0.30)");
        gradient.addColorStop(0.55, "rgba(18,18,17,0.10)");
        gradient.addColorStop(1, "rgba(18,18,17,0)");
        shadowCtx.setTransform(1, 0, 0, 0.25, 0, 24);
        shadowCtx.fillStyle = gradient;
        shadowCtx.fillRect(0, -128, 256, 512);
      }
      const shadowTexture = new THREE.CanvasTexture(shadowCanvas);
      const shadowMaterial = new THREE.MeshBasicMaterial({
        map: shadowTexture,
        transparent: true,
        depthWrite: false,
      });
      const shadowGeometry = new THREE.PlaneGeometry(1, 1);
      const shadow = new THREE.Mesh(shadowGeometry, shadowMaterial);
      shadow.position.set(0, -66, -20);
      scene.add(shadow);

      // Resting depth of each piece, and how far it travels when the pieces part.
      const REST_Z = { l: -11, q: 1 };
      const HOVER_SPREAD = 9;
      const ENTRANCE_SPREAD = 110;
      const ENTRANCE_MS = 1500;

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
      const REST = { x: -0.12, y: -0.38 };
      let pointerX = 0;
      let pointerY = 0;
      let tiltX = 0;
      let tiltY = 0;
      let frame = 0;
      let visible = true;
      let startedAt = 0;
      let hovering = false;
      let spread = 0;
      let dragging = false;
      let lastX = 0;
      let lastY = 0;
      let dragX = 0;
      let dragY = 0;

      const place = (apart: number) => {
        lMesh.position.z = REST_Z.l - apart;
        qMesh.position.z = REST_Z.q + apart;
        tailMesh.position.z = REST_Z.q + apart;
      };

      const render = (time: number) => {
        frame = 0;
        if (reduced.matches) {
          mark.rotation.set(REST.x, REST.y, 0);
          place(0);
          shadow.scale.set(120, 30, 1);
        } else {
          // Entrance: the two letters arrive from in front and behind, and settle.
          if (!startedAt) startedAt = time;
          const t = Math.min((time - startedAt) / ENTRANCE_MS, 1);
          const arrive = 1 - Math.pow(1 - t, 4);

          // Hover: the letters part slightly, showing they are separate pieces.
          spread += ((hovering || dragging ? 1 : 0) - spread) * 0.08;
          place((1 - arrive) * ENTRANCE_SPREAD + spread * HOVER_SPREAD);

          // Drag: turn it by hand; it eases back to rest when let go.
          if (!dragging) {
            dragX *= 0.93;
            dragY *= 0.93;
          }

          tiltX += (pointerY * 0.18 - tiltX) * 0.06;
          tiltY += (pointerX * 0.3 - tiltY) * 0.06;
          mark.rotation.x = REST.x + tiltX + dragX;
          mark.rotation.y =
            REST.y + Math.sin(time / 2600) * 0.26 + tiltY + dragY - (1 - arrive) * 0.9;

          // The shadow narrows as the mark turns edge-on.
          const facing = Math.abs(Math.cos(mark.rotation.y));
          shadow.scale.set(40 + 80 * facing, 30, 1);
          shadowMaterial.opacity = arrive;
        }
        renderer.render(scene, camera);
        if (visible && !reduced.matches && !document.hidden) frame = requestAnimationFrame(render);
      };
      const kick = () => {
        if (!frame) frame = requestAnimationFrame(render);
      };

      const resize = () => {
        const size = host.clientWidth;
        if (!size) return;
        renderer.setSize(size, size, false);
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        kick();
      };
      const resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(host);

      const io = new IntersectionObserver((entries) => {
        visible = entries.some((e) => e.isIntersecting);
        if (visible) kick();
      });
      io.observe(host);

      const onPointer = (e: PointerEvent) => {
        pointerX = (e.clientX / window.innerWidth) * 2 - 1;
        pointerY = (e.clientY / window.innerHeight) * 2 - 1;
      };
      window.addEventListener("pointermove", onPointer, { passive: true });

      const canvas = renderer.domElement;
      canvas.style.cursor = "grab";
      canvas.style.touchAction = "pan-y";
      const onEnter = () => {
        hovering = true;
      };
      const onLeave = () => {
        hovering = false;
      };
      const onDown = (e: PointerEvent) => {
        if (reduced.matches) return;
        dragging = true;
        lastX = e.clientX;
        lastY = e.clientY;
        canvas.setPointerCapture(e.pointerId);
        canvas.style.cursor = "grabbing";
      };
      const onDrag = (e: PointerEvent) => {
        if (!dragging) return;
        dragY += (e.clientX - lastX) * 0.01;
        dragX = Math.max(-0.9, Math.min(0.9, dragX + (e.clientY - lastY) * 0.006));
        lastX = e.clientX;
        lastY = e.clientY;
      };
      const onUp = (e: PointerEvent) => {
        if (!dragging) return;
        dragging = false;
        // Ease back by the shortest way round after a full spin.
        dragY = Math.atan2(Math.sin(dragY), Math.cos(dragY));
        if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
        canvas.style.cursor = "grab";
      };
      canvas.addEventListener("pointerenter", onEnter);
      canvas.addEventListener("pointerleave", onLeave);
      canvas.addEventListener("pointerdown", onDown);
      canvas.addEventListener("pointermove", onDrag);
      canvas.addEventListener("pointerup", onUp);
      canvas.addEventListener("pointercancel", onUp);
      document.addEventListener("visibilitychange", kick);
      reduced.addEventListener("change", kick);

      resize();

      cleanup = () => {
        if (frame) cancelAnimationFrame(frame);
        resizeObserver.disconnect();
        io.disconnect();
        window.removeEventListener("pointermove", onPointer);
        document.removeEventListener("visibilitychange", kick);
        reduced.removeEventListener("change", kick);
        meshes.forEach((mesh) => mesh.geometry.dispose());
        shadowGeometry.dispose();
        shadowMaterial.dispose();
        shadowTexture.dispose();
        inkMaterial.dispose();
        accentMaterial.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    };

    // The host is display:none below the desktop breakpoint; wait until it has a size.
    const waitForSize = new ResizeObserver(() => {
      if (host.clientWidth > 0) {
        waitForSize.disconnect();
        void start();
      }
    });
    waitForSize.observe(host);

    return () => {
      disposed = true;
      waitForSize.disconnect();
      cleanup();
    };
  }, []);

  return <div ref={hostRef} aria-hidden="true" className="aspect-square w-full" />;
}
