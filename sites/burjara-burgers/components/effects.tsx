"use client";
import { useEffect, useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";

/** Lamp-like glow that follows a mouse pointer inside its parent section. */
export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(useMotionValue(-600), { stiffness: 90, damping: 22 });
  const y = useSpring(useMotionValue(-600), { stiffness: 90, damping: 22 });
  const reduced = useReducedMotion();

  useEffect(() => {
    const host = ref.current?.parentElement;
    if (!host || reduced) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = host.getBoundingClientRect();
      x.set(e.clientX - r.left - 260);
      y.set(e.clientY - r.top - 260);
    };
    host.addEventListener("pointermove", move);
    return () => host.removeEventListener("pointermove", move);
  }, [x, y, reduced]);

  return (
    <div ref={ref} className="glow-clip" aria-hidden="true">
      <motion.div className="glow" style={{ x, y }} />
    </div>
  );
}

export function TiltCard({
  children,
  className = "",
  href,
  external,
}: {
  children: React.ReactNode;
  className?: string;
  href?: string;
  external?: boolean;
}) {
  const reduced = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-7, 7]), { stiffness: 180, damping: 18 });
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [7, -7]), { stiffness: 180, damping: 18 });

  const handlers = {
    onPointerMove: (e: React.PointerEvent<HTMLElement>) => {
      if (reduced || e.pointerType !== "mouse") return;
      const r = e.currentTarget.getBoundingClientRect();
      px.set((e.clientX - r.left) / r.width - 0.5);
      py.set((e.clientY - r.top) / r.height - 0.5);
    },
    onPointerLeave: () => {
      px.set(0);
      py.set(0);
    },
  };
  const style = { rotateX, rotateY, transformPerspective: 900 };

  return href ? (
    <motion.a
      href={href}
      className={`card ${className}`}
      style={style}
      whileTap={{ scale: 0.98 }}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...handlers}
    >
      {children}
    </motion.a>
  ) : (
    <motion.div className={`card ${className}`} style={style} {...handlers}>
      {children}
    </motion.div>
  );
}
