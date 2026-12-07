/* Spotlight New — recriação do componente "Spotlight New" do Aceternity UI
   (https://ui.aceternity.com/components/spotlight-new, de Manu Arora).
   Mesmo comportamento: dois feixes espelhados de gradiente radial,
   girados, que balançam para os lados em loop; o conjunto entra com fade de 1,5 s. */
import { motion, useReducedMotion } from "motion/react";

type Props = {
  gradientFirst?: string;
  gradientSecond?: string;
  gradientThird?: string;
  translateY?: number;
  width?: number;
  height?: number;
  smallWidth?: number;
  duration?: number;
  xOffset?: number;
};

export function Spotlight({
  gradientFirst = "radial-gradient(68.54% 68.72% at 55.02% 31.46%, hsla(210, 100%, 85%, .08) 0, hsla(210, 100%, 55%, .02) 50%, hsla(210, 100%, 45%, 0) 80%)",
  gradientSecond = "radial-gradient(50% 50% at 50% 50%, hsla(210, 100%, 85%, .06) 0, hsla(210, 100%, 55%, .02) 80%, transparent 100%)",
  gradientThird = "radial-gradient(50% 50% at 50% 50%, hsla(210, 100%, 85%, .04) 0, hsla(210, 100%, 45%, .02) 80%, transparent 100%)",
  translateY = -350,
  width = 560,
  height = 1380,
  smallWidth = 240,
  duration = 7,
  xOffset = 100,
}: Props) {
  const reduce = useReducedMotion();
  const side = (dir: 1 | -1) => (
    <motion.div
      animate={reduce ? undefined : { x: [0, dir * xOffset, 0] }}
      transition={{ duration, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
      className={`absolute top-0 ${dir === 1 ? "left-0" : "right-0"} w-screen h-screen z-40 pointer-events-none`}
    >
      <div
        style={{ transform: `translateY(${translateY}px) rotate(${dir * -45}deg)`, background: gradientFirst, width: `${width}px`, height: `${height}px` }}
        className={`absolute top-0 ${dir === 1 ? "left-0" : "right-0"}`}
      />
      <div
        style={{ transform: `rotate(${dir * -45}deg) translate(${dir * 5}%, -50%)`, background: gradientSecond, width: `${smallWidth}px`, height: `${height}px`, transformOrigin: dir === 1 ? "top left" : "top right" }}
        className={`absolute top-0 ${dir === 1 ? "left-0" : "right-0"}`}
      />
      <div
        style={{ transform: `rotate(${dir * -45}deg) translate(${dir * -180}%, -70%)`, background: gradientThird, width: `${smallWidth}px`, height: `${height}px`, transformOrigin: dir === 1 ? "top left" : "top right" }}
        className={`absolute top-0 ${dir === 1 ? "left-0" : "right-0"}`}
      />
    </motion.div>
  );
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
      className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden"
    >
      {side(1)}
      {side(-1)}
    </motion.div>
  );
}
