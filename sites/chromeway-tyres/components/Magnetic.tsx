"use client";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

type Props = React.ComponentProps<typeof motion.a>;

// A link that leans towards the mouse pointer.
export default function Magnetic({ children, ...props }: Props) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 15 });
  const sy = useSpring(y, { stiffness: 220, damping: 15 });

  return (
    <motion.a
      {...props}
      style={{ x: sx, y: sy }}
      onPointerMove={(e: React.PointerEvent<HTMLAnchorElement>) => {
        if (reduce || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.25);
        y.set((e.clientY - r.top - r.height / 2) * 0.35);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.a>
  );
}
