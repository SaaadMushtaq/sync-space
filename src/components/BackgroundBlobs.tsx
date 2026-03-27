import { motion } from "framer-motion";

interface BlobProps {
  className?: string;
  delay?: number;
  duration?: number;
}

const Blob = ({ className = "", delay = 0, duration = 18 }: BlobProps) => (
  <motion.div
    className={`absolute rounded-full opacity-30 blur-3xl pointer-events-none ${className}`}
    animate={{
      x: [0, 40, -20, 30, 0],
      y: [0, -30, 40, -20, 0],
      scale: [1, 1.08, 0.96, 1.04, 1],
    }}
    transition={{
      duration,
      delay,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />
);

const BackgroundBlobs = () => {
  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none z-0"
      aria-hidden="true"
    >
      <Blob
        className="w-[600px] h-[600px] bg-violet-600/20 -top-48 -left-24"
        delay={0}
        duration={20}
      />
      <Blob
        className="w-[500px] h-[500px] bg-blue-600/15 top-1/3 -right-32"
        delay={3}
        duration={22}
      />
      <Blob
        className="w-[400px] h-[400px] bg-fuchsia-600/10 bottom-1/4 left-1/4"
        delay={6}
        duration={18}
      />
      <Blob
        className="w-[350px] h-[350px] bg-indigo-600/10 top-2/3 right-1/3"
        delay={9}
        duration={25}
      />
    </div>
  );
};

export default BackgroundBlobs;
