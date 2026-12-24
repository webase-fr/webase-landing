"use client";
import { useEffect, useRef } from "react";
import { preload } from "react-dom";
import { createRibbons } from "./ribbons";

export function RibbonLight() {
  preload("/ribbons-small.avif", {
    type: "image/avif",
    as: "image",
    media: "(max-width: 900px)",
    fetchPriority: "high",
  });
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const hero = canvas?.parentElement;
    if (!canvas || !hero) return;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const pointer = window.matchMedia("(any-pointer: fine)");
    let stop: (() => void) | undefined;
    function connect() {
      stop?.();
      stop = undefined;
      if (!motion.matches || !canvas || !hero) return;
      const scene = pointer.matches ? createRibbons(canvas) : undefined;
      let height = hero.offsetHeight;
      const progress = () => Math.min(1, Math.max(0, window.scrollY / height));
      let scroll = progress();
      const onScroll = () => {
        const next = progress();
        if (next === scroll) return;
        scroll = next;
        if (!frame) frame = requestAnimationFrame(update);
      };
      let frame = 0,
        x = 0,
        y = 0,
        toX = 0,
        toY = 0;
      let lastTime = 0;
      const update = (time: number) => {
        if (!scene) {
          hero.style.setProperty("--ribbon-scroll", String(scroll));
          frame = 0;
          return;
        }
        const elapsed = lastTime ? time - lastTime : 16;
        const blend = 1 - Math.exp(-elapsed / 110);
        x += (toX - x) * blend;
        y += (toY - y) * blend;
        scene.draw(x, y, scroll);
        frame = Math.abs(x - toX) + Math.abs(y - toY) > 0.003 ? requestAnimationFrame(update) : 0;
        lastTime = frame ? time : 0;
      };
      const resize = () => {
        height = hero.offsetHeight;
        scroll = progress();
        if (!scene) {
          hero.style.setProperty("--ribbon-scroll", String(scroll));
          return;
        }
        // Match physical pixels on Retina displays. Bound the total number of
        // samples on larger screens, including the depth and antialias buffers.
        const { width, height: artHeight } = canvas.getBoundingClientRect();
        if (!width || !artHeight) return;
        const scale = Math.min(
          devicePixelRatio,
          Math.sqrt(6_000_000 / (width * artHeight)),
          4096 / Math.max(width, artHeight),
        );
        const w = Math.round(width * scale);
        const h = Math.round(artHeight * scale);
        if (canvas.width !== w) canvas.width = w;
        if (canvas.height !== h) canvas.height = h;
        scene.draw(x, y, scroll);
        canvas.style.opacity = "1";
      };
      const track = (e: PointerEvent) => {
        const bounds = hero.getBoundingClientRect();
        toX = (2 * (e.clientX - bounds.left)) / bounds.width - 1;
        toY = (2 * (e.clientY - bounds.top)) / bounds.height - 1;
        if (!frame) frame = requestAnimationFrame(update);
      };
      const reset = () => {
        toX = toY = 0;
        if (!frame) frame = requestAnimationFrame(update);
      };
      const observer = new ResizeObserver(resize);
      // Moving the window to another display can change the pixel ratio
      // without changing the layout size.
      const physicalPixels = "devicePixelContentBoxSize" in ResizeObserverEntry.prototype;
      observer.observe(canvas, {
        box: physicalPixels ? "device-pixel-content-box" : "content-box",
      });
      window.addEventListener("scroll", onScroll, { passive: true });
      if (scene) {
        hero.addEventListener("pointermove", track);
        hero.addEventListener("pointerleave", reset);
      }
      stop = () => {
        observer.disconnect();
        cancelAnimationFrame(frame);
        hero.removeEventListener("pointermove", track);
        hero.removeEventListener("pointerleave", reset);
        canvas.style.opacity = "0";
        window.removeEventListener("scroll", onScroll);
        hero.style.removeProperty("--ribbon-scroll");
        scene?.dispose();
      };
    }
    function lost(event: Event) {
      event.preventDefault();
      stop?.();
      stop = undefined;
    }
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", connect);
    pointer.addEventListener("change", connect);
    motion.addEventListener("change", connect);
    connect();
    return () => {
      stop?.();
      pointer.removeEventListener("change", connect);
      motion.removeEventListener("change", connect);
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", connect);
    };
  }, []);
  return <canvas className="ribbons" ref={ref} aria-hidden="true" />;
}
