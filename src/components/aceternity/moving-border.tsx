/* Moving Border — recriação do componente "Moving Border" do Aceternity UI
   (https://ui.aceternity.com/components/moving-border, de Manu Arora).
   Mesmo comportamento: um brilho percorre continuamente a borda do botão,
   seguindo um retângulo arredondado em SVG; duração padrão de 2000 ms. */
import { motion, useAnimationFrame, useMotionTemplate, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { type ButtonHTMLAttributes, type ReactNode, useRef } from "react";
import { cn } from "@/lib/utils";

export function MovingBorder({ children, duration = 2000, rx = "30%", ry = "30%" }: { children: ReactNode; duration?: number; rx?: string; ry?: string }) {
  const pathRef = useRef<SVGRectElement>(null);
  const progress = useMotionValue(0);
  const reduce = useReducedMotion();
  useAnimationFrame((time) => {
    if (reduce) return;
    const length = pathRef.current?.getTotalLength?.();
    if (length) progress.set((time * (length / duration)) % length);
  });
  const x = useTransform(progress, (v) => pathRef.current?.getPointAtLength(v).x ?? 0);
  const y = useTransform(progress, (v) => pathRef.current?.getPointAtLength(v).y ?? 0);
  const transform = useMotionTemplate`translateX(${x}px) translateY(${y}px) translateX(-50%) translateY(-50%)`;
  return (
    <>
      <svg xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="absolute h-full w-full" width="100%" height="100%">
        <rect fill="none" width="100%" height="100%" rx={rx} ry={ry} ref={pathRef} />
      </svg>
      <motion.div style={{ position: "absolute", top: 0, left: 0, display: "inline-block", transform }}>{children}</motion.div>
    </>
  );
}

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  borderRadius?: string;
  duration?: number;
  containerClassName?: string;
  borderClassName?: string;
  className?: string;
};

export function MovingBorderButton({ borderRadius = "9999px", children, duration, containerClassName, borderClassName, className, ...rest }: BtnProps) {
  return (
    <button
      type="button"
      className={cn("relative h-12 overflow-hidden bg-transparent p-[2px] text-base disabled:opacity-50 disabled:pointer-events-none press", containerClassName)}
      style={{ borderRadius }}
      {...rest}
    >
      <div className="absolute inset-0" style={{ borderRadius: `calc(${borderRadius} * 0.96)` }}>
        <MovingBorder duration={duration} rx="30%" ry="30%">
          <div className={cn("h-16 w-16 opacity-90 bg-[radial-gradient(var(--primary)_40%,transparent_60%)]", borderClassName)} />
        </MovingBorder>
      </div>
      <div
        className={cn("relative flex h-full w-full items-center justify-center gap-2 border border-border-strong bg-primary px-6 font-medium text-primary-foreground antialiased", className)}
        style={{ borderRadius: `calc(${borderRadius} * 0.96)` }}
      >
        {children}
      </div>
    </button>
  );
}
