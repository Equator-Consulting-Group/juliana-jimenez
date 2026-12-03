import { useEffect, useRef } from "react";

interface HalftoneCanvasProps {
  paused?: boolean;
  density?: number;
  baseColor?: string;
  dotColor?: string;
  className?: string;
}

/**
 * Interactive silkscreen halftone dot field inspired directly by
 * Juliana Jimenez's signature crimson halftone cover & section dividers.
 * Respects prefers-reduced-motion and supports explicit pause controls.
 */
export function HalftoneCanvas({
  paused = false,
  density = 26,
  baseColor = "#AA1313",
  dotColor = "#8E0B0B",
  className = "",
}: HalftoneCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduceMotion = motionQuery.matches;

    const handleMotionChange = (e: MediaQueryListEvent) => {
      reduceMotion = e.matches;
    };
    motionQuery.addEventListener("change", handleMotionChange);

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active:
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom,
      };
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);

    let startTime = performance.now();

    const draw = (now: number) => {
      const elapsed = reduceMotion || paused ? 0 : (now - startTime) * 0.0011;

      ctx.fillStyle = baseColor;
      ctx.fillRect(0, 0, width, height);

      const spacing = width < 640 ? Math.max(20, density - 4) : density;
      const cols = Math.ceil(width / spacing) + 2;
      const rows = Math.ceil(height / spacing) + 2;
      const cx = width * 0.5;
      const cy = height * 0.5;
      const maxDist = Math.hypot(cx, cy) || 1;
      const ptr = pointerRef.current;

      ctx.fillStyle = dotColor;

      for (let r = 0; r < rows; r++) {
        const y = r * spacing;
        const rowOffset = (r % 2) * (spacing * 0.5);

        for (let c = -1; c < cols; c++) {
          const x = c * spacing + rowOffset;

          // Organic halftone radial gradient (largest in center, feathering toward edges like her Canva cover)
          const dxCenter = (x - cx) / (width * 0.62 || 1);
          const dyCenter = (y - cy) / (height * 0.68 || 1);
          const centerNorm = Math.min(1, Math.hypot(dxCenter, dyCenter));
          const radialWeight = Math.max(0.14, 1 - centerNorm * 0.84);

          // Gentle ambient silkscreen breath
          const wave =
            reduceMotion || paused
              ? 0
              : Math.sin(elapsed + (x + y) * 0.008) * 0.07;

          // Tactile magnetic cursor swell
          let pointerBoost = 0;
          if (!reduceMotion && !paused && ptr.active) {
            const pDist = Math.hypot(x - ptr.x, y - ptr.y);
            const influenceRadius = Math.min(260, maxDist * 0.34);
            if (pDist < influenceRadius) {
              const t = 1 - pDist / influenceRadius;
              pointerBoost = t * t * 0.42;
            }
          }

          const radius = Math.max(
            0.8,
            spacing * 0.37 * (radialWeight + wave + pointerBoost)
          );

          if (radius > 0.9) {
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      if (!reduceMotion && !paused) {
        rafRef.current = requestAnimationFrame(draw);
      }
    };

    draw(startTime);

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      motionQuery.removeEventListener("change", handleMotionChange);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [paused, density, baseColor, dotColor]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full ${className}`}
    />
  );
}
